// PharmaDojo Admin Dashboard — Firebase Google Auth + Live Analytics + Report Moderation (Replace / Delete / Ignore)
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// Convert raw TF placeholders into matching items so question lookup has full prompts
if (typeof convertTFToMatching === "function") {
  convertTFToMatching(QUESTIONS);
  convertTFToMatching(REVISION_QUESTIONS);
}

const ALL_BANK_QUESTIONS = [
  ...REVISION_QUESTIONS,
  ...QUESTIONS,
  ...(typeof MATH_QUESTIONS !== "undefined" ? MATH_QUESTIONS : []),
  ...(typeof ORGANIC_QUESTIONS !== "undefined" ? ORGANIC_QUESTIONS : []),
  ...(typeof ANALYTICAL_QUESTIONS !== "undefined" ? ANALYTICAL_QUESTIONS : [])
];
const QUESTION_MAP = new Map(ALL_BANK_QUESTIONS.map(q => [q.id, q]));

function updateBankTotalHeading() {
  const heading = document.getElementById("admin-bank-total-heading");
  if (heading) heading.textContent = `Browse & Edit Any Question (${ALL_BANK_QUESTIONS.length.toLocaleString()} Bank)`;
}

let app = null;
let auth = null;
let db = null;
let currentUser = null;

let reportsData = [];
let overridesMap = {};
let dailyAnalytics = [];
let visitorsData = [];
let questionAnalytics = [];
let presenceData = [];
let unsubscribePresence = null;
let presenceRefreshTimer = null;
const ONLINE_WINDOW_MS = 150 * 1000; // 2.5 minutes (heartbeats fire every 60s)

let activeTab = "reports";
let activeReportFilter = "pending";
let editingContext = null; // { questionId, reportId? }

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
  el._t = setTimeout(() => el.classList.add("translate-y-24", "opacity-0"), 2600);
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

function formatDateRel(ts) {
  if (!ts) return "Just now";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function populateLectureFilterDropdown() {
  const sel = document.getElementById("admin-q-lec-filter");
  if (!sel || sel.options.length > 1) return;
  [...REVISION_LECTURES, ...LECTURES, ...(typeof MATH_UNITS !== "undefined" ? MATH_UNITS : []), ...(typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS : []), ...(typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS : [])].forEach(l => {
    const opt = document.createElement("option");
    opt.value = String(l.id);
    opt.textContent = `${l.code} — ${l.title}`;
    sel.appendChild(opt);
  });
}

function initFirebase() {
  const cfg = window.PHARMADOJO_FIREBASE_CONFIG || {};
  const errBox = document.getElementById("admin-auth-error");
  if (!cfg.apiKey || !cfg.projectId) {
    if (errBox) {
      errBox.classList.remove("hidden");
      errBox.textContent = "Firebase config is not connected yet. Finish Firebase setup in js/firebase-config.js to enable live Admin sync.";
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
      stopPresenceListener();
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
        errBox.textContent = `Access denied for ${user.email}. Only the authorized PharmaDojo admin account can access this dashboard.`;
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
    populateLectureFilterDropdown();
    await refreshAll();
    startPresenceListener();
  });
  return true;
}

function stopPresenceListener() {
  if (typeof unsubscribePresence === "function") {
    try { unsubscribePresence(); } catch (e) {}
    unsubscribePresence = null;
  }
  if (presenceRefreshTimer) {
    clearInterval(presenceRefreshTimer);
    presenceRefreshTimer = null;
  }
  presenceData = [];
}

function startPresenceListener() {
  if (!db || !currentUser || unsubscribePresence) return;
  try {
    unsubscribePresence = onSnapshot(collection(db, "analytics_presence"), snap => {
      const next = [];
      snap.forEach(d => next.push({ id: d.id, ...d.data() }));
      presenceData = next;
      renderAnalytics();
    }, err => {
      console.warn("Presence listener error:", err?.message || err);
    });
  } catch (e) {
    console.warn("Could not start presence listener:", e?.message || e);
  }
  if (!presenceRefreshTimer) {
    presenceRefreshTimer = setInterval(() => {
      if (document.visibilityState === "visible" && currentUser) {
        renderAnalytics();
      }
    }, 15000);
  }
}

async function signInAdmin() {
  const errBox = document.getElementById("admin-auth-error");
  if (!auth) {
    if (errBox) {
      errBox.classList.remove("hidden");
      errBox.textContent = "Firebase is not initialized yet.";
    }
    return;
  }
  try {
    if (errBox) errBox.classList.add("hidden");
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (errBox) {
      errBox.classList.remove("hidden");
      errBox.textContent = e?.code === "auth/unauthorized-domain"
        ? `Domain "${location.hostname}" needs to be added to Firebase Console → Authentication → Settings → Authorized domains.`
        : (e?.message || "Sign-in failed.");
    }
  }
}

async function signOutAdmin() {
  if (auth) await signOut(auth);
  showToast("Signed out.");
}

async function refreshAll() {
  if (!db || !currentUser) return;
  const statusEl = document.getElementById("admin-sync-status");
  if (statusEl) statusEl.textContent = "Syncing…";

  try {
    const [repSnap, ovSnap, dailySnap, visSnap, qaSnap] = await Promise.all([
      getDocs(collection(db, "reports")),
      getDocs(collection(db, "question_overrides")),
      getDocs(collection(db, "analytics_daily")),
      getDocs(collection(db, "analytics_visitors")),
      getDocs(collection(db, "analytics_questions"))
    ]);

    reportsData = [];
    repSnap.forEach(d => reportsData.push({ id: d.id, ...d.data() }));
    reportsData.sort((a, b) => {
      const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    });

    overridesMap = {};
    ovSnap.forEach(d => { overridesMap[d.id] = { id: d.id, ...d.data() }; });

    dailyAnalytics = [];
    dailySnap.forEach(d => dailyAnalytics.push({ id: d.id, ...d.data() }));
    dailyAnalytics.sort((a, b) => a.id.localeCompare(b.id));

    visitorsData = [];
    visSnap.forEach(d => visitorsData.push({ id: d.id, ...d.data() }));

    questionAnalytics = [];
    qaSnap.forEach(d => questionAnalytics.push({ id: d.id, ...d.data() }));

    const pendingCnt = reportsData.filter(r => r.status === "pending").length;
    const badgeRep = document.getElementById("badge-pending-reports");
    const badgeOv = document.getElementById("badge-active-overrides");
    if (badgeRep) badgeRep.textContent = String(pendingCnt);
    if (badgeOv) badgeOv.textContent = String(Object.keys(overridesMap).length);

    renderReports();
    renderAnalytics();
    renderOverrides();
    renderQuestionBrowser();
    if (statusEl) statusEl.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  } catch (err) {
    console.error("Admin load error:", err);
    if (statusEl) statusEl.textContent = "Sync failed";
    showToast(`Firestore read error: ${err?.code || err?.message}`);
  }
}

function switchTab(tab) {
  activeTab = tab;
  ["reports", "analytics", "questions"].forEach(name => {
    const btn = document.getElementById(`tab-btn-${name}`);
    const panel = document.getElementById(`panel-${name}`);
    const act = name === tab;
    if (btn) {
      btn.setAttribute("aria-selected", act ? "true" : "false");
      btn.classList.toggle("text-dojo-600", act);
      btn.classList.toggle("dark:text-indigo-300", act);
      btn.classList.toggle("text-slate-500", !act);
      btn.classList.toggle("dark:text-slate-400", !act);
    }
    if (panel) panel.hidden = !act;
  });
}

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
    btn.classList.toggle("bg-dojo-500", act);
    btn.classList.toggle("text-white", act);
    btn.classList.toggle("border-dojo-500", act);
    btn.classList.toggle("bg-white", !act);
    btn.classList.toggle("dark:bg-[#121621]", !act);
    btn.classList.toggle("text-slate-600", !act);
    btn.classList.toggle("dark:text-slate-300", !act);
    btn.classList.toggle("border-slate-200", !act);
    btn.classList.toggle("dark:border-slate-700", !act);
  });

  const box = document.getElementById("admin-reports-list");
  if (!box) return;
  const list = activeReportFilter === "all"
    ? reportsData
    : reportsData.filter(r => r.status === activeReportFilter);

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
    } else if (q && q.modelAnswer) {
      qDetail = `<div class="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl"><strong>Model Answer:</strong> ${escapeHtml(q.modelAnswer)}</div>`;
    }

    return `
      <div class="p-5 rounded-3xl rd-card space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900">${escapeHtml(r.questionId)}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300">${escapeHtml(r.lecLabel || r.lec)}</span>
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
          <button type="button" onclick="window.AdminApp.ignoreReport('${r.id}')" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">✓ Ignore Report</button>
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(r.questionId)}', '${r.id}')" class="px-3.5 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs font-bold shadow-sm">✏️ Replace Question</button>
          <button type="button" onclick="window.AdminApp.deleteQuestionLive('${escapeHtml(r.questionId)}', '${r.id}')" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm">🗑️ Delete Question</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderAnalytics() {
  const kpiGrid = document.getElementById("analytics-kpi-grid");
  if (!kpiGrid) return;

  const totalVisits = dailyAnalytics.reduce((s, d) => s + (Number(d.visits) || 0), 0);
  const totalQAns = dailyAnalytics.reduce((s, d) => s + (Number(d.questionsAnswered) || 0), 0);
  const totalQCor = dailyAnalytics.reduce((s, d) => s + (Number(d.questionsCorrect) || 0), 0);
  const avgAcc = totalQAns > 0 ? Math.round((totalQCor / totalQAns) * 100) : null;
  const totalMocks = dailyAnalytics.reduce((s, d) => s + (Number(d.mocksCompleted) || 0), 0);
  const mockSum = dailyAnalytics.reduce((s, d) => s + (Number(d.mockPctSum) || 0), 0);
  const avgMock = totalMocks > 0 ? Math.round(mockSum / totalMocks) : null;
  const totalVideos = dailyAnalytics.reduce((s, d) => s + (Number(d.videoPlays) || 0), 0);
  const uniqueDevices = new Set(visitorsData.map(v => v.deviceId)).size;
  const loggedInDevices = new Set(visitorsData.filter(v => v.loggedIn === true).map(v => v.deviceId)).size;
  const loggedInPct = uniqueDevices > 0 ? Math.round((loggedInDevices / uniqueDevices) * 100) : 0;
  const now = new Date();
  const nowMs = now.getTime();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const todayDevices = new Set(visitorsData.filter(v => v.date === todayStr).map(v => v.deviceId)).size;
  const todayLoggedIn = new Set(visitorsData.filter(v => v.date === todayStr && v.loggedIn === true).map(v => v.deviceId)).size;

  const activeNow = presenceData.filter(p => {
    const ms = p.lastSeen?.toMillis ? p.lastSeen.toMillis() : 0;
    return ms > 0 && (nowMs - ms) <= ONLINE_WINDOW_MS;
  });
  const onlineCount = activeNow.length;
  const onlineMobile = activeNow.filter(p => p.deviceType === "mobile").length;
  const onlineDesktop = onlineCount - onlineMobile;
  const onlineSub = onlineCount > 0
    ? `${onlineDesktop} desktop · ${onlineMobile} mobile`
    : "No active sessions right now";

  kpiGrid.innerHTML = `
    <div class="p-4 rounded-2xl rd-card border-emerald-200/80 dark:border-emerald-500/30">
      <div class="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
        <span class="relative flex h-2 w-2"><span class="${onlineCount > 0 ? "animate-ping" : ""} absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 ${onlineCount > 0 ? "bg-emerald-500" : "bg-slate-400"}"></span></span>
        <span>Online Right Now</span>
      </div>
      <div class="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">${onlineCount}</div>
      <div class="text-[11px] text-slate-500">${onlineSub}</div>
    </div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Total Visits</div><div class="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">${totalVisits}</div><div class="text-[11px] text-slate-500">Page sessions</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Unique Students</div><div class="font-display text-2xl font-extrabold text-dojo-600 dark:text-indigo-400 mt-1 tabular-nums">${uniqueDevices}</div><div class="text-[11px] text-slate-500">${todayDevices} active today</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Logged In (Google)</div><div class="font-display text-2xl font-extrabold text-violet-600 dark:text-violet-400 mt-1 tabular-nums flex items-baseline gap-1.5"><span>${loggedInDevices}</span><span class="text-sm font-bold px-1.5 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300">${uniqueDevices > 0 ? loggedInPct + "%" : "—"}</span></div><div class="text-[11px] text-slate-500">${todayLoggedIn} signed in today</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Qs Solved</div><div class="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">${totalQAns}</div><div class="text-[11px] text-slate-500">Across class</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Class Accuracy</div><div class="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">${avgAcc !== null ? avgAcc + "%" : "—"}</div><div class="text-[11px] text-slate-500">All answered Qs</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Mocks Taken</div><div class="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1 tabular-nums">${totalMocks}</div><div class="text-[11px] text-slate-500">${avgMock !== null ? "Avg " + avgMock + "%" : "No mocks yet"}</div></div>
    <div class="p-4 rounded-2xl rd-card"><div class="text-[10px] font-bold uppercase text-slate-400">Video Plays</div><div class="font-display text-2xl font-extrabold text-sky-600 dark:text-sky-400 mt-1 tabular-nums">${totalVideos}</div><div class="text-[11px] text-slate-500">IBS video views</div></div>
  `;

  // Daily SVG Chart (last 14 days)
  const chartBox = document.getElementById("analytics-daily-chart");
  const recent = dailyAnalytics.slice(-14);
  if (!recent.length) {
    chartBox.innerHTML = `<div class="py-10 text-center text-xs text-slate-400">Daily traffic &amp; solve activity will appear here as classmates use the site.</div>`;
  } else {
    const W = 620, H = 190, padL = 36, padR = 16, padT = 18, padB = 28;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxVal = Math.max(5, ...recent.map(d => Math.max(Number(d.questionsAnswered) || 0, Number(d.visits) || 0)));
    const xPos = i => recent.length === 1 ? padL + plotW / 2 : padL + (i / (recent.length - 1)) * plotW;
    const yPos = v => padT + plotH - (v / maxVal) * plotH;
    const qPoly = recent.map((d, i) => `${xPos(i).toFixed(1)},${yPos(Number(d.questionsAnswered) || 0).toFixed(1)}`).join(" ");
    const vPoly = recent.map((d, i) => `${xPos(i).toFixed(1)},${yPos(Number(d.visits) || 0).toFixed(1)}`).join(" ");
    chartBox.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[420px] h-auto">
        ${[0, Math.round(maxVal / 2), maxVal].map(v => `
          <line x1="${padL}" y1="${yPos(v)}" x2="${W - padR}" y2="${yPos(v)}" stroke="currentColor" class="text-slate-200 dark:text-slate-800" stroke-dasharray="4 4"/>
          <text x="${padL - 8}" y="${yPos(v) + 4}" text-anchor="end" font-size="10" fill="#94a3b8" font-weight="700">${v}</text>
        `).join("")}
        ${recent.length > 1 ? `<polyline fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" points="${vPoly}"/>` : ""}
        ${recent.length > 1 ? `<polyline fill="none" stroke="#4F46E5" stroke-width="2.75" stroke-linecap="round" points="${qPoly}"/>` : ""}
        ${recent.map((d, i) => `
          <circle cx="${xPos(i)}" cy="${yPos(Number(d.visits) || 0)}" r="3.5" fill="#10b981"/>
          <circle cx="${xPos(i)}" cy="${yPos(Number(d.questionsAnswered) || 0)}" r="4.5" fill="#4F46E5"/>
          <text x="${xPos(i)}" y="${H - 6}" text-anchor="middle" font-size="9.5" fill="#94a3b8" font-weight="700">${d.id.slice(5)}</text>
        `).join("")}
      </svg>
    `;
  }

  // Lecture Popularity Bars
  const lecTotals = {};
  dailyAnalytics.forEach(d => {
    Object.keys(d).forEach(k => {
      if (k.startsWith("lec_") && typeof d[k] === "number") {
        const key = k.slice(4);
        lecTotals[key] = (lecTotals[key] || 0) + d[k];
      }
    });
  });
  const sortedLecs = Object.entries(lecTotals).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const lecBox = document.getElementById("analytics-lecture-bars");
  if (!sortedLecs.length) {
    lecBox.innerHTML = `<div class="py-6 text-center text-xs text-slate-400">No lecture solve data yet.</div>`;
  } else {
    const maxL = sortedLecs[0][1] || 1;
    lecBox.innerHTML = sortedLecs.map(([k, val]) => `
      <div class="space-y-1">
        <div class="flex justify-between text-xs font-semibold"><span class="text-slate-700 dark:text-slate-200">${escapeHtml(k.replace("_", " ").toUpperCase())}</span><span class="tabular-nums text-slate-500">${val}</span></div>
        <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-dojo-500" style="width:${Math.round((val / maxL) * 100)}%"></div></div>
      </div>
    `).join("");
  }

  // Hardest Questions
  const hardBox = document.getElementById("analytics-hardest-list");
  const hardest = questionAnalytics
    .filter(q => (Number(q.attempts) || 0) >= 2)
    .map(q => ({ ...q, acc: Math.round(((Number(q.correct) || 0) / Math.max(1, Number(q.attempts))) * 100) }))
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 8);
  hardBox.innerHTML = hardest.length ? hardest.map(item => {
    const q = getEffectiveQuestion(item.questionId);
    return `
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div class="min-w-0">
          <div class="font-bold text-slate-900 dark:text-white truncate">${escapeHtml(item.questionId)} · ${escapeHtml(q ? q.prompt : "")}</div>
          <div class="text-[11px] text-slate-500">${item.attempts} attempts · <span class="text-rose-600 dark:text-rose-400 font-bold">${item.acc}% accuracy</span></div>
        </div>
        <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(item.questionId)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold hover:border-dojo-500">Edit</button>
      </div>
    `;
  }).join("") : `<div class="py-6 text-center text-xs text-slate-400">Appears once students answer questions (2+ attempts).</div>`;

  // Most Reported Questions
  const repBox = document.getElementById("analytics-reported-list");
  const topRep = questionAnalytics.filter(q => (Number(q.reports) || 0) > 0).sort((a, b) => (b.reports || 0) - (a.reports || 0)).slice(0, 8);
  repBox.innerHTML = topRep.length ? topRep.map(item => {
    const q = getEffectiveQuestion(item.questionId);
    return `
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div class="min-w-0">
          <div class="font-bold text-slate-900 dark:text-white truncate">${escapeHtml(item.questionId)} · ${escapeHtml(q ? q.prompt : "")}</div>
          <div class="text-[11px] text-rose-600 dark:text-rose-400 font-bold">${item.reports} report${item.reports === 1 ? "" : "s"}</div>
        </div>
        <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(item.questionId)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold hover:border-dojo-500">Edit</button>
      </div>
    `;
  }).join("") : `<div class="py-6 text-center text-xs text-slate-400">No reported questions yet.</div>`;
}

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
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(ov.questionId || ov.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:border-dojo-500">✏️ Edit</button>
          <button type="button" onclick="window.AdminApp.restoreOriginalQuestion('${escapeHtml(ov.questionId || ov.id)}')" class="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold">↺ Restore</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderQuestionBrowser() {
  const box = document.getElementById("admin-q-browser-list");
  if (!box) return;
  const lecFilter = document.getElementById("admin-q-lec-filter")?.value || "all";
  const term = (document.getElementById("admin-q-search")?.value || "").trim().toLowerCase();

  let list = ALL_BANK_QUESTIONS;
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
            ${isDel ? `<span class="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">DELETED</span>` : ""}
            ${isRep ? `<span class="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">REPLACED</span>` : ""}
          </div>
          <div class="font-semibold text-slate-900 dark:text-white">${escapeHtml(q.prompt)}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="window.AdminApp.openEditQuestion('${escapeHtml(orig.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:border-dojo-500">✏️ Replace</button>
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
  if (!q) {
    showToast("Question not found in current bank.");
    return;
  }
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
    for (let i = 0; i < 4; i++) {
      document.getElementById(`edit-opt-${i}`).value = q.options?.[i] || "";
    }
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
    if (type === "org" || type === "ana" || type === "math" || type === "match") {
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
      questionId,
      action: "replace",
      replacement,
      updatedBy: currentUser.email,
      updatedAt: serverTimestamp()
    });
    if (reportId) {
      await updateDoc(doc(db, "reports", reportId), {
        status: "replaced",
        resolvedBy: currentUser.email,
        resolvedAt: serverTimestamp()
      });
    }
    closeEditDialog();
    showToast(`✓ Replaced ${questionId} live for all classmates!`);
    await refreshAll();
  } catch (err) {
    showToast(`Save failed: ${err?.code || err?.message}`);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Save & Publish Live"; }
  }
}

async function deleteQuestionLive(questionId, reportId = null) {
  if (!db || !currentUser) return;
  if (!confirm(`Delete "${questionId}" from the live website for all classmates? (You can restore it anytime from Overrides.)`)) return;
  try {
    await setDoc(doc(db, "question_overrides", questionId), {
      questionId,
      action: "delete",
      updatedBy: currentUser.email,
      updatedAt: serverTimestamp()
    });
    if (reportId) {
      await updateDoc(doc(db, "reports", reportId), {
        status: "deleted",
        resolvedBy: currentUser.email,
        resolvedAt: serverTimestamp()
      });
    }
    showToast(`🗑️ Deleted ${questionId} from live site!`);
    await refreshAll();
  } catch (err) {
    showToast(`Delete failed: ${err?.code || err?.message}`);
  }
}

async function ignoreReport(reportId) {
  if (!db || !currentUser) return;
  try {
    await updateDoc(doc(db, "reports", reportId), {
      status: "ignored",
      resolvedBy: currentUser.email,
      resolvedAt: serverTimestamp()
    });
    showToast("Report marked as ignored.");
    await refreshAll();
  } catch (err) {
    showToast(`Update failed: ${err?.code || err?.message}`);
  }
}

async function restoreOriginalQuestion(questionId) {
  if (!db || !currentUser) return;
  try {
    await deleteDoc(doc(db, "question_overrides", questionId));
    showToast(`↺ Restored original ${questionId} live!`);
    await refreshAll();
  } catch (err) {
    showToast(`Restore failed: ${err?.code || err?.message}`);
  }
}

function exportOverridesJSON() {
  const blob = new Blob([JSON.stringify(overridesMap, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pharmadojo_overrides_${new Date().toISOString().slice(0, 10)}.json`;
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
  switchTab,
  setReportFilter,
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
