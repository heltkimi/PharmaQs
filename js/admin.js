// PharmaDojo Admin Dashboard — Real-Time Live Analytics & Question Moderation (Firebase SDK 12.6.0)
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  increment,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

if (typeof convertTFToMatching === "function") {
  convertTFToMatching(QUESTIONS);
  convertTFToMatching(REVISION_QUESTIONS);
}

const ALL_BANK_QUESTIONS = [
  ...REVISION_QUESTIONS,
  ...QUESTIONS,
  ...(typeof MATH_QUESTIONS !== "undefined" ? MATH_QUESTIONS : []),
  ...(typeof ORGANIC_QUESTIONS !== "undefined" ? ORGANIC_QUESTIONS : []),
  ...(typeof ANALYTICAL_QUESTIONS !== "undefined" ? ANALYTICAL_QUESTIONS : []),
  ...(typeof ORIENTATION_QUESTIONS !== "undefined" ? ORIENTATION_QUESTIONS : [])
];
const QUESTION_MAP = new Map(ALL_BANK_QUESTIONS.map(q => [q.id, q]));

const ALL_UNITS_META = [
  ...REVISION_LECTURES.map(u => ({ id: String(u.id), subject: "ibs", label: `IBS · ${u.code}` })),
  ...LECTURES.map(u => ({ id: String(u.id), subject: "ibs", label: `IBS · ${u.code}` })),
  ...(typeof MATH_UNITS !== "undefined" ? MATH_UNITS.map(u => ({ id: String(u.id), subject: "math", label: `Math · ${u.code}` })) : []),
  ...(typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS.map(u => ({ id: String(u.id), subject: "org", label: `Organic · ${u.code}` })) : []),
  ...(typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS.map(u => ({ id: String(u.id), subject: "ana", label: `Analytical · ${u.code}` })) : []),
  ...(typeof ORIENTATION_UNITS !== "undefined" ? ORIENTATION_UNITS.map(u => ({ id: String(u.id), subject: "ori", label: `Orientation · ${u.code}` })) : [])
];
const UNIT_LABEL_MAP = new Map(ALL_UNITS_META.map(u => [u.id, u]));

const VIEW_LABELS = {
  home: "Dashboard Home",
  "ibs-hub": "IBS 1 Hub",
  "ibs-lectures": "IBS 1 Lectures",
  "ibs-revision": "IBS 1 Revision",
  "ibs-mocks": "IBS 1 Mocks",
  "ibs-videos": "IBS 1 Videos",
  "math-hub": "Math Hub",
  "math-sheets": "Math Sheets",
  "math-revision": "Math Revision",
  "math-mocks": "Math Mocks",
  "math-videos": "Math Videos",
  "org-hub": "Organic Hub",
  "org-lectures": "Organic Lectures 1–12",
  "org-oral": "Organic Final & Oral",
  "org-mocks": "Organic Mocks",
  "org-videos": "Organic Videos",
  "ana-hub": "Analytical Hub",
  "ana-lectures": "Analytical Lectures 1–12",
  "ana-schemes": "Analytical Schemes & Oral",
  "ana-mocks": "Analytical Mocks",
  "ana-videos": "Analytical Videos",
  "ori-hub": "Orientation Hub",
  "ori-lectures": "Orientation Lectures 1–12",
  "ori-decks": "Orientation High-Yield Decks",
  "ori-mocks": "Orientation Mocks",
  "ori-videos": "Orientation Videos",
  exam: "Solving Questions",
  results: "Viewing Results"
};

let app = null;
let auth = null;
let db = null;
let currentUser = null;

let reportsData = [];
let overridesMap = {};
let dailyAnalytics = [];
let visitorsData = [];
let unitsAnalytics = [];
let questionAnalytics = [];
let presenceData = [];

let unsubscribers = [];
let presenceRefreshTimer = null;
const ONLINE_WINDOW_MS = 150 * 1000; // 2.5 minutes

let activeTab = "analytics";
let activeRange = "all"; // today | 7d | 14d | all
let showDailyTable = false;
let activeReportFilter = "pending";
let editingContext = null;

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("translate-y-24", "opacity-0");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("translate-y-24", "opacity-0"), 3000);
}

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getDateNDaysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isSyntheticTestDoc(id) {
  return /^2099-/.test(String(id || "")) || /diag_test_/i.test(String(id || ""));
}

function getSubjectOfLec(lecId) {
  const s = String(lecId || "");
  if (s.startsWith("ori-") || s.startsWith("ori_")) return "ori";
  if (s.startsWith("ana-") || s.startsWith("ana_")) return "ana";
  if (s.startsWith("org-") || s.startsWith("org_")) return "org";
  if (s.startsWith("math-") || s.startsWith("math_")) return "math";
  return "ibs";
}

function formatUnitName(rawKey) {
  const key = String(rawKey || "");
  const normalized = key.replace(/^lec_/, "").replace(/_/g, "-");
  const exact = UNIT_LABEL_MAP.get(key) || UNIT_LABEL_MAP.get(normalized) || UNIT_LABEL_MAP.get(key.replace(/^lec_/, ""));
  if (exact) return exact.label;
  return normalized.toUpperCase();
}

function formatRelativeSeconds(ts) {
  const ms = ts?.toMillis ? ts.toMillis() : (typeof ts === "number" ? ts : 0);
  if (!ms) return "—";
  const diffSec = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (diffSec < 15) return "Just now";
  if (diffSec < 60) return `${diffSec}s ago`;
  const min = Math.round(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.round(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatDateRel(ts) {
  if (!ts) return "Just now";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function getEffectiveQuestion(qId) {
  const orig = QUESTION_MAP.get(qId);
  if (!orig) return null;
  const copy = JSON.parse(JSON.stringify(orig));
  const ov = overridesMap[qId];
  if (ov && ov.action === "replace" && ov.replacement) {
    Object.assign(copy, ov.replacement);
  }
  return copy;
}

function updateBankTotalHeading() {
  const heading = document.getElementById("admin-bank-total-heading");
  if (heading) heading.textContent = `Browse & Edit Any Question (${ALL_BANK_QUESTIONS.length.toLocaleString()} Total)`;
}

function populateLectureFilterDropdown(subjectFilter = "all") {
  const sel = document.getElementById("admin-q-lec-filter");
  if (!sel) return;
  const prev = sel.value || "all";
  sel.innerHTML = `<option value="all">All Units</option>`;
  ALL_UNITS_META
    .filter(u => subjectFilter === "all" || u.subject === subjectFilter)
    .forEach(u => {
      const opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = u.label;
      sel.appendChild(opt);
    });
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function onSubjectFilterChange() {
  const sub = document.getElementById("admin-q-subject-filter")?.value || "all";
  populateLectureFilterDropdown(sub);
  renderQuestionBrowser();
}

function stopLiveListeners() {
  unsubscribers.forEach(fn => { try { fn(); } catch (e) {} });
  unsubscribers = [];
  if (presenceRefreshTimer) {
    clearInterval(presenceRefreshTimer);
    presenceRefreshTimer = null;
  }
}

function startLiveListeners() {
  stopLiveListeners();
  if (!db || !currentUser) return;

  const markSynced = () => {
    const el = document.getElementById("admin-sync-status");
    if (el) el.textContent = `● Live · ${new Date().toLocaleTimeString()}`;
  };

  // 1. Live Presence
  unsubscribers.push(onSnapshot(collection(db, "analytics_presence"), snap => {
    const next = [];
    snap.forEach(d => {
      if (!isSyntheticTestDoc(d.id)) next.push({ id: d.id, ...d.data() });
    });
    presenceData = next;
    renderAnalytics();
    markSynced();
  }, err => console.warn("Presence listener error:", err?.code || err?.message)));

  // 2. Live Daily Aggregates
  unsubscribers.push(onSnapshot(collection(db, "analytics_daily"), snap => {
    const next = [];
    snap.forEach(d => {
      if (!isSyntheticTestDoc(d.id)) next.push({ id: d.id, ...d.data() });
    });
    next.sort((a, b) => a.id.localeCompare(b.id));
    dailyAnalytics = next;
    renderAnalytics();
    markSynced();
  }, err => console.warn("Daily analytics listener error:", err?.code || err?.message)));

  // 3. Live Visitors
  unsubscribers.push(onSnapshot(collection(db, "analytics_visitors"), snap => {
    const next = [];
    snap.forEach(d => {
      if (!isSyntheticTestDoc(d.id)) next.push({ id: d.id, ...d.data() });
    });
    visitorsData = next;
    renderAnalytics();
    markSynced();
  }, err => console.warn("Visitors listener error:", err?.code || err?.message)));

  // 4. Live Unit Counters
  unsubscribers.push(onSnapshot(collection(db, "analytics_units"), snap => {
    const next = [];
    snap.forEach(d => {
      if (!isSyntheticTestDoc(d.id)) next.push({ id: d.id, ...d.data() });
    });
    unitsAnalytics = next;
    renderAnalytics();
  }, err => console.warn("Units analytics listener error:", err?.code || err?.message)));

  // 5. Live Reports
  unsubscribers.push(onSnapshot(collection(db, "reports"), snap => {
    const next = [];
    snap.forEach(d => next.push({ id: d.id, ...d.data() }));
    next.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
    reportsData = next;
    const pendingCnt = reportsData.filter(r => r.status === "pending").length;
    const badgeRep = document.getElementById("badge-pending-reports");
    if (badgeRep) badgeRep.textContent = String(pendingCnt);
    renderReports();
    markSynced();
  }, err => console.warn("Reports listener error:", err?.code || err?.message)));

  // 6. Live Overrides
  unsubscribers.push(onSnapshot(collection(db, "question_overrides"), snap => {
    const next = {};
    snap.forEach(d => { next[d.id] = { id: d.id, ...d.data() }; });
    overridesMap = next;
    const badgeOv = document.getElementById("badge-active-overrides");
    if (badgeOv) badgeOv.textContent = String(Object.keys(overridesMap).length);
    renderOverrides();
    renderQuestionBrowser();
    renderReports();
  }, err => console.warn("Overrides listener error:", err?.code || err?.message)));

  // Periodic UI refresh so "Xs ago" and online timeout window stay fresh
  presenceRefreshTimer = setInterval(() => {
    if (document.visibilityState === "visible" && currentUser) {
      renderAnalytics();
    }
  }, 15000);
}

async function refreshAll() {
  if (!db || !currentUser) return;
  const statusEl = document.getElementById("admin-sync-status");
  if (statusEl) statusEl.textContent = "Syncing…";

  try {
    const [repSnap, ovSnap, dailySnap, visSnap, unitSnap, qaSnap, presSnap] = await Promise.all([
      getDocs(collection(db, "reports")),
      getDocs(collection(db, "question_overrides")),
      getDocs(collection(db, "analytics_daily")),
      getDocs(collection(db, "analytics_visitors")),
      getDocs(collection(db, "analytics_units")),
      getDocs(collection(db, "analytics_questions")),
      getDocs(collection(db, "analytics_presence"))
    ]);

    reportsData = [];
    repSnap.forEach(d => reportsData.push({ id: d.id, ...d.data() }));
    reportsData.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));

    overridesMap = {};
    ovSnap.forEach(d => { overridesMap[d.id] = { id: d.id, ...d.data() }; });

    dailyAnalytics = [];
    dailySnap.forEach(d => { if (!isSyntheticTestDoc(d.id)) dailyAnalytics.push({ id: d.id, ...d.data() }); });
    dailyAnalytics.sort((a, b) => a.id.localeCompare(b.id));

    visitorsData = [];
    visSnap.forEach(d => { if (!isSyntheticTestDoc(d.id)) visitorsData.push({ id: d.id, ...d.data() }); });

    unitsAnalytics = [];
    unitSnap.forEach(d => { if (!isSyntheticTestDoc(d.id)) unitsAnalytics.push({ id: d.id, ...d.data() }); });

    questionAnalytics = [];
    qaSnap.forEach(d => { if (!isSyntheticTestDoc(d.id)) questionAnalytics.push({ id: d.id, ...d.data() }); });

    presenceData = [];
    presSnap.forEach(d => { if (!isSyntheticTestDoc(d.id)) presenceData.push({ id: d.id, ...d.data() }); });

    const badgeRep = document.getElementById("badge-pending-reports");
    const badgeOv = document.getElementById("badge-active-overrides");
    if (badgeRep) badgeRep.textContent = String(reportsData.filter(r => r.status === "pending").length);
    if (badgeOv) badgeOv.textContent = String(Object.keys(overridesMap).length);

    renderAnalytics();
    renderReports();
    renderOverrides();
    renderQuestionBrowser();
    if (statusEl) statusEl.textContent = `● Live · ${new Date().toLocaleTimeString()}`;
  } catch (err) {
    console.error("Admin load error:", err);
    if (statusEl) statusEl.textContent = "Sync error";
    showToast(`Firestore read error: ${err?.code || err?.message}`);
  }
}

async function runTrackingSelfTest() {
  if (!db) return;
  const dateId = getTodayStr();
  try {
    await setDoc(doc(db, "analytics_daily", dateId), {
      date: dateId,
      visits: increment(0),
      updatedAt: serverTimestamp()
    }, { merge: true });
    showToast("✓ Analytics write pipeline is 100% healthy (HTTP 200)!");
    await refreshAll();
  } catch (err) {
    showToast(`✕ Pipeline error: ${err?.code || err?.message}`);
  }
}

function initFirebase() {
  const cfg = window.PHARMADOJO_FIREBASE_CONFIG || {};
  const errBox = document.getElementById("admin-auth-error");
  if (!cfg.apiKey || !cfg.projectId) {
    if (errBox) {
      errBox.classList.remove("hidden");
      errBox.textContent = "Firebase config missing in js/firebase-config.js.";
    }
    return false;
  }
  app = getApps().length ? getApps()[0] : initializeApp(cfg);
  auth = getAuth(app);
  db = getFirestore(app);

  onAuthStateChanged(auth, async user => {
    const gate = document.getElementById("admin-auth-gate");
    const dash = document.getElementById("admin-dashboard");
    const pill = document.getElementById("admin-user-pill");
    const refBtn = document.getElementById("btn-admin-refresh");
    const outBtn = document.getElementById("btn-admin-signout");
    const allowedEmail = (window.PHARMADOJO_ADMIN_EMAIL || "").trim().toLowerCase();

    if (!user) {
      currentUser = null;
      stopLiveListeners();
      gate.classList.remove("hidden");
      dash.classList.add("hidden");
      pill?.classList.add("hidden");
      pill?.classList.remove("sm:inline-flex");
      refBtn?.classList.add("hidden");
      outBtn?.classList.add("hidden");
      return;
    }

    const userEmail = (user.email || "").trim().toLowerCase();
    if (allowedEmail && userEmail !== allowedEmail) {
      await signOut(auth);
      if (errBox) {
        errBox.classList.remove("hidden");
        errBox.textContent = `Access denied for ${user.email}. Only the authorized PharmaDojo admin account can sign in.`;
      }
      return;
    }

    currentUser = user;
    if (errBox) errBox.classList.add("hidden");
    gate.classList.add("hidden");
    dash.classList.remove("hidden");
    if (pill) {
      pill.textContent = `✓ ${user.email}`;
      pill.classList.remove("hidden");
      pill.classList.add("sm:inline-flex");
    }
    refBtn?.classList.remove("hidden");
    outBtn?.classList.remove("hidden");

    populateLectureFilterDropdown("all");
    syncRangeButtons();
    await refreshAll();
    startLiveListeners();
  });
  return true;
}

async function signInAdmin() {
  const errBox = document.getElementById("admin-auth-error");
  if (!auth) return;
  try {
    if (errBox) errBox.classList.add("hidden");
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (errBox) {
      errBox.classList.remove("hidden");
      errBox.textContent = e?.message || "Sign-in failed.";
    }
  }
}

async function signOutAdmin() {
  stopLiveListeners();
  if (auth) await signOut(auth);
  showToast("Signed out.");
}

function switchTab(tab) {
  activeTab = tab;
  ["analytics", "reports", "questions"].forEach(name => {
    const btn = document.getElementById(`tab-btn-${name}`);
    const panel = document.getElementById(`panel-${name}`);
    const act = name === tab;
    if (btn) {
      btn.setAttribute("aria-selected", act ? "true" : "false");
      btn.classList.toggle("border-indigo-600", act);
      btn.classList.toggle("dark:border-indigo-400", act);
      btn.classList.toggle("border-transparent", !act);
      btn.classList.toggle("text-indigo-600", act);
      btn.classList.toggle("dark:text-indigo-300", act);
      btn.classList.toggle("font-extrabold", act);
      btn.classList.toggle("text-slate-500", !act);
      btn.classList.toggle("dark:text-slate-400", !act);
    }
    if (panel) panel.hidden = !act;
  });
  const rangeBar = document.getElementById("analytics-range-bar");
  if (rangeBar) rangeBar.classList.toggle("hidden", tab !== "analytics");
}

function syncRangeButtons() {
  document.querySelectorAll(".range-btn").forEach(btn => {
    const act = btn.getAttribute("data-range") === activeRange;
    btn.className = `range-btn px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
      act
        ? "bg-indigo-600 text-white shadow-sm"
        : "text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.06]"
    }`;
  });
}

function setRange(r) {
  activeRange = r;
  syncRangeButtons();
  renderAnalytics();
}

function toggleDailyTable() {
  showDailyTable = !showDailyTable;
  const tbl = document.getElementById("analytics-daily-table");
  const btn = document.getElementById("btn-toggle-daily-table");
  if (tbl) tbl.classList.toggle("hidden", !showDailyTable);
  if (btn) btn.textContent = showDailyTable ? "Hide Table" : "Table";
}

function filterByRange(items, dateField = "id") {
  if (activeRange === "all") return items;
  const todayStr = getTodayStr();
  const minDate = activeRange === "today" ? todayStr : (activeRange === "7d" ? getDateNDaysAgo(6) : getDateNDaysAgo(13));
  return items.filter(x => String(x[dateField] || "") >= minDate);
}

// =========================================================================
// LIVE ANALYTICS RENDERING
// =========================================================================
function renderAnalytics() {
  const kpiGrid = document.getElementById("analytics-kpi-grid");
  if (!kpiGrid) return;

  const todayStr = getTodayStr();
  const nowMs = Date.now();
  const rangedDaily = filterByRange(dailyAnalytics, "id");
  const rangedVisitors = filterByRange(visitorsData, "date");

  // Live online presence
  const activeNow = presenceData
    .filter(p => {
      const ms = p.lastSeen?.toMillis ? p.lastSeen.toMillis() : 0;
      return ms > 0 && (nowMs - ms) <= ONLINE_WINDOW_MS;
    })
    .sort((a, b) => (b.lastSeen?.toMillis?.() || 0) - (a.lastSeen?.toMillis?.() || 0));

  const onlineCount = activeNow.length;
  const onlineMobile = activeNow.filter(p => p.deviceType === "mobile").length;
  const onlineDesktop = onlineCount - onlineMobile;

  // Live Banner Update
  const headline = document.getElementById("live-online-headline");
  const ping = document.getElementById("live-dot-ping");
  const core = document.getElementById("live-dot-core");
  const viewsEl = document.getElementById("live-active-views");
  const sessBadge = document.getElementById("live-sessions-count");
  if (headline) headline.textContent = `${onlineCount} Online Now`;
  if (ping) ping.classList.toggle("hidden", onlineCount === 0);
  if (core) core.className = `relative inline-flex rounded-full h-2.5 w-2.5 ${onlineCount > 0 ? "bg-emerald-500" : "bg-slate-400"}`;
  if (sessBadge) sessBadge.textContent = `${onlineCount} active now`;

  if (viewsEl) {
    if (!onlineCount) {
      viewsEl.textContent = "No active browsers right now — numbers update automatically the moment someone opens the site.";
    } else {
      const byView = {};
      activeNow.forEach(p => {
        const lbl = VIEW_LABELS[p.view] || p.view || "Dashboard Home";
        byView[lbl] = (byView[lbl] || 0) + 1;
      });
      viewsEl.textContent = "Studying now: " + Object.entries(byView).map(([k, v]) => `${v} on ${k}`).join(" · ");
    }
  }

  // Core Aggregations
  const todayDoc = dailyAnalytics.find(d => d.id === todayStr) || {};
  const totalVisits = rangedDaily.reduce((s, d) => s + (Number(d.visits) || 0), 0);
  const todayVisits = Number(todayDoc.visits) || 0;
  const totalQAns = rangedDaily.reduce((s, d) => s + (Number(d.questionsAnswered) || 0), 0);
  const todayQAns = Number(todayDoc.questionsAnswered) || 0;
  const totalQCor = rangedDaily.reduce((s, d) => s + (Number(d.questionsCorrect) || 0), 0);
  const avgAcc = totalQAns > 0 ? Math.round((totalQCor / totalQAns) * 100) : null;
  const totalMocks = rangedDaily.reduce((s, d) => s + (Number(d.mocksCompleted) || 0), 0);
  const mockSum = rangedDaily.reduce((s, d) => s + (Number(d.mockPctSum) || 0), 0);
  const avgMock = totalMocks > 0 ? Math.round(mockSum / totalMocks) : null;
  const totalVideos = rangedDaily.reduce((s, d) => s + (Number(d.videoPlays) || 0), 0);

  const uniqueDevices = new Set(rangedVisitors.map(v => v.deviceId)).size;
  const loggedInDevices = new Set(rangedVisitors.filter(v => v.loggedIn === true).map(v => v.deviceId)).size;
  const loggedInPct = uniqueDevices > 0 ? Math.round((loggedInDevices / uniqueDevices) * 100) : 0;
  const todayDevices = new Set(visitorsData.filter(v => v.date === todayStr).map(v => v.deviceId)).size;
  const todayLoggedIn = new Set(visitorsData.filter(v => v.date === todayStr && v.loggedIn === true).map(v => v.deviceId)).size;

  const rangeLabel = activeRange === "today" ? "Today" : activeRange === "7d" ? "Last 7 days" : activeRange === "14d" ? "Last 14 days" : "All time";

  kpiGrid.innerHTML = `
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-emerald-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Online Right Now</div>
      <div class="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">${onlineCount}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${onlineCount ? `${onlineDesktop} desktop · ${onlineMobile} mobile` : "Idle right now"}</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-indigo-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Unique Students</div>
      <div class="font-display text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 tabular-nums">${uniqueDevices}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${todayDevices} active today · ${rangeLabel}</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-sky-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Visits</div>
      <div class="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">${totalVisits}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${todayVisits} visits today</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-violet-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Google Signed-In</div>
      <div class="font-display text-2xl font-extrabold text-violet-600 dark:text-violet-400 mt-1 tabular-nums flex items-baseline gap-1.5">
        <span>${loggedInDevices}</span>
        <span class="text-xs font-bold px-1.5 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300">${uniqueDevices > 0 ? loggedInPct + "%" : "—"}</span>
      </div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${todayLoggedIn} signed in today</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-indigo-400">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Questions Solved</div>
      <div class="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">${totalQAns}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${todayQAns} solved today</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-emerald-400">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Class Accuracy</div>
      <div class="font-display text-2xl font-extrabold ${avgAcc === null ? "text-slate-400" : avgAcc >= 70 ? "text-emerald-600 dark:text-emerald-400" : avgAcc >= 50 ? "text-amber-600 dark:text-amber-400" : "text-rose-600 dark:text-rose-400"} mt-1 tabular-nums">${avgAcc !== null ? avgAcc + "%" : "—"}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${totalQCor} / ${totalQAns} correct</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-amber-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mocks Completed</div>
      <div class="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1 tabular-nums">${totalMocks}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">${avgMock !== null ? "Avg score " + avgMock + "%" : "No completed mocks"}</div>
    </div>
    <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-cyan-500">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Video Plays</div>
      <div class="font-display text-2xl font-extrabold text-cyan-600 dark:text-cyan-400 mt-1 tabular-nums">${totalVideos}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400">All 4 subjects</div>
    </div>
  `;

  // 14-Day Continuous Calendar Series
  const dayMap = new Map(dailyAnalytics.map(d => [d.id, d]));
  const visByDay = {};
  visitorsData.forEach(v => {
    if (!visByDay[v.date]) visByDay[v.date] = new Set();
    visByDay[v.date].add(v.deviceId);
  });

  const days14 = [];
  for (let i = 13; i >= 0; i--) {
    const id = getDateNDaysAgo(i);
    const d = dayMap.get(id) || {};
    days14.push({
      id,
      visits: Number(d.visits) || 0,
      unique: visByDay[id] ? visByDay[id].size : (Number(d.uniqueVisitors) || 0),
      qs: Number(d.questionsAnswered) || 0,
      correct: Number(d.questionsCorrect) || 0,
      mocks: Number(d.mocksCompleted) || 0
    });
  }

  const chartBox = document.getElementById("analytics-daily-chart");
  const W = 680, H = 205, padL = 38, padR = 16, padT = 18, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const maxVal = Math.max(10, ...days14.map(d => Math.max(d.qs, d.visits)));
  const xPos = i => padL + (i / (days14.length - 1)) * plotW;
  const yPos = v => padT + plotH - (v / maxVal) * plotH;
  const qPoly = days14.map((d, i) => `${xPos(i).toFixed(1)},${yPos(d.qs).toFixed(1)}`).join(" ");
  const vPoly = days14.map((d, i) => `${xPos(i).toFixed(1)},${yPos(d.visits).toFixed(1)}`).join(" ");
  const qArea = `${xPos(0).toFixed(1)},${(padT + plotH).toFixed(1)} ${qPoly} ${xPos(days14.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)}`;

  chartBox.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[460px] h-auto">
      <defs>
        <linearGradient id="adm-q-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#6366f1" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${[0, Math.round(maxVal / 2), maxVal].map(v => `
        <line x1="${padL}" y1="${yPos(v)}" x2="${W - padR}" y2="${yPos(v)}" stroke="currentColor" class="text-slate-200 dark:text-slate-800" stroke-dasharray="4 4"/>
        <text x="${padL - 8}" y="${yPos(v) + 4}" text-anchor="end" font-size="10" fill="#94a3b8" font-weight="700">${v}</text>
      `).join("")}
      <polygon points="${qArea}" fill="url(#adm-q-grad)"/>
      <polyline fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${vPoly}"/>
      <polyline fill="none" stroke="#6366f1" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" points="${qPoly}"/>
      ${days14.map((d, i) => `
        <circle cx="${xPos(i)}" cy="${yPos(d.visits)}" r="3.5" fill="#10b981"><title>${d.id}: ${d.visits} visits (${d.unique} unique)</title></circle>
        <circle cx="${xPos(i)}" cy="${yPos(d.qs)}" r="4.2" fill="#6366f1"><title>${d.id}: ${d.qs} Qs solved</title></circle>
        ${i % 2 === 0 || i === days14.length - 1 ? `<text x="${xPos(i)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="#94a3b8" font-weight="700">${d.id.slice(5)}</text>` : ""}
      `).join("")}
    </svg>
  `;

  // Daily Table
  const tblBox = document.getElementById("analytics-daily-table");
  if (tblBox) {
    tblBox.innerHTML = `
      <table class="w-full text-xs text-left border-collapse">
        <thead>
          <tr class="border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-wider text-slate-400">
            <th class="py-2 pr-3">Date</th>
            <th class="py-2 px-2 text-right">Visits</th>
            <th class="py-2 px-2 text-right">Students</th>
            <th class="py-2 px-2 text-right">Qs Solved</th>
            <th class="py-2 px-2 text-right">Accuracy</th>
            <th class="py-2 pl-2 text-right">Mocks</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800/70">
          ${days14.slice().reverse().map(d => `
            <tr class="${d.id === todayStr ? "bg-indigo-50/50 dark:bg-indigo-500/10 font-bold" : ""}">
              <td class="py-2 pr-3 font-mono">${d.id}${d.id === todayStr ? " (Today)" : ""}</td>
              <td class="py-2 px-2 text-right tabular-nums">${d.visits}</td>
              <td class="py-2 px-2 text-right tabular-nums">${d.unique}</td>
              <td class="py-2 px-2 text-right tabular-nums text-indigo-600 dark:text-indigo-300 font-bold">${d.qs}</td>
              <td class="py-2 px-2 text-right tabular-nums">${d.qs > 0 ? Math.round((d.correct / d.qs) * 100) + "%" : "—"}</td>
              <td class="py-2 pl-2 text-right tabular-nums">${d.mocks}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  // Subject Breakdown (combines new subject counters + legacy lec_* fields)
  const subTotals = { ibs: 0, math: 0, org: 0, ana: 0, ori: 0 };
  rangedDaily.forEach(d => {
    subTotals.ibs += Number(d.ibsSolved) || 0;
    subTotals.math += Number(d.mathSolved) || 0;
    subTotals.org += Number(d.orgSolved) || 0;
    subTotals.ana += Number(d.anaSolved) || 0;
    subTotals.ori += Number(d.oriSolved) || 0;
    Object.keys(d).forEach(k => {
      if (k.startsWith("lec_") && typeof d[k] === "number") {
        const sub = getSubjectOfLec(k.slice(4));
        subTotals[sub] = (subTotals[sub] || 0) + d[k];
      }
    });
  });

  const subMeta = [
    { id: "ibs", name: "IBS 1", bar: "bg-indigo-500", text: "text-indigo-600 dark:text-indigo-300" },
    { id: "math", name: "Mathematics (MTH101)", bar: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-300" },
    { id: "org", name: "Organic Chemistry 1", bar: "bg-violet-500", text: "text-violet-600 dark:text-violet-300" },
    { id: "ana", name: "Analytical Chemistry 1", bar: "bg-cyan-500", text: "text-cyan-600 dark:text-cyan-300" },
    { id: "ori", name: "Pharmacy Orientation", bar: "bg-amber-500", text: "text-amber-600 dark:text-amber-300" }
  ];
  const maxSub = Math.max(1, ...Object.values(subTotals));
  const subBox = document.getElementById("analytics-subject-bars");
  if (subBox) {
    subBox.innerHTML = subMeta.map(s => {
      const cnt = subTotals[s.id] || 0;
      const pct = Math.round((cnt / maxSub) * 100);
      return `
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs font-bold">
            <span class="${s.text}">${s.name}</span>
            <span class="tabular-nums text-slate-700 dark:text-slate-200">${cnt} Qs</span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full ${s.bar} transition-all" style="width:${cnt > 0 ? Math.max(4, pct) : 0}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Live & Recent Sessions Feed
  const sessBox = document.getElementById("analytics-live-sessions");
  if (sessBox) {
    const recentPres = presenceData
      .slice()
      .sort((a, b) => (b.lastSeen?.toMillis?.() || 0) - (a.lastSeen?.toMillis?.() || 0))
      .slice(0, 12);

    if (!recentPres.length) {
      sessBox.innerHTML = `<div class="py-8 text-center text-xs text-slate-400">No session heartbeats recorded yet.</div>`;
    } else {
      sessBox.innerHTML = recentPres.map(p => {
        const ms = p.lastSeen?.toMillis ? p.lastSeen.toMillis() : 0;
        const isLive = ms > 0 && (nowMs - ms) <= ONLINE_WINDOW_MS;
        const viewName = VIEW_LABELS[p.view] || p.view || "Dashboard Home";
        return `
          <div class="p-3 rounded-xl border ${isLive ? "border-emerald-200/80 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-500/[0.06]" : "border-slate-200/70 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50"} flex items-center justify-between gap-3 text-xs">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0 ${isLive ? "bg-emerald-500" : "bg-slate-400"}"></span>
              <div class="min-w-0">
                <div class="font-bold text-slate-900 dark:text-white truncate">${p.deviceType === "mobile" ? "📱 Mobile" : "💻 Desktop"} · ${escapeHtml(viewName)}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400">${p.loggedIn ? "Google Signed-In" : "Guest Student"} · ID ${escapeHtml(String(p.deviceId || p.id).slice(0, 8))}</div>
              </div>
            </div>
            <span class="shrink-0 text-[11px] font-bold ${isLive ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"} tabular-nums">${isLive ? "Online · " : ""}${formatRelativeSeconds(p.lastSeen)}</span>
          </div>
        `;
      }).join("");
    }
  }

  // Most Studied Units (merge new analytics_units + legacy analytics_daily lec_*)
  const unitMap = new Map();
  unitsAnalytics.forEach(u => {
    const id = String(u.unitId || u.id);
    unitMap.set(id, {
      id,
      attempts: Number(u.attempts) || 0,
      correct: Number(u.correct) || 0
    });
  });
  dailyAnalytics.forEach(d => {
    Object.keys(d).forEach(k => {
      if (k.startsWith("lec_") && typeof d[k] === "number") {
        const id = k.slice(4);
        const prev = unitMap.get(id) || { id, attempts: 0, correct: null };
        prev.attempts += d[k];
        unitMap.set(id, prev);
      }
    });
  });

  const sortedUnits = [...unitMap.values()].filter(u => u.attempts > 0).sort((a, b) => b.attempts - a.attempts).slice(0, 8);
  const lecBox = document.getElementById("analytics-lecture-bars");
  if (lecBox) {
    if (!sortedUnits.length) {
      lecBox.innerHTML = `<div class="py-8 text-center text-xs text-slate-400">No unit solve data yet.</div>`;
    } else {
      const maxU = sortedUnits[0].attempts || 1;
      lecBox.innerHTML = sortedUnits.map(u => {
        const accTxt = typeof u.correct === "number" && u.attempts > 0 ? ` · ${Math.round((u.correct / u.attempts) * 100)}%` : "";
        return `
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold gap-2">
              <span class="text-slate-800 dark:text-slate-200 truncate">${escapeHtml(formatUnitName(u.id))}</span>
              <span class="tabular-nums text-slate-500 shrink-0">${u.attempts} Qs${accTxt}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-indigo-500" style="width:${Math.round((u.attempts / maxU) * 100)}%"></div></div>
          </div>
        `;
      }).join("");
    }
  }

  // Hardest Questions
  const hardBox = document.getElementById("analytics-hardest-list");
  const hardest = questionAnalytics
    .filter(q => (Number(q.attempts) || 0) >= 2)
    .map(q => ({ ...q, acc: Math.round(((Number(q.correct) || 0) / Math.max(1, Number(q.attempts))) * 100) }))
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 8);
  if (hardBox) {
    hardBox.innerHTML = hardest.length ? hardest.map(item => {
      const q = getEffectiveQuestion(item.questionId);
      return `
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
          <div class="min-w-0">
            <div class="font-bold text-slate-900 dark:text-white truncate">${escapeHtml(item.questionId)} · ${escapeHtml(q ? q.prompt : "")}</div>
            <div class="text-[11px] text-slate-500">${item.attempts} attempts · <span class="text-rose-600 dark:text-rose-400 font-bold">${item.acc}% accuracy</span></div>
          </div>
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(item.questionId)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold hover:border-indigo-500">Edit</button>
        </div>
      `;
    }).join("") : `<div class="py-6 text-center text-xs text-slate-400">Appears once students answer questions (2+ attempts).</div>`;
  }

  // Most Reported Questions
  const repBox = document.getElementById("analytics-reported-list");
  const topRep = questionAnalytics.filter(q => (Number(q.reports) || 0) > 0).sort((a, b) => (b.reports || 0) - (a.reports || 0)).slice(0, 8);
  if (repBox) {
    repBox.innerHTML = topRep.length ? topRep.map(item => {
      const q = getEffectiveQuestion(item.questionId);
      return `
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
          <div class="min-w-0">
            <div class="font-bold text-slate-900 dark:text-white truncate">${escapeHtml(item.questionId)} · ${escapeHtml(q ? q.prompt : "")}</div>
            <div class="text-[11px] text-rose-600 dark:text-rose-400 font-bold">${item.reports} report${item.reports === 1 ? "" : "s"}</div>
          </div>
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(item.questionId)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold hover:border-indigo-500">Edit</button>
        </div>
      `;
    }).join("") : `<div class="py-6 text-center text-xs text-slate-400">No reported questions yet.</div>`;
  }
}

// =========================================================================
// REPORTS MODERATION
// =========================================================================
function setReportFilter(f) {
  activeReportFilter = f;
  renderReports();
}

function renderReports() {
  document.querySelectorAll(".rfilt-btn").forEach(btn => {
    const f = btn.getAttribute("data-rfilt");
    const act = f === activeReportFilter;
    const cnt = f === "all" ? reportsData.length : reportsData.filter(r => r.status === f).length;
    const baseLbl = f.charAt(0).toUpperCase() + f.slice(1);
    btn.textContent = `${baseLbl} (${cnt})`;
    btn.className = `rfilt-btn px-3.5 py-1.5 rounded-full border text-xs font-bold transition-colors ${
      act
        ? "bg-indigo-600 text-white border-indigo-600"
        : "bg-white dark:bg-[#121621] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
    }`;
  });

  const box = document.getElementById("admin-reports-list");
  if (!box) return;
  const list = activeReportFilter === "all" ? reportsData : reportsData.filter(r => r.status === activeReportFilter);
  if (!list.length) {
    box.innerHTML = `<div class="p-10 rounded-3xl rd-card text-center text-sm text-slate-400">No ${activeReportFilter === "all" ? "" : activeReportFilter + " "}reported questions right now.</div>`;
    return;
  }

  box.innerHTML = list.map(r => {
    const q = getEffectiveQuestion(r.questionId);
    const ov = overridesMap[r.questionId];
    const isDeleted = ov && ov.action === "delete";
    const isReplaced = ov && ov.action === "replace";
    const statusCls = r.status === "pending"
      ? "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
      : r.status === "deleted"
        ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
        : r.status === "replaced"
          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400";

    const letters = ["A", "B", "C", "D"];
    let qDetail = "";
    if (q && q.type === "mcq") {
      qDetail = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs pt-1">
        ${q.options.map((o, i) => `<div class="px-2.5 py-1.5 rounded-lg border ${i === q.answer ? "border-emerald-300 bg-emerald-50/70 dark:bg-emerald-500/10 font-bold text-emerald-800 dark:text-emerald-200" : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"}">${letters[i]}. ${escapeHtml(o)}</div>`).join("")}
      </div>`;
    } else if (q && (q.modelAnswer || q.explanation)) {
      qDetail = `<div class="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl"><strong>Answer / Note:</strong> ${escapeHtml(q.modelAnswer || q.explanation)}</div>`;
    }

    return `
      <div class="p-5 rounded-3xl rd-card space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900">${escapeHtml(r.questionId)}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">${escapeHtml(r.lecLabel || r.lec)}</span>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300">${escapeHtml(r.reason)}</span>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${statusCls}">${escapeHtml(r.status)}</span>
            ${isDeleted ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-600 text-white">LIVE DELETED</span>` : ""}
            ${isReplaced ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-600 text-white">LIVE REPLACED</span>` : ""}
          </div>
          <span class="text-[11px] text-slate-400">${formatDateRel(r.createdAt)}</span>
        </div>
        ${r.note ? `<div class="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs text-amber-900 dark:text-amber-200"><strong>Student note:</strong> ${escapeHtml(r.note)}</div>` : ""}
        <div class="space-y-1.5">
          <div class="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">${escapeHtml(q ? q.prompt : r.promptSnapshot)}</div>
          ${qDetail}
          <div class="text-[11px] text-slate-400">📄 ${escapeHtml(r.slideSource || "")}</div>
        </div>
        <div class="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button type="button" onclick="window.AdminApp.ignoreReport('${r.id}')" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">✓ Ignore</button>
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(r.questionId)}', '${r.id}')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">✏️ Replace</button>
          <button type="button" onclick="window.AdminApp.deleteQuestionLive('${escapeHtml(r.questionId)}', '${r.id}')" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm">🗑️ Delete</button>
        </div>
      </div>
    `;
  }).join("");
}

// =========================================================================
// OVERRIDES & FULL QUESTION BROWSER
// =========================================================================
function renderOverrides() {
  const box = document.getElementById("admin-overrides-list");
  if (!box) return;
  const entries = Object.values(overridesMap);
  if (!entries.length) {
    box.innerHTML = `<div class="p-6 rounded-2xl rd-card text-center text-xs text-slate-400">No active overrides — all ${ALL_BANK_QUESTIONS.length.toLocaleString()} original questions are live.</div>`;
    return;
  }
  box.innerHTML = entries.map(ov => {
    const orig = QUESTION_MAP.get(ov.questionId || ov.id);
    const isDel = ov.action === "delete";
    return `
      <div class="p-4 rounded-2xl rd-card flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex items-center gap-2">
            <span class="font-mono font-extrabold px-2 py-0.5 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900">${escapeHtml(ov.questionId || ov.id)}</span>
            <span class="px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${isDel ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"}">${escapeHtml(ov.action)}</span>
          </div>
          <div class="font-semibold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(isDel ? (orig?.prompt || "") : (ov.replacement?.prompt || orig?.prompt || ""))}</div>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(ov.questionId || ov.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:border-indigo-500">✏️ Edit</button>
          <button type="button" onclick="window.AdminApp.restoreOriginalQuestion('${escapeHtml(ov.questionId || ov.id)}')" class="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold">↺ Restore</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderQuestionBrowser() {
  const box = document.getElementById("admin-q-browser-list");
  if (!box) return;
  const subFilter = document.getElementById("admin-q-subject-filter")?.value || "all";
  const lecFilter = document.getElementById("admin-q-lec-filter")?.value || "all";
  const term = (document.getElementById("admin-q-search")?.value || "").trim().toLowerCase();

  let list = ALL_BANK_QUESTIONS;
  if (subFilter !== "all") list = list.filter(q => getSubjectOfLec(q.lec) === subFilter);
  if (lecFilter !== "all") list = list.filter(q => String(q.lec) === lecFilter);
  if (term) list = list.filter(q => `${q.id} ${q.prompt} ${q.modelAnswer || ""} ${(q.options || []).join(" ")}`.toLowerCase().includes(term));

  const slice = list.slice(0, 40);
  if (!slice.length) {
    box.innerHTML = `<div class="p-6 rounded-2xl rd-card text-center text-xs text-slate-400">No questions match your search.</div>`;
    return;
  }

  box.innerHTML = slice.map(orig => {
    const ov = overridesMap[orig.id];
    const q = getEffectiveQuestion(orig.id);
    const isDel = ov?.action === "delete";
    const isRep = ov?.action === "replace";
    return `
      <div class="p-4 rounded-2xl rd-card flex flex-wrap items-center justify-between gap-3 text-xs ${isDel ? "opacity-60" : ""}">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono font-bold text-slate-500">${escapeHtml(orig.id)}</span>
            <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold uppercase">${escapeHtml(orig.type)}</span>
            <span class="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold">${escapeHtml(formatUnitName(orig.lec))}</span>
            ${isDel ? `<span class="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">DELETED</span>` : ""}
            ${isRep ? `<span class="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">REPLACED</span>` : ""}
          </div>
          <div class="font-semibold text-slate-900 dark:text-white">${escapeHtml(q.prompt)}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(orig.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:border-indigo-500">✏️ Replace</button>
          ${isDel
            ? `<button type="button" onclick="window.AdminApp.restoreOriginalQuestion('${escapeHtml(orig.id)}')" class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold">↺ Restore</button>`
            : `<button type="button" onclick="window.AdminApp.deleteQuestionLive('${escapeHtml(orig.id)}')" class="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold hover:bg-rose-100">🗑️ Delete</button>`}
        </div>
      </div>
    `;
  }).join("") + (list.length > 40 ? `<div class="text-center text-xs text-slate-400 pt-2">Showing first 40 of ${list.length} matching questions — refine your search to narrow down.</div>` : "");
}

function openEditQuestion(questionId, reportId = null) {
  const q = getEffectiveQuestion(questionId);
  if (!q) { showToast("Question not found in current bank."); return; }
  editingContext = { questionId, reportId, type: q.type };
  document.getElementById("edit-q-badge").textContent = `${q.id} · ${q.type.toUpperCase()}`;
  document.getElementById("edit-q-title").textContent = reportId ? "Replace Reported Question" : "Replace / Edit Question";
  document.getElementById("edit-q-prompt").value = q.prompt || "";
  document.getElementById("edit-q-slide").value = q.slide || "";

  const mcqBox = document.getElementById("edit-mcq-fields");
  const writBox = document.getElementById("edit-written-fields");
  const accWrap = document.getElementById("edit-quick-accepted-wrap");

  if (q.type === "mcq") {
    mcqBox.classList.remove("hidden");
    writBox.classList.add("hidden");
    for (let i = 0; i < 4; i++) document.getElementById(`edit-opt-${i}`).value = q.options?.[i] || "";
    const rad = document.querySelector(`input[name="edit-mcq-ans"][value="${q.answer ?? 0}"]`);
    if (rad) rad.checked = true;
    document.getElementById("edit-q-explanation").value = q.explanation || "";
  } else {
    mcqBox.classList.add("hidden");
    writBox.classList.remove("hidden");
    document.getElementById("edit-q-model").value = q.modelAnswer || q.explanation || "";
    if (q.type === "quick") {
      accWrap.classList.remove("hidden");
      document.getElementById("edit-q-accepted").value = (q.accepted || []).join(", ");
    } else {
      accWrap.classList.add("hidden");
    }
  }

  const dlg = document.getElementById("modal-edit-question");
  if (dlg && !dlg.open) dlg.showModal();
}

function closeEditDialog() {
  const dlg = document.getElementById("modal-edit-question");
  if (dlg && dlg.open) dlg.close();
  editingContext = null;
}

async function saveReplacement() {
  if (!editingContext || !db || !currentUser) return;
  const { questionId, reportId, type } = editingContext;
  const prompt = document.getElementById("edit-q-prompt").value.trim();
  if (!prompt) { showToast("Prompt cannot be empty."); return; }

  const replacement = { prompt };
  const slide = document.getElementById("edit-q-slide").value.trim();
  if (slide) replacement.slide = slide;

  if (type === "mcq") {
    const opts = [0, 1, 2, 3].map(i => document.getElementById(`edit-opt-${i}`).value.trim());
    if (opts.some(o => !o)) { showToast("Please fill all 4 MCQ options."); return; }
    const checked = document.querySelector('input[name="edit-mcq-ans"]:checked');
    replacement.options = opts;
    replacement.answer = checked ? Number(checked.value) : 0;
    replacement.explanation = document.getElementById("edit-q-explanation").value.trim();
  } else {
    const textVal = document.getElementById("edit-q-model").value.trim();
    if (type === "org" || type === "ana" || type === "ori" || type === "math" || type === "match") {
      replacement.explanation = textVal;
    } else {
      replacement.modelAnswer = textVal;
    }
    if (type === "quick") {
      const acc = document.getElementById("edit-q-accepted").value.split(",").map(s => s.trim()).filter(Boolean);
      if (acc.length) replacement.accepted = acc;
    }
  }

  const btn = document.getElementById("btn-save-replacement");
  if (btn) { btn.disabled = true; btn.textContent = "Publishing…"; }
  try {
    await setDoc(doc(db, "question_overrides", questionId), {
      questionId, action: "replace", replacement,
      updatedBy: currentUser.email, updatedAt: serverTimestamp()
    });
    if (reportId) {
      await updateDoc(doc(db, "reports", reportId), {
        status: "replaced", resolvedBy: currentUser.email, resolvedAt: serverTimestamp()
      });
    }
    closeEditDialog();
    showToast(`✓ Replaced ${questionId} live!`);
  } catch (err) {
    showToast(`Save failed: ${err?.code || err?.message}`);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Save & Publish Live"; }
  }
}

async function deleteQuestionLive(questionId, reportId = null) {
  if (!db || !currentUser) return;
  if (!confirm(`Delete "${questionId}" from the live website for all classmates?`)) return;
  try {
    await setDoc(doc(db, "question_overrides", questionId), {
      questionId, action: "delete",
      updatedBy: currentUser.email, updatedAt: serverTimestamp()
    });
    if (reportId) {
      await updateDoc(doc(db, "reports", reportId), {
        status: "deleted", resolvedBy: currentUser.email, resolvedAt: serverTimestamp()
      });
    }
    showToast(`🗑️ Deleted ${questionId} live!`);
  } catch (err) {
    showToast(`Delete failed: ${err?.code || err?.message}`);
  }
}

async function ignoreReport(reportId) {
  if (!db || !currentUser) return;
  try {
    await updateDoc(doc(db, "reports", reportId), {
      status: "ignored", resolvedBy: currentUser.email, resolvedAt: serverTimestamp()
    });
    showToast("Report marked as ignored.");
  } catch (err) {
    showToast(`Update failed: ${err?.code || err?.message}`);
  }
}

async function restoreOriginalQuestion(questionId) {
  if (!db || !currentUser) return;
  try {
    await deleteDoc(doc(db, "question_overrides", questionId));
    showToast(`↺ Restored original ${questionId} live!`);
  } catch (err) {
    showToast(`Restore failed: ${err?.code || err?.message}`);
  }
}

function exportOverridesJSON() {
  const blob = new Blob([JSON.stringify(overridesMap, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pharmadojo_overrides_${getTodayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Exported active overrides!");
}

window.AdminApp = {
  signInAdmin,
  signOutAdmin,
  refreshAll,
  runTrackingSelfTest,
  switchTab,
  setRange,
  toggleDailyTable,
  setReportFilter,
  onSubjectFilterChange,
  renderQuestionBrowser,
  openEditQuestion,
  closeEditDialog,
  saveReplacement,
  deleteQuestionLive,
  ignoreReport,
  restoreOriginalQuestion,
  exportOverridesJSON
};

updateBankTotalHeading();
initFirebase();
