// PharmaDojo — Live Cloud Sync (Firestore Overrides, Student Reports & Anonymous Site Analytics)
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  increment,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const ANON_DEVICE_KEY = "pharmadojo_anon_device_v1";
const VISIT_STAMP_KEY = "pharmadojo_visit_day_v1";
const OVERRIDES_CACHE_KEY = "pharmadojo_overrides_cache_v1";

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

let db = null;
let cloudReady = false;

function initCloud() {
  const cfg = getConfig();
  if (!cfg) return false;
  try {
    const app = getApps().length ? getApps()[0] : initializeApp(cfg);
    db = getFirestore(app);
    cloudReady = true;
    return true;
  } catch (e) {
    console.warn("PharmaDojo cloud init skipped:", e?.message || e);
    return false;
  }
}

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
  // Apply cached overrides instantly for zero flicker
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

async function trackDailyVisit() {
  if (!cloudReady || !db) return;
  const dateId = getTodayDateId();
  const deviceId = getAnonDeviceId();

  try {
    // Always increment daily visit counter once per page load
    await setDoc(doc(db, "analytics_daily", dateId), {
      date: dateId,
      visits: increment(1),
      updatedAt: serverTimestamp()
    }, { merge: true });

    // Record unique daily visitor once per day per browser
    const lastDay = localStorage.getItem(VISIT_STAMP_KEY);
    if (lastDay !== dateId) {
      const visitorDocId = `${dateId}_${deviceId}`;
      const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "");
      await setDoc(doc(db, "analytics_visitors", visitorDocId), {
        date: dateId,
        deviceId,
        deviceType: isMobile ? "mobile" : "desktop",
        ts: serverTimestamp()
      }, { merge: true });
      await setDoc(doc(db, "analytics_daily", dateId), {
        date: dateId,
        uniqueVisitors: increment(1),
        updatedAt: serverTimestamp()
      }, { merge: true });
      localStorage.setItem(VISIT_STAMP_KEY, dateId);
    }
  } catch (e) {
    // Silent fail so student UX is never interrupted
  }
}

async function trackQuestionAnswered(q, isCorrect) {
  if (!cloudReady || !db || !q || !q.id) return;
  const dateId = getTodayDateId();
  const lecKey = String(q.lec || "unknown").replace(/[^a-zA-Z0-9_-]/g, "_");
  try {
    await Promise.all([
      setDoc(doc(db, "analytics_daily", dateId), {
        date: dateId,
        questionsAnswered: increment(1),
        questionsCorrect: increment(isCorrect ? 1 : 0),
        [`lec_${lecKey}`]: increment(1),
        updatedAt: serverTimestamp()
      }, { merge: true }),
      setDoc(doc(db, "analytics_questions", String(q.id)), {
        questionId: String(q.id),
        lec: String(q.lec || ""),
        qType: String(q.type || ""),
        attempts: increment(1),
        correct: increment(isCorrect ? 1 : 0),
        wrong: increment(isCorrect ? 0 : 1),
        updatedAt: serverTimestamp()
      }, { merge: true })
    ]);
  } catch (e) {}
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
  } catch (e) {}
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
  } catch (e) {}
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
    // Graceful local fallback queue so reports are never lost if offline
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

initCloud();

window.PharmaCloud = {
  isReady: () => cloudReady,
  fetchAndApplyQuestionOverrides,
  trackDailyVisit,
  trackQuestionAnswered,
  trackSessionCompleted,
  trackVideoPlay,
  submitQuestionReport
};

// Trigger initial override sync & daily visit once DOM/app is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      fetchAndApplyQuestionOverrides();
      trackDailyVisit();
    }, 150);
  });
} else {
  setTimeout(() => {
    fetchAndApplyQuestionOverrides();
    trackDailyVisit();
  }, 150);
}
