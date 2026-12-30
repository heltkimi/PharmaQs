// PharmaDojo — Live Cloud Sync (Firestore Overrides, Student Reports, Analytics, Optional Google Progress Sync & Firebase AI Logic Gemini Tutor)
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  deleteDoc,
  increment,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-ai.js";

const ANON_DEVICE_KEY = "pharmadojo_anon_device_v1";
const VISIT_STAMP_KEY = "pharmadojo_visit_day_v1";
const LOGGED_IN_STAMP_KEY = "pharmadojo_auth_visit_day_v1";
const OVERRIDES_CACHE_KEY = "pharmadojo_overrides_cache_v1";
const LAST_SYNC_UID_KEY = "pharmadojo_last_sync_uid_v1";

function getConfig() {
  const cfg = window.PHARMADOJO_FIREBASE_CONFIG || {};
  return cfg && cfg.apiKey && cfg.projectId ? cfg : null;
}

function getTodayDateId() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getAnonDeviceId() {
  try {
    let id = localStorage.getItem(ANON_DEVICE_KEY);
    if (!id) {
      const arr = new Uint8Array(8);
      crypto.getRandomValues(arr);
      id = Array.from(arr, b => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(ANON_DEVICE_KEY, id);
    }
    return id;
  } catch (e) {
    return "anon_" + Math.random().toString(36).slice(2, 10);
  }
}

let app = null;
let auth = null;
let db = null;
let ai = null;
let cloudReady = false;
let aiReady = false;

// Optional Student Auth & Cloud Progress Sync state
let currentUser = null;
let cloudDocCreatedAt = null;
let hasCloudDoc = false;
let syncState = "guest"; // "guest" | "loading" | "syncing" | "synced" | "error"
let syncTimer = null;
let pendingRecords = null;
let explicitSignInPending = false;
let authInitialized = false;

function notifyAuthUI(extra = {}) {
  const payload = {
    user: currentUser
      ? {
          uid: currentUser.uid,
          displayName: currentUser.displayName || "",
          email: currentUser.email || "",
          photoURL: currentUser.photoURL || ""
        }
      : null,
    syncState,
    ...extra
  };
  if (typeof window.onPharmaAuthStateChanged === "function") {
    try {
      window.onPharmaAuthStateChanged(payload);
    } catch (e) {
      console.warn("Auth UI callback error:", e?.message || e);
    }
  }
}

function initCloud() {
  const cfg = getConfig();
  if (!cfg) return false;
  try {
    app = getApps().length ? getApps()[0] : initializeApp(cfg);
    auth = getAuth(app);
    db = getFirestore(app);
    try {
      ai = getAI(app, { backend: new GoogleAIBackend() });
      aiReady = true;
    } catch (aiErr) {
      console.warn("Firebase AI Logic init skipped:", aiErr?.message || aiErr);
    }
    cloudReady = true;
    setupOptionalAuthListener();
    return true;
  } catch (e) {
    console.warn("PharmaDojo cloud init skipped:", e?.message || e);
    return false;
  }
}

// =========================================================================
// SANITIZERS & MERGE LOGIC FOR OPTIONAL GOOGLE PROGRESS SYNC
// =========================================================================
function sanitizeLectures(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  const entries = Object.entries(raw).slice(0, 100);
  for (const [k, v] of entries) {
    if (!k || k.length > 40 || !v || typeof v !== "object") continue;
    out[String(k)] = {
      attempts: Math.max(0, Math.min(10000, Math.round(Number(v.attempts) || 0))),
      lastPct: Math.max(0, Math.min(100, Math.round(Number(v.lastPct) || 0))),
      bestPct: Math.max(0, Math.min(100, Math.round(Number(v.bestPct) || 0)))
    };
  }
  return out;
}

function sanitizeMockHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(item => item && typeof item === "object")
    .slice(-200)
    .map(item => ({
      id: String(item.id || "mock").slice(0, 40),
      title: String(item.title || "Mock Exam").slice(0, 100),
      pct: Math.max(0, Math.min(100, Math.round(Number(item.pct) || 0))),
      earned: Math.max(0, Math.min(500, Number(Number(item.earned || 0).toFixed(1)))),
      max: Math.max(0, Math.min(500, Math.round(Number(item.max) || 0))),
      date: String(item.date || new Date().toISOString()).slice(0, 40)
    }));
}

function sanitizeDailyLog(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  const entries = Object.entries(raw)
    .filter(([k]) => /^\d{4}-\d{2}-\d{2}$/.test(k))
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-1000);
  for (const [k, v] of entries) {
    const n = Math.max(0, Math.min(10000, Math.round(Number(v) || 0)));
    if (n > 0) out[k] = n;
  }
  return out;
}

function sanitizeSolvedQuestions(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  const entries = Object.entries(raw).slice(0, 2500);
  for (const [k, v] of entries) {
    if (!k || k.length > 64) continue;
    out[String(k)] = v === "correct" ? "correct" : "wrong";
  }
  return out;
}

function normalizeRecordsObject(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const bestRaw = r.bestPct;
  const bestPct =
    bestRaw === null || bestRaw === undefined || Number.isNaN(Number(bestRaw))
      ? null
      : Math.max(0, Math.min(100, Math.round(Number(bestRaw))));
  return {
    lectures: sanitizeLectures(r.lectures),
    mockHistory: sanitizeMockHistory(r.mockHistory),
    totalSolved: Math.max(0, Math.min(500000, Math.round(Number(r.totalSolved) || 0))),
    bestPct,
    dailyLog: sanitizeDailyLog(r.dailyLog),
    streak: Math.max(0, Math.min(3650, Math.round(Number(r.streak) || 0))),
    solvedQuestions: sanitizeSolvedQuestions(r.solvedQuestions),
    clientUpdatedAt: Math.max(0, Math.round(Number(r.clientUpdatedAt) || 0))
  };
}

function computeStreakFromDailyLog(dailyLog) {
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if ((dailyLog[key] || 0) > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else if (i === 0) {
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function hasAnyProgress(rec) {
  if (!rec) return false;
  return (
    rec.totalSolved > 0 ||
    Object.keys(rec.lectures || {}).length > 0 ||
    (rec.mockHistory || []).length > 0 ||
    Object.keys(rec.dailyLog || {}).length > 0 ||
    Object.keys(rec.solvedQuestions || {}).length > 0
  );
}

function mergeProgressRecords(localRaw, cloudRaw) {
  const local = normalizeRecordsObject(localRaw);
  const cloud = normalizeRecordsObject(cloudRaw);

  // Merge lectures: keep highest attempts & bestPct; lastPct from higher attempts (or newer timestamp)
  const lectures = { ...cloud.lectures };
  for (const [id, lv] of Object.entries(local.lectures)) {
    const cv = lectures[id];
    if (!cv) {
      lectures[id] = lv;
    } else {
      const localNewer = local.clientUpdatedAt >= cloud.clientUpdatedAt;
      lectures[id] = {
        attempts: Math.max(cv.attempts || 0, lv.attempts || 0),
        bestPct: Math.max(cv.bestPct || 0, lv.bestPct || 0),
        lastPct: lv.attempts > cv.attempts ? lv.lastPct : (cv.attempts > lv.attempts ? cv.lastPct : (localNewer ? lv.lastPct : cv.lastPct))
      };
    }
  }

  // Merge mockHistory: deduplicate by id+date+pct
  const mockMap = new Map();
  [...cloud.mockHistory, ...local.mockHistory].forEach(m => {
    const key = `${m.id}::${m.date}::${m.pct}`;
    if (!mockMap.has(key)) mockMap.set(key, m);
  });
  const mockHistory = [...mockMap.values()]
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .slice(-200);

  // Merge dailyLog: max per day so re-signing never double-counts
  const dailyLog = { ...cloud.dailyLog };
  for (const [day, cnt] of Object.entries(local.dailyLog)) {
    dailyLog[day] = Math.max(dailyLog[day] || 0, cnt || 0);
  }

  // Merge solvedQuestions: union (prefer "correct" if mastered on either device)
  const solvedQuestions = { ...cloud.solvedQuestions };
  for (const [qid, status] of Object.entries(local.solvedQuestions)) {
    if (solvedQuestions[qid] !== "correct") {
      solvedQuestions[qid] = status;
    }
  }

  const dailySum = Object.values(dailyLog).reduce((s, n) => s + (Number(n) || 0), 0);
  const totalSolved = Math.max(
    local.totalSolved,
    cloud.totalSolved,
    dailySum,
    Object.keys(solvedQuestions).length
  );

  const bestCandidates = [local.bestPct, cloud.bestPct].filter(v => typeof v === "number");
  const bestPct = bestCandidates.length ? Math.max(...bestCandidates) : null;
  const streak = computeStreakFromDailyLog(dailyLog);

  return normalizeRecordsObject({
    lectures,
    mockHistory,
    totalSolved,
    bestPct,
    dailyLog,
    streak,
    solvedQuestions,
    clientUpdatedAt: Math.max(local.clientUpdatedAt, cloud.clientUpdatedAt, Date.now())
  });
}

async function writeProgressDoc(rec, { isCreate = false } = {}) {
  if (!cloudReady || !db || !currentUser) return false;
  const norm = normalizeRecordsObject(rec);
  const ref = doc(db, "user_progress", currentUser.uid);

  // If updating without a cached createdAt timestamp, check once so immutable createdAt is always preserved
  if (!isCreate && !cloudDocCreatedAt) {
    try {
      const existing = await getDoc(ref);
      if (existing.exists() && existing.data()?.createdAt) {
        cloudDocCreatedAt = existing.data().createdAt;
        hasCloudDoc = true;
      } else {
        isCreate = true;
      }
    } catch (e) {}
  }

  const payload = {
    uid: currentUser.uid,
    schemaVersion: 1,
    totalSolved: norm.totalSolved,
    bestPct: norm.bestPct,
    streak: norm.streak,
    lectures: norm.lectures,
    mockHistory: norm.mockHistory,
    dailyLog: norm.dailyLog,
    solvedQuestions: norm.solvedQuestions,
    clientUpdatedAt: norm.clientUpdatedAt || Date.now(),
    createdAt: !isCreate && cloudDocCreatedAt ? cloudDocCreatedAt : serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  syncState = "syncing";
  notifyAuthUI();

  try {
    await setDoc(ref, payload);
    if (isCreate || !cloudDocCreatedAt) {
      // Read back the immutable server createdAt timestamp once so future updates preserve it exactly
      const snap = await getDoc(ref);
      if (snap.exists() && snap.data()?.createdAt) {
        cloudDocCreatedAt = snap.data().createdAt;
        hasCloudDoc = true;
      }
    }
    try {
      localStorage.setItem(LAST_SYNC_UID_KEY, currentUser.uid);
    } catch (e) {}
    syncState = "synced";
    notifyAuthUI();
    return true;
  } catch (err) {
    console.warn("PharmaDojo progress sync error:", err?.message || err);
    syncState = "error";
    notifyAuthUI({ error: err?.message || "Sync failed" });
    return false;
  }
}

async function hydrateUserProgressOnLogin(user) {
  if (!cloudReady || !db || !user) return;
  syncState = "loading";
  notifyAuthUI();

  const ref = doc(db, "user_progress", user.uid);
  const localRaw = typeof window.getLocalPharmaRecords === "function" ? window.getLocalPharmaRecords() : null;
  const local = normalizeRecordsObject(localRaw);
  let lastUid = "";
  try {
    lastUid = localStorage.getItem(LAST_SYNC_UID_KEY) || "";
  } catch (e) {}

  try {
    const snap = await getDoc(ref);
    const isExplicit = explicitSignInPending;
    explicitSignInPending = false;

    if (snap.exists()) {
      const data = snap.data();
      hasCloudDoc = true;
      cloudDocCreatedAt = data.createdAt || null;
      const cloud = normalizeRecordsObject(data);

      let finalRecords = cloud;
      let shouldPushBack = false;

      if (lastUid && lastUid !== user.uid) {
        // Different Google account signed in on this browser: never mix accounts; load new user's cloud data
        finalRecords = cloud;
        shouldPushBack = false;
      } else if (lastUid === user.uid) {
        // Same user reopening site: if local has newer unsynced changes (e.g. offline), apply or merge
        if (local.clientUpdatedAt > cloud.clientUpdatedAt) {
          finalRecords = local;
          shouldPushBack = true;
        } else {
          finalRecords = cloud;
          shouldPushBack = false;
        }
      } else if (hasAnyProgress(local)) {
        // Guest had local progress and just signed into an existing cloud account: merge without losing anything!
        finalRecords = mergeProgressRecords(local, cloud);
        shouldPushBack = true;
      }

      if (typeof window.applySyncedPharmaRecords === "function") {
        window.applySyncedPharmaRecords(finalRecords, {
          source: shouldPushBack ? "merged" : "cloud",
          explicitSignIn: isExplicit,
          userName: (user.displayName || user.email || "Student").split(" ")[0]
        });
      }

      try {
        localStorage.setItem(LAST_SYNC_UID_KEY, user.uid);
      } catch (e) {}

      if (shouldPushBack) {
        await writeProgressDoc(finalRecords, { isCreate: false });
      } else {
        syncState = "synced";
        notifyAuthUI();
      }
    } else {
      // First time this Google account has signed in — create their cloud backup from current local progress
      hasCloudDoc = false;
      cloudDocCreatedAt = null;
      const initialRec = lastUid && lastUid !== user.uid
        ? normalizeRecordsObject({})
        : local;

      if (lastUid && lastUid !== user.uid && typeof window.applySyncedPharmaRecords === "function") {
        window.applySyncedPharmaRecords(initialRec, {
          source: "new-account",
          explicitSignIn: isExplicit,
          userName: (user.displayName || user.email || "Student").split(" ")[0]
        });
      }

      await writeProgressDoc(initialRec, { isCreate: true });

      if (isExplicit && typeof window.onPharmaFirstCloudBackup === "function") {
        window.onPharmaFirstCloudBackup({
          userName: (user.displayName || user.email || "Student").split(" ")[0],
          totalSolved: initialRec.totalSolved
        });
      }
    }
  } catch (err) {
    explicitSignInPending = false;
    console.warn("PharmaDojo cloud restore error:", err?.message || err);
    syncState = "error";
    notifyAuthUI({ error: err?.message || "Could not load cloud progress" });
  }
}

function setupOptionalAuthListener() {
  if (!auth || authInitialized) return;
  authInitialized = true;

  // Complete redirect sign-in if mobile/webview fell back from popup
  getRedirectResult(auth).then(res => {
    if (res && res.user) {
      explicitSignInPending = true;
    }
  }).catch(() => {});

  onAuthStateChanged(auth, async user => {
    currentUser = user || null;
    if (!user) {
      hasCloudDoc = false;
      cloudDocCreatedAt = null;
      syncState = "guest";
      notifyAuthUI();
      return;
    }
    await hydrateUserProgressOnLogin(user);
    trackLoggedInVisitor(user);
    sendPresenceHeartbeat(true);
  });

  // Flush any debounced progress sync if the student closes or switches tabs
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && pendingRecords && currentUser) {
      clearTimeout(syncTimer);
      syncTimer = null;
      const toSave = pendingRecords;
      pendingRecords = null;
      writeProgressDoc(toSave, { isCreate: !hasCloudDoc });
    }
  });
}

async function signInWithGoogle() {
  if (!cloudReady || !auth) {
    return { ok: false, error: "Cloud sign-in is currently unavailable." };
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  explicitSignInPending = true;
  try {
    const result = await signInWithPopup(auth, provider);
    return { ok: true, user: result.user };
  } catch (err) {
    const code = err?.code || "";
    if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
      try {
        await signInWithRedirect(auth, provider);
        return { ok: true, redirected: true };
      } catch (redirErr) {
        explicitSignInPending = false;
        return { ok: false, error: redirErr?.message || "Sign-in failed." };
      }
    }
    explicitSignInPending = false;
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      return { ok: false, cancelled: true };
    }
    return { ok: false, error: err?.message || "Could not sign in with Google." };
  }
}

async function signOutGoogle() {
  if (!auth) return { ok: true };
  // Flush any pending unsaved changes before signing out
  if (pendingRecords && currentUser) {
    clearTimeout(syncTimer);
    syncTimer = null;
    const toSave = pendingRecords;
    pendingRecords = null;
    await writeProgressDoc(toSave, { isCreate: !hasCloudDoc });
  }
  try {
    await signOut(auth);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || "Sign-out failed." };
  }
}

function scheduleProgressSync(rec, { immediate = false } = {}) {
  if (!cloudReady || !db || !currentUser) return;
  pendingRecords = normalizeRecordsObject(rec);
  clearTimeout(syncTimer);
  if (immediate) {
    syncTimer = null;
    const toSave = pendingRecords;
    pendingRecords = null;
    writeProgressDoc(toSave, { isCreate: !hasCloudDoc });
  } else {
    syncTimer = setTimeout(() => {
      syncTimer = null;
      if (!pendingRecords || !currentUser) return;
      const toSave = pendingRecords;
      pendingRecords = null;
      writeProgressDoc(toSave, { isCreate: !hasCloudDoc });
    }, 1200);
  }
}

async function deleteCloudBackup() {
  if (!cloudReady || !db || !currentUser) return { ok: false };
  try {
    await deleteDoc(doc(db, "user_progress", currentUser.uid));
    hasCloudDoc = false;
    cloudDocCreatedAt = null;
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || "Could not delete cloud backup." };
  }
}

// =========================================================================
// QUESTION OVERRIDES, ANALYTICS & REPORTS
// =========================================================================
function readCachedOverrides() {
  try {
    const raw = localStorage.getItem(OVERRIDES_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function writeCachedOverrides(map) {
  try {
    localStorage.setItem(OVERRIDES_CACHE_KEY, JSON.stringify(map || {}));
  } catch (e) {}
}

async function fetchAndApplyQuestionOverrides() {
  const cached = readCachedOverrides();
  if (Object.keys(cached).length && typeof window.applyAdminQuestionOverrides === "function") {
    window.applyAdminQuestionOverrides(cached);
  }
  if (!cloudReady || !db) return cached;

  try {
    const snap = await getDocs(collection(db, "question_overrides"));
    const map = {};
    snap.forEach(d => {
      const data = d.data();
      if (data && (data.action === "delete" || data.action === "replace")) {
        map[d.id] = data;
      }
    });
    writeCachedOverrides(map);
    if (typeof window.applyAdminQuestionOverrides === "function") {
      window.applyAdminQuestionOverrides(map);
    }
    return map;
  } catch (e) {
    return cached;
  }
}

function getSubjectForLec(lec) {
  const s = String(lec || "");
  if (s.startsWith("ori-")) return "ori";
  if (s.startsWith("ana-")) return "ana";
  if (s.startsWith("org-")) return "org";
  if (s.startsWith("math-")) return "math";
  return "ibs";
}

async function trackDailyVisit() {
  if (!cloudReady || !db) return;
  const dateId = getTodayDateId();
  const deviceId = getAnonDeviceId();

  // 1. Increment daily visits independently (never blocks visitor recording)
  setDoc(doc(db, "analytics_daily", dateId), {
    date: dateId,
    visits: increment(1),
    updatedAt: serverTimestamp()
  }, { merge: true }).catch(err => {
    console.warn("Analytics daily visit write failed:", err?.code || err?.message || err);
  });

  // 2. Record daily unique visitor independently and only stamp localStorage after success
  let lastDay = null;
  try { lastDay = localStorage.getItem(VISIT_STAMP_KEY); } catch (e) {}
  if (lastDay !== dateId) {
    const visitorDocId = `${dateId}_${deviceId}`;
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");
    try {
      await setDoc(doc(db, "analytics_visitors", visitorDocId), {
        date: dateId,
        deviceId,
        deviceType: isMobile ? "mobile" : "desktop",
        ts: serverTimestamp()
      }, { merge: true });
      try { localStorage.setItem(VISIT_STAMP_KEY, dateId); } catch (e) {}
      setDoc(doc(db, "analytics_daily", dateId), {
        date: dateId,
        uniqueVisitors: increment(1),
        updatedAt: serverTimestamp()
      }, { merge: true }).catch(err => {
        console.warn("Analytics uniqueVisitors increment failed:", err?.code || err?.message || err);
      });
    } catch (err) {
      console.warn("Analytics visitor write failed:", err?.code || err?.message || err);
    }
  }
}

let presenceTimer = null;
let lastPresencePingAt = 0;
let lastPresenceView = "";

async function sendPresenceHeartbeat(force = false) {
  if (!cloudReady || !db) return;
  if (!force && document.visibilityState === "hidden") return;
  const view = typeof window.getCurrentPharmaView === "function"
    ? String(window.getCurrentPharmaView() || "home").slice(0, 40)
    : "home";
  const now = Date.now();
  const minGap = force && view !== lastPresenceView ? 6000 : 45000;
  if (lastPresencePingAt > 0 && now - lastPresencePingAt < minGap) return;
  lastPresencePingAt = now;
  lastPresenceView = view;

  const deviceId = getAnonDeviceId();
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");
  try {
    await setDoc(doc(db, "analytics_presence", deviceId), {
      deviceId,
      deviceType: isMobile ? "mobile" : "desktop",
      loggedIn: Boolean(currentUser),
      view,
      lastSeen: serverTimestamp()
    });
  } catch (err) {
    console.warn("Presence heartbeat write failed:", err?.code || err?.message || err);
  }
}

function startPresenceHeartbeat() {
  if (presenceTimer) return;
  sendPresenceHeartbeat(true);
  presenceTimer = setInterval(() => {
    if (document.visibilityState === "visible") {
      sendPresenceHeartbeat(false);
    }
  }, 55000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      sendPresenceHeartbeat(true);
    }
  });
}

async function trackLoggedInVisitor(user) {
  if (!cloudReady || !db || !user) return;
  const dateId = getTodayDateId();
  const stamp = `${dateId}_${user.uid}`;
  try {
    if (localStorage.getItem(LOGGED_IN_STAMP_KEY) === stamp) return;
  } catch (e) {}

  const deviceId = getAnonDeviceId();
  const visitorDocId = `${dateId}_${deviceId}`;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");
  try {
    await setDoc(doc(db, "analytics_visitors", visitorDocId), {
      date: dateId,
      deviceId,
      deviceType: isMobile ? "mobile" : "desktop",
      loggedIn: true,
      ts: serverTimestamp()
    }, { merge: true });
    try {
      localStorage.setItem(LOGGED_IN_STAMP_KEY, stamp);
    } catch (e) {}
  } catch (err) {
    console.warn("Logged-in visitor write failed:", err?.code || err?.message || err);
  }
}

async function trackQuestionAnswered(q, isCorrect) {
  if (!cloudReady || !db || !q || !q.id) return;
  const dateId = getTodayDateId();
  const unitId = String(q.lec || "unknown").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "unknown";
  const subject = getSubjectForLec(q.lec);
  const subjectField = `${subject}Solved`;

  const results = await Promise.allSettled([
    setDoc(doc(db, "analytics_daily", dateId), {
      date: dateId,
      questionsAnswered: increment(1),
      questionsCorrect: increment(isCorrect ? 1 : 0),
      [subjectField]: increment(1),
      updatedAt: serverTimestamp()
    }, { merge: true }),
    setDoc(doc(db, "analytics_units", unitId), {
      unitId,
      subject,
      attempts: increment(1),
      correct: increment(isCorrect ? 1 : 0),
      updatedAt: serverTimestamp()
    }, { merge: true }),
    setDoc(doc(db, "analytics_questions", String(q.id).slice(0, 60)), {
      questionId: String(q.id).slice(0, 60),
      lec: String(q.lec || "").slice(0, 30),
      qType: String(q.type || "").slice(0, 20),
      attempts: increment(1),
      correct: increment(isCorrect ? 1 : 0),
      wrong: increment(isCorrect ? 0 : 1),
      updatedAt: serverTimestamp()
    }, { merge: true })
  ]);
  results.forEach((r, idx) => {
    if (r.status === "rejected") {
      console.warn(`Analytics write #${idx} failed:`, r.reason?.code || r.reason?.message || r.reason);
    }
  });
}

async function trackSessionCompleted(summary) {
  if (!cloudReady || !db || !summary) return;
  const dateId = getTodayDateId();
  try {
    const payload = {
      date: dateId,
      sessionsCompleted: increment(1),
      updatedAt: serverTimestamp()
    };
    if (summary.isMock) {
      payload.mocksCompleted = increment(1);
      payload.mockPctSum = increment(Math.max(0, Math.min(100, Math.round(summary.pct || 0))));
    }
    if (summary.batchAnswered > 0) {
      payload.questionsAnswered = increment(Math.min(100, summary.batchAnswered));
      payload.questionsCorrect = increment(Math.min(100, summary.batchCorrect || 0));
    }
    await setDoc(doc(db, "analytics_daily", dateId), payload, { merge: true });
  } catch (err) {
    console.warn("Session completed write failed:", err?.code || err?.message || err);
  }
}

async function trackVideoPlay(videoId) {
  if (!cloudReady || !db) return;
  const dateId = getTodayDateId();
  try {
    await setDoc(doc(db, "analytics_daily", dateId), {
      date: dateId,
      videoPlays: increment(1),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (err) {
    console.warn("Video play write failed:", err?.code || err?.message || err);
  }
}

async function submitQuestionReport(report) {
  if (!report || !report.questionId) {
    return { ok: false, reason: "invalid" };
  }
  const cleanPayload = {
    questionId: String(report.questionId).slice(0, 60),
    bank: String(report.bank || "ibs").slice(0, 30),
    lec: String(report.lec || "").slice(0, 30),
    lecLabel: String(report.lecLabel || "").slice(0, 80),
    qType: String(report.qType || "mcq").slice(0, 20),
    promptSnapshot: String(report.promptSnapshot || "").slice(0, 600),
    slideSource: String(report.slideSource || "").slice(0, 140),
    reason: String(report.reason || "Out of syllabus / Not required").slice(0, 80),
    note: String(report.note || "").trim().slice(0, 500),
    status: "pending",
    deviceId: getAnonDeviceId(),
    createdAt: serverTimestamp()
  };

  if (!cloudReady || !db) {
    try {
      const localKey = "pharmadojo_local_reports_v1";
      const arr = JSON.parse(localStorage.getItem(localKey) || "[]");
      arr.unshift({ ...cleanPayload, id: "local_" + Date.now(), createdAt: new Date().toISOString() });
      localStorage.setItem(localKey, JSON.stringify(arr.slice(0, 200)));
    } catch (e) {}
    return { ok: true, mode: "local" };
  }

  try {
    await addDoc(collection(db, "reports"), cleanPayload);
    const dateId = getTodayDateId();
    await Promise.all([
      setDoc(doc(db, "analytics_daily", dateId), {
        date: dateId,
        reportsSubmitted: increment(1),
        updatedAt: serverTimestamp()
      }, { merge: true }),
      setDoc(doc(db, "analytics_questions", cleanPayload.questionId), {
        questionId: cleanPayload.questionId,
        lec: cleanPayload.lec,
        qType: cleanPayload.qType,
        reports: increment(1),
        updatedAt: serverTimestamp()
      }, { merge: true })
    ]).catch(() => {});
    return { ok: true, mode: "cloud" };
  } catch (err) {
    console.warn("Report submission error:", err?.message || err);
    return { ok: false, error: err?.message || "Failed to send report" };
  }
}

// =========================================================================
// GEMINI TUTOR CHAT — SECURE PROXY / FIREBASE AI LOGIC / OPTIONAL LOCAL KEY
// =========================================================================
const GEMINI_TUTOR_MODELS = ["gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-flash-lite-latest"];

async function askGeminiTutor({ questionContext, history = [], userMessage }) {
  if (!userMessage || !String(userMessage).trim()) {
    return { ok: false, error: "Please enter a question for Gemini." };
  }

  const systemInstruction = [
    "You are PharmaDojo's friendly Year 1 Pharmacy (BUE) study tutor covering IBS 1, Mathematics (MTH101), Organic Chemistry 1 (PMC102), Pharmaceutical Analytical Chemistry 1 (PMCc101), and Pharmacy Orientation, Legislation & Ethics (PCTc101).",
    "Always explain concepts in clear, simple English suited for a first-year pharmacy student.",
    "Avoid unexplained abbreviations — always write out full terms (for example, write 'extracellular matrix' instead of 'ECM', 'sarcoplasmic reticulum' instead of 'SR').",
    "Stay strictly focused on the student's current question and active lecture syllabus.",
    "Keep replies concise and scannable (short paragraphs or 3-5 bullet points, under 180 words unless the student asks for a deep dive).",
    "",
    "CURRENT QUESTION CONTEXT:",
    questionContext || "Year 1 Pharmacy (BUE) study question."
  ].join("\n");

  const cleanHistory = (Array.isArray(history) ? history : [])
    .slice(-10)
    .filter(m => m && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim())
    .map(m => ({
      role: m.role,
      parts: [{ text: m.text.trim().slice(0, 1500) }]
    }));

  const msgText = String(userMessage).trim().slice(0, 800);
  const contents = [
    ...cleanHistory,
    { role: "user", parts: [{ text: msgText }] }
  ];

  // 0. Preferred path when configured: Secure backend proxy (e.g., Cloudflare Worker holding the secret key)
  const proxyUrl = String(window.PHARMADOJO_GEMINI_PROXY_URL || "").trim();
  if (proxyUrl) {
    try {
      const resp = await fetch(proxyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 600 }
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        const reply = (data?.text || data?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
        if (reply) {
          return { ok: true, text: reply, model: data?.model || "gemini-2.5-flash-lite", source: "secure-proxy" };
        }
      }
    } catch (err) {
      console.warn("Gemini Tutor proxy error:", err?.message || err);
    }
  }

  // 1. Personal Gemini API key saved locally in the user's own browser (supports both AQ. auth keys and AIza keys)
  let personalKey = "";
  try { personalKey = (localStorage.getItem("pharmadojo_gemini_key_v1") || "").trim(); } catch (e) {}
  if (personalKey) {
    for (const modelName of GEMINI_TUTOR_MODELS) {
      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": personalKey
            },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents,
              generationConfig: { temperature: 0.6, maxOutputTokens: 600 }
            })
          }
        );
        if (resp.ok) {
          const data = await resp.json();
          const reply = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
          if (reply) {
            return { ok: true, text: reply, model: modelName, source: "personal-key" };
          }
        }
      } catch (err) {
        console.warn(`Personal Gemini key (${modelName}) error:`, err?.message || err);
      }
    }
  }

  // 2. Connected Firebase AI Logic fallback (Gemini Developer API — zero user API key required)
  if (aiReady && ai) {
    let lastErr = null;
    for (const modelName of GEMINI_TUTOR_MODELS) {
      try {
        const model = getGenerativeModel(ai, {
          model: modelName,
          systemInstruction,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 600
          }
        });
        const chat = model.startChat({ history: cleanHistory });
        const result = await chat.sendMessage(msgText);
        const reply = (result?.response?.text?.() || "").trim();
        if (reply) {
          return { ok: true, text: reply, model: modelName, source: "firebase-ai" };
        }
      } catch (err) {
        lastErr = err;
        console.warn(`Gemini Tutor (${modelName}) error:`, err?.message || err);
      }
    }
    const msg = String(lastErr?.message || "");
    if (/429|quota|resource_exhausted/i.test(msg)) {
      return { ok: false, error: "Gemini is busy right now (rate limit). Wait a few seconds and try again." };
    }
    if (/free tier is not available|billing|PERMISSION_DENIED|403/i.test(msg)) {
      return {
        ok: false,
        needsKeyOrBilling: true,
        error: "The shared Gemini API for this project needs billing enabled in Google AI Studio, OR you can paste your own Gemini API key below to chat right now."
      };
    }
    return { ok: false, error: "Could not reach Gemini right now. Please try again in a moment." };
  }

  return { ok: false, needsKeyOrBilling: true, error: "Gemini tutor is not connected yet. Paste your Gemini API key below or connect the site proxy." };
}

initCloud();

window.PharmaCloud = {
  isReady: () => cloudReady,
  isAIReady: () => Boolean(String(window.PHARMADOJO_GEMINI_PROXY_URL || "").trim() || aiReady),
  askGeminiTutor,
  sendPresenceHeartbeat,
  getCurrentUser: () => currentUser,
  getSyncState: () => syncState,
  signInWithGoogle,
  signOutGoogle,
  scheduleProgressSync,
  deleteCloudBackup,
  fetchAndApplyQuestionOverrides,
  trackDailyVisit,
  trackQuestionAnswered,
  trackSessionCompleted,
  trackVideoPlay,
  submitQuestionReport
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      fetchAndApplyQuestionOverrides();
      trackDailyVisit();
      startPresenceHeartbeat();
    }, 150);
  });
} else {
  setTimeout(() => {
    fetchAndApplyQuestionOverrides();
    trackDailyVisit();
    startPresenceHeartbeat();
  }, 150);
}
