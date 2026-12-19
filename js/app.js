// PharmaDojo — BUE Pharmacy Year 1 Study & Exam Hub Application
    // 1. CORE STATE, STORAGE, THEME & UTILITIES
    // =========================================================================
    const STORAGE_KEY = "bue_pharm_y1_ibs1_v4";
    const THEME_KEY = "pharmadojo_theme_v1";
    const AI_KEY_STORAGE = "pharmadojo_gemini_key_v1";
    const CF_PROXY_STORAGE = "pharmadojo_cf_proxy_v1";
    const REVISED_QS_STORAGE = "pharmadojo_revised_qs_v1";
    const DAILY_GOAL = 30;

    let records = {
      lectures: {},
      mockHistory: [],
      totalSolved: 0,
      bestPct: null,
      dailyLog: {},
      streak: 0
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        records = {
          lectures: parsed.lectures || {},
          mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
          totalSolved: Number(parsed.totalSolved) || 0,
          bestPct: parsed.bestPct !== undefined ? parsed.bestPct : null,
          dailyLog: parsed.dailyLog && typeof parsed.dailyLog === "object" ? parsed.dailyLog : {},
          streak: Number(parsed.streak) || 0
        };
      }
    } catch (e) {}

    function todayISO() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    function computeStreak() {
      let streak = 0;
      const d = new Date();
      for (let i = 0; i < 365; i++) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        if ((records.dailyLog[key] || 0) > 0) {
          streak++;
          d.setDate(d.getDate() - 1);
        } else if (i === 0) {
          // Allow streak from yesterday if user hasn't solved yet today
          d.setDate(d.getDate() - 1);
        } else {
          break;
        }
      }
      return streak;
    }

    function recordDailySolved(count) {
      if (!count || count <= 0) return;
      const key = todayISO();
      records.dailyLog[key] = (records.dailyLog[key] || 0) + count;
      records.streak = computeStreak();
    }

    function saveRecords() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      } catch (e) {}
    }

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    // Concise Exam Pearl helper — trims overly verbose textbook paragraphs
    function keepPearl(text) {
      if (!text) return "";
      const clean = String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return clean.length > 175 ? clean.slice(0, 172).trim() + "…" : clean;
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function getLetterGrade(pct) {
      if (pct >= 90) return "A+";
      if (pct >= 85) return "A";
      if (pct >= 80) return "A-";
      if (pct >= 75) return "B+";
      if (pct >= 70) return "B";
      if (pct >= 65) return "C+";
      if (pct >= 60) return "C";
      if (pct >= 50) return "D";
      return "F";
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function showToast(msg) {
      const el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.classList.remove("translate-y-24", "opacity-0");
      clearTimeout(el._t);
      el._t = setTimeout(() => {
        el.classList.add("translate-y-24", "opacity-0");
      }, 2600);
    }

    function openModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove("hidden");
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    }

    function showConfirm(title, msg, onOk) {
      document.getElementById("confirm-title").textContent = title;
      document.getElementById("confirm-msg").textContent = msg;
      const okBtn = document.getElementById("confirm-ok-btn");
      okBtn.onclick = () => {
        closeModal("modal-confirm");
        if (typeof onOk === "function") onOk();
      };
      openModal("modal-confirm");
    }

    // Light / Dark Mode
    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      const icon = document.getElementById("theme-icon");
      const iconM = document.getElementById("theme-icon-mobile");
      const label = document.getElementById("theme-label");
      if (icon) icon.textContent = isDark ? "☀️" : "🌙";
      if (iconM) iconM.textContent = isDark ? "☀️" : "🌙";
      if (label) label.textContent = isDark ? "Light" : "Dark";
    }

    function initTheme() {
      let theme = "light";
      try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === "dark" || saved === "light") {
          theme = saved;
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          theme = "dark";
        }
      } catch (e) {}
      applyTheme(theme);
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.contains("dark");
      const next = isDark ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      showToast(`${next === "dark" ? "Dark" : "Light"} mode enabled`);
    }

    // Global runtime session state
    let currentExam = null;
    let activeView = "home";
    let reviewFilter = "all";
    let paletteFilter = "all";
    let activeConfigLec = null;
    let activeConfigIsRev = false;
    let selectedConfigMode = "exam";
    let selectedMockLen = 20;
    let selectedMockMode = "exam";
    let timerInterval = null;

    // =========================================================================

    // 6. SHELL, SIDEBAR, MOBILE DRAWER & NAVIGATION
    // =========================================================================
    const IBS_VIDEOS = [
      {
        id: "lec8",
        code: "Lecture 8 Video",
        title: "Muscle Physiology & Contraction (Full Lecture)",
        prof: "Dr. Ienass Mohamed Bahaa El-Dein",
        duration: "06:40",
        chapters: 9,
        videoUrl: "ibs-videos/lecture-8.html",
        tags: ["NMJ & 8 Steps", "Sarcomere & Triad", "DHP / RyR", "Cross-Bridge Cycle", "Myasthenia & Botox"],
        desc: "9 animated 60fps chapters with instant studio neural voiceover, live captions, high-yield chapter notes, and WebM recording."
      }
    ];
    let activeIBSVideoId = null;

    const ALL_VIEWS = [
      "home", "empty-folder", "ibs-hub", "ibs-mocks",
      "ibs-revision", "ibs-lectures", "ibs-videos", "exam", "results"
    ];

    function toggleMobileSidebar(open) {
      const sidebar = document.getElementById("sidebar");
      const backdrop = document.getElementById("mobile-backdrop");
      if (!sidebar || !backdrop) return;
      if (open) {
        sidebar.classList.remove("-translate-x-full");
        backdrop.classList.remove("hidden");
      } else {
        sidebar.classList.add("-translate-x-full");
        backdrop.classList.add("hidden");
      }
    }

    function updateSidebarWidgets() {
      const todaySolved = records.dailyLog[todayISO()] || 0;
      const pct = Math.min(100, Math.round((todaySolved / DAILY_GOAL) * 100));
      const dailyTxt = document.getElementById("sidebar-daily-text");
      const dailyBar = document.getElementById("sidebar-daily-bar");
      const streakTxt = document.getElementById("sidebar-streak-text");
      const badgeRev = document.getElementById("nav-badge-rev");
      const badgeIbs = document.getElementById("nav-badge-ibs");
      const badgeVideos = document.getElementById("nav-badge-videos");
      if (dailyTxt) dailyTxt.textContent = `${todaySolved} / ${DAILY_GOAL} Qs`;
      if (dailyBar) dailyBar.style.width = `${pct}%`;
      const st = computeStreak();
      if (streakTxt) streakTxt.textContent = st > 0 ? `${st}-day study streak! Keep going.` : "Start solving to build your streak";
      if (badgeRev) badgeRev.textContent = String(REVISION_QUESTIONS.length);
      if (badgeIbs) badgeIbs.textContent = String(QUESTIONS.length);
      if (badgeVideos) badgeVideos.textContent = String(IBS_VIDEOS.length);
    }

    function highlightNavLink(viewName) {
      document.querySelectorAll(".sidebar-link").forEach(btn => {
        const nav = btn.getAttribute("data-nav");
        const active = nav === viewName;
        btn.classList.toggle("bg-dojo-50", active);
        btn.classList.toggle("text-dojo-700", active);
        btn.classList.toggle("dark:bg-dojo-500/20", active);
        btn.classList.toggle("dark:text-indigo-300", active);
        btn.classList.toggle("text-slate-600", !active);
        btn.classList.toggle("dark:text-slate-300", !active);
        btn.classList.toggle("hover:bg-slate-100", !active);
        btn.classList.toggle("dark:hover:bg-slate-800/70", !active);
      });
    }

    function switchView(name) {
      if (activeView === "ibs-videos" && name !== "ibs-videos") {
        closeIBSVideoPlayer(true);
      }
      activeView = name;
      ALL_VIEWS.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle("hidden", v !== name);
      });
      toggleMobileSidebar(false);

      // Hide desktop sidebar during focus Exam Mode for distraction-free solving
      const sidebar = document.getElementById("sidebar");
      const mobileTop = document.getElementById("mobile-topbar");
      if (sidebar) sidebar.classList.toggle("lg:hidden", name === "exam");
      if (mobileTop) mobileTop.classList.toggle("hidden", name === "exam");

      highlightNavLink(name);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function navigateWithGuard(fn) {
      if (activeView === "exam" && currentExam && !currentExam.submitted) {
        showConfirm(
          "Leave Active Session?",
          "Your current exam progress will not be saved if you leave before submitting.",
          () => {
            stopTimer();
            currentExam = null;
            fn();
          }
        );
      } else {
        fn();
      }
    }

    function goToHomeScreen() {
      stopTimer();
      renderHomeScreen();
      updateSidebarWidgets();
      switchView("home");
    }

    function openIBS1() {
      renderIBSHub();
      updateSidebarWidgets();
      switchView("ibs-hub");
    }

    function openIBSFolder(folder) {
      if (folder === "mocks") {
        renderMockHub();
        switchView("ibs-mocks");
      } else if (folder === "ibs-revision") {
        renderRevisionFolder();
        switchView("ibs-revision");
      } else if (folder === "ibs-lectures") {
        renderDashboard();
        switchView("ibs-lectures");
      } else if (folder === "ibs-videos") {
        closeIBSVideoPlayer(true);
        renderIBSVideosFolder();
        switchView("ibs-videos");
      }
    }

    function openEmptyFolder(title, desc) {
      document.getElementById("empty-folder-title").textContent = title;
      document.getElementById("empty-folder-desc").textContent = desc;
      switchView("empty-folder");
    }

    // =========================================================================
    // 7. IBS VIDEOS FOLDER & EMBEDDED PLAYER
    // =========================================================================
    function renderIBSVideosFolder() {
      const grid = document.getElementById("ibs-videos-grid");
      if (!grid) return;

      const cards = IBS_VIDEOS.map(v => `
        <div class="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-sky-400/40 hover:border-sky-500 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-rose-500 text-white flex items-center justify-center shadow-md shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="ml-0.5"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                </div>
                <div class="min-w-0">
                  <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">${escapeHtml(v.code)}</span>
                  <h3 class="text-base font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">${escapeHtml(v.title)}</h3>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(v.prof)}</p>
                </div>
              </div>
              <span class="text-[11px] font-mono font-extrabold px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 shrink-0">${escapeHtml(v.duration)}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(v.desc)}</p>
            <div class="flex flex-wrap gap-1.5">
              ${v.tags.map(t => `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${v.chapters} Animated Chapters • Studio Neural Voice</span>
            <div class="flex items-center gap-2">
              <a href="${v.videoUrl}" target="_blank" rel="noopener" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors" title="Open video in new tab">↗ Full Tab</a>
              <button onclick="openIBSVideo('${v.id}')" class="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm transition-colors">▶ Watch Video</button>
            </div>
          </div>
        </div>
      `).join("");

      const comingSoonCard = `
        <div class="p-6 rounded-3xl bg-slate-50/70 dark:bg-[#111420] border-2 border-dashed border-slate-300/80 dark:border-slate-800 flex flex-col justify-center items-center text-center gap-2.5 min-h-[220px]">
          <div class="w-11 h-11 rounded-2xl bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">🎬</div>
          <div class="text-sm font-extrabold text-slate-800 dark:text-slate-200">More IBS 1 Lecture Videos</div>
          <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs">Animated narrated walkthroughs for Lectures 1–7 and 9–12 are on the way and will appear right here in IBS Videos.</p>
        </div>
      `;

      grid.innerHTML = cards + comingSoonCard;
    }

    function openIBSVideo(videoId) {
      const vid = IBS_VIDEOS.find(v => v.id === videoId);
      if (!vid) return;
      const iframe = document.getElementById("ibs-video-iframe");
      const lib = document.getElementById("ibs-videos-library");
      const player = document.getElementById("ibs-videos-player");
      const mainContainer = document.getElementById("main-container");
      const fullLink = document.getElementById("btn-open-video-tab");
      if (!iframe || !lib || !player) return;

      activeIBSVideoId = videoId;
      document.getElementById("active-video-code").textContent = `${vid.code} • ${vid.chapters} Chapters`;
      document.getElementById("active-video-title").textContent = vid.title;
      if (fullLink) fullLink.href = vid.videoUrl;

      lib.classList.add("hidden");
      player.classList.remove("hidden");
      if (mainContainer) {
        mainContainer.classList.remove("max-w-[1160px]");
        mainContainer.classList.add("max-w-[1440px]");
      }

      iframe.removeAttribute("srcdoc");
      iframe.src = vid.videoUrl;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function closeIBSVideoPlayer(silent) {
      const iframe = document.getElementById("ibs-video-iframe");
      const lib = document.getElementById("ibs-videos-library");
      const player = document.getElementById("ibs-videos-player");
      const mainContainer = document.getElementById("main-container");
      if (iframe && (iframe.getAttribute("src") && iframe.getAttribute("src") !== "about:blank")) {
        iframe.removeAttribute("srcdoc");
        iframe.src = "about:blank";
      }
      activeIBSVideoId = null;
      if (player) player.classList.add("hidden");
      if (lib) lib.classList.remove("hidden");
      if (mainContainer) {
        mainContainer.classList.remove("max-w-[1440px]");
        mainContainer.classList.add("max-w-[1160px]");
      }
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // =========================================================================
    // 8. GLOBAL SEARCH (CTRL + K)
    // =========================================================================
    let searchItemsCache = [];

    function openSearchModal() {
      openModal("modal-search");
      const inp = document.getElementById("global-search-input");
      if (inp) {
        inp.value = "";
        setTimeout(() => inp.focus(), 40);
      }
      renderSearchResults();
    }

    function renderSearchResults() {
      const box = document.getElementById("global-search-results");
      const q = (document.getElementById("global-search-input")?.value || "").trim().toLowerCase();
      if (!box) return;

      const items = [
        ...REVISION_LECTURES.map(r => ({
          tag: "Revision",
          title: `${r.code}: ${r.title}`,
          sub: r.prof,
          action: () => { closeModal("modal-search"); openLectureConfig(r.id, true); }
        })),
        ...LECTURES.map(l => ({
          tag: l.code,
          title: l.title,
          sub: l.prof,
          action: () => { closeModal("modal-search"); openLectureConfig(l.id, false); }
        })),
        ...[1, 2, 3, 4, 5, 6].map(n => ({
          tag: "Mock",
          title: `Revision Mock Exam ${n}`,
          sub: "66 balanced questions from IBS Revision 1–12 materials",
          action: () => { closeModal("modal-search"); startFixedMock(n); }
        })),
        ...IBS_VIDEOS.map(v => ({
          tag: "IBS Video",
          title: `${v.code}: ${v.title}`,
          sub: `${v.chapters} animated chapters • ${v.prof}`,
          action: () => { closeModal("modal-search"); openIBSFolder("ibs-videos"); openIBSVideo(v.id); }
        })),
        {
          tag: "Mock 7",
          title: "Custom Random Revision Mock",
          sub: "20, 30, or 45 shuffled questions from IBS Revision 1–12",
          action: () => { closeModal("modal-search"); openMockModal(); }
        }
      ];

      const filtered = q
        ? items.filter(it => `${it.tag} ${it.title} ${it.sub}`.toLowerCase().includes(q))
        : items.slice(0, 14);

      searchItemsCache = filtered;

      if (!filtered.length) {
        box.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">No matching lectures, videos, or mocks found.</div>`;
        return;
      }

      box.innerHTML = filtered.map((it, idx) => `
        <button type="button" onclick="searchItemsCache[${idx}].action()" class="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-slate-900 dark:text-white truncate">${escapeHtml(it.title)}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(it.sub)}</div>
          </div>
          <span class="shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300">${escapeHtml(it.tag)}</span>
        </button>
      `).join("");
    }

    // =========================================================================
    // 9. DASHBOARD, IBS HUB, MOCKS & REVISION RENDERERS
    // =========================================================================
    function renderHomeScreen() {
      const kpiGrid = document.getElementById("home-kpi-grid");
      const folderGrid = document.getElementById("home-folder-grid");
      if (!kpiGrid || !folderGrid) return;

      const totalQBank = QUESTIONS.length + REVISION_QUESTIONS.length;
      const doneLecs = LECTURES.filter(l => records.lectures[l.id]).length;
      const doneRevs = REVISION_LECTURES.filter(r => records.lectures[r.id]).length;
      const totalUnits = LECTURES.length + REVISION_LECTURES.length;
      const ibsProg = Math.round(((doneLecs + doneRevs) / Math.max(1, totalUnits)) * 100);
      const streak = computeStreak();

      const allGrades = Object.values(records.lectures).map(x => x.bestPct).filter(v => typeof v === "number");
      const avgPct = allGrades.length ? Math.round(allGrades.reduce((a, b) => a + b, 0) / allGrades.length) : null;

      kpiGrid.innerHTML = `
        <div class="p-4 rounded-2xl bg-white dark:bg-[#141824] border border-slate-200/80 dark:border-slate-800">
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Question Bank</div>
          <div class="text-2xl font-black text-slate-900 dark:text-white mt-1 tabular-nums">${totalQBank}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">Across 22 study decks</div>
        </div>
        <div class="p-4 rounded-2xl bg-white dark:bg-[#141824] border border-slate-200/80 dark:border-slate-800">
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Questions Solved</div>
          <div class="text-2xl font-black text-dojo-600 dark:text-indigo-400 mt-1 tabular-nums">${records.totalSolved}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${records.dailyLog[todayISO()] || 0} solved today</div>
        </div>
        <div class="p-4 rounded-2xl bg-white dark:bg-[#141824] border border-slate-200/80 dark:border-slate-800">
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Average Mastery</div>
          <div class="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">${avgPct !== null ? avgPct + "%" : "—"}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${avgPct !== null ? "Grade " + getLetterGrade(avgPct) : "Take a quiz to start"}</div>
        </div>
        <div class="p-4 rounded-2xl bg-white dark:bg-[#141824] border border-slate-200/80 dark:border-slate-800">
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Study Streak</div>
          <div class="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1 tabular-nums">${streak}d</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${records.mockHistory.length} mocks completed</div>
        </div>
      `;

      folderGrid.innerHTML = `
        <button onclick="openIBS1()" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-dojo-500/35 hover:border-dojo-500 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-12 h-12 rounded-2xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">Active Module</span>
            </div>
            <div>
              <h3 class="text-xl font-black text-slate-900 dark:text-white tracking-tight">IBS 1</h3>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Integrated Body System 1 — Revision Mocks 1–7, IBS Revision 1–12, all 11 lecture units &amp; IBS Videos.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-bold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-dojo-600 dark:text-indigo-400 tabular-nums">${ibsProg}%</span></div>
              <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-dojo-500 to-emerald-500" style="width:${ibsProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-extrabold text-dojo-600 dark:text-indigo-400">
              <span>${totalQBank} Questions • ${IBS_VIDEOS.length} Video • 4 Folders</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </button>

        <button onclick="openEmptyFolder('Organic Chemistry', 'This Organic Chemistry folder is empty for now. Share or upload Organic lectures when ready to build graded quizzes and mocks.')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">Coming Soon</span>
            </div>
            <div>
              <h3 class="text-xl font-black text-slate-900 dark:text-white tracking-tight">Organic</h3>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Organic Chemistry — Reserved module folder for reaction mechanisms and nomenclature quizzes.</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>0 Lectures • Ready</span>
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </button>

        <button onclick="openEmptyFolder('Analytical Chemistry', 'This Analytical Chemistry folder is empty for now. Share or upload Analytical lectures when ready to build graded quizzes and mocks.')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6"/><path d="M10 3v7.4a2 2 0 0 1-.5 1.3L4 19a2 2 0 0 0 1.5 3.3h13A2 2 0 0 0 20 19l-5.5-7.3a2 2 0 0 1-.5-1.3V3"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">Coming Soon</span>
            </div>
            <div>
              <h3 class="text-xl font-black text-slate-900 dark:text-white tracking-tight">Analytical</h3>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Analytical Chemistry — Reserved module folder for titrations, equilibria &amp; spectroscopy prep.</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>0 Lectures • Ready</span>
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </button>
      `;
    }

    function renderIBSHub() {
      const grid = document.getElementById("ibs-folder-grid");
      if (!grid) return;
      const doneLecs = LECTURES.filter(l => records.lectures[l.id]).length;
      const doneRev = REVISION_LECTURES.filter(r => records.lectures[r.id]).length;
      const mockRuns = records.mockHistory.length;
      const bestMock = mockRuns ? `${Math.max(...records.mockHistory.map(m => m.pct))}%` : "—";

      const revPct = Math.round((doneRev / REVISION_LECTURES.length) * 100);
      const lecPct = Math.round((doneLecs / LECTURES.length) * 100);

      grid.innerHTML = `
        <button onclick="openIBSFolder('mocks')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-slate-200/90 dark:border-slate-800 hover:border-emerald-500 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">7 Full Mocks</span>
            </div>
            <div>
              <h2 class="text-xl font-black text-slate-900 dark:text-white">Mocks</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Revision Mocks 1–6 (66 Qs each from IBS Revision 1–12) + custom Revision Mock 7 with progress chart.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-center">
              <div><div class="text-sm font-black text-slate-900 dark:text-white">7</div><div class="text-[10px] font-bold text-slate-400 uppercase">Sets</div></div>
              <div><div class="text-sm font-black text-slate-900 dark:text-white">${mockRuns}</div><div class="text-[10px] font-bold text-slate-400 uppercase">Runs</div></div>
              <div><div class="text-sm font-black text-emerald-600 dark:text-emerald-400">${bestMock}</div><div class="text-[10px] font-bold text-slate-400 uppercase">Best</div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-extrabold text-emerald-600 dark:text-emerald-400"><span>Open Mocks</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('ibs-revision')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-amber-400/40 hover:border-amber-500 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">${REVISION_QUESTIONS.length} Qs • All 12 Lecs</span>
            </div>
            <div>
              <h2 class="text-xl font-black text-slate-900 dark:text-white">IBS Revision 1–12</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Slide-referenced revision banks covering ALL 12 lectures (MCQs, Match, 1–2 Word, Defs, Short &amp; Long).</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-bold"><span class="text-slate-500 dark:text-slate-400">${doneRev}/${REVISION_LECTURES.length} Done</span><span class="text-amber-600 dark:text-amber-400">${revPct}%</span></div>
              <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-amber-500" style="width:${revPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-extrabold text-amber-600 dark:text-amber-400"><span>Open IBS Revision 1–12</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('ibs-lectures')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-slate-200/90 dark:border-slate-800 hover:border-dojo-500 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="w-12 h-12 rounded-2xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-dojo-50 dark:bg-dojo-500/15 text-dojo-600 dark:text-indigo-300">${QUESTIONS.length} Qs • 11 Units</span>
            </div>
            <div>
              <h2 class="text-xl font-black text-slate-900 dark:text-white">IBS 1–12</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Complete individual lecture question banks scaled proportionally to slide depth (43–59 Qs per unit).</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-bold"><span class="text-slate-500 dark:text-slate-400">${doneLecs}/${LECTURES.length} Done</span><span class="text-dojo-600 dark:text-indigo-400">${lecPct}%</span></div>
              <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-dojo-500" style="width:${lecPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-extrabold text-dojo-600 dark:text-indigo-400"><span>Open IBS 1–12 Units</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('ibs-videos')" class="group text-left p-6 rounded-3xl bg-white dark:bg-[#141824] border-2 border-sky-400/40 hover:border-sky-500 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="3"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300">${IBS_VIDEOS.length} Video • AI Voice</span>
            </div>
            <div>
              <h2 class="text-xl font-black text-slate-900 dark:text-white">IBS Videos</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Animated full-lecture video players with Kokoro-82M neural narration, live captions, notes &amp; WebM export.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span class="truncate">▶ Lecture 8: Muscle Physiology</span>
              <span class="text-[10px] font-mono text-sky-600 dark:text-sky-400 shrink-0 ml-2">9 Ch</span>
            </div>
            <div class="flex items-center justify-between text-xs font-extrabold text-sky-600 dark:text-sky-400"><span>Open IBS Videos</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `;
    }

    function buildDeckCardHTML(item, pool, isRev) {
      const qs = pool.filter(q => q.lec === item.id);
      const rec = records.lectures[item.id];
      const counts = {
        mcq: qs.filter(q => q.type === "mcq").length,
        match: qs.filter(q => q.type === "match").length,
        quick: qs.filter(q => q.type === "quick").length,
        def: qs.filter(q => q.type === "def").length,
        short: qs.filter(q => q.type === "short").length,
        long: qs.filter(q => q.type === "long").length
      };
      const badgeCls = isRev
        ? "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
        : "bg-dojo-50 text-dojo-600 dark:bg-dojo-500/20 dark:text-indigo-300";

      return `
        <div class="p-5 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200/90 dark:border-slate-800 hover:border-dojo-500/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${badgeCls}">${escapeHtml(item.code)}</span>
              ${rec
                ? `<span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">Best ${rec.bestPct}% (${getLetterGrade(rec.bestPct)})</span>`
                : `<span class="text-[11px] font-semibold text-slate-400">Not attempted</span>`}
            </div>
            <div>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(item.title)}</h3>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(item.prof)}</p>
            </div>
            <div class="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-1">
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.mcq} MCQ</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.match} Match</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.quick} 1–2W</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.def} Def</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.short} Short</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">${counts.long} Long</span>
            </div>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <span class="text-xs font-bold text-slate-500 dark:text-slate-400">${qs.length} Questions</span>
            <button onclick="openLectureConfig(${typeof item.id === "string" ? `'${item.id}'` : item.id}, ${isRev})" class="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-dojo-600 dark:hover:bg-indigo-100 text-xs font-bold transition-colors">
              ${rec ? "Practice Again →" : "Start Quiz →"}
            </button>
          </div>
        </div>
      `;
    }

    function renderRevisionFolder() {
      const grid = document.getElementById("revision-grid");
      const chip = document.getElementById("rev-total-chip");
      const q = (document.getElementById("rev-search-input")?.value || "").trim().toLowerCase();
      if (!grid) return;
      if (chip) chip.textContent = `${REVISION_QUESTIONS.length} Revision Questions • ${REVISION_LECTURES.length} Units`;

      const list = q
        ? REVISION_LECTURES.filter(r => `${r.code} ${r.title} ${r.prof}`.toLowerCase().includes(q))
        : REVISION_LECTURES;

      grid.innerHTML = list.length
        ? list.map(r => buildDeckCardHTML(r, REVISION_QUESTIONS, true)).join("")
        : `<div class="col-span-full p-8 text-center text-sm text-slate-400 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200 dark:border-slate-800">No revision lectures match "${escapeHtml(q)}".</div>`;
    }

    function renderDashboard() {
      const grid = document.getElementById("lecture-grid");
      const q = (document.getElementById("lec-search-input")?.value || "").trim().toLowerCase();
      if (!grid) return;

      const done = LECTURES.filter(l => records.lectures[l.id]);
      const avg = done.length ? Math.round(done.reduce((s, l) => s + records.lectures[l.id].bestPct, 0) / done.length) : null;
      const best = done.length ? Math.max(...done.map(l => records.lectures[l.id].bestPct)) : null;

      document.getElementById("dash-completed").textContent = `${done.length} / ${LECTURES.length}`;
      document.getElementById("dash-avg").textContent = avg !== null ? `${avg}%` : "—";
      document.getElementById("dash-avg-letter").textContent = avg !== null ? `Grade ${getLetterGrade(avg)}` : "No exams graded";
      document.getElementById("dash-best").textContent = best !== null ? `${best}%` : "—";
      document.getElementById("dash-solved").textContent = String(records.totalSolved);

      const list = q
        ? LECTURES.filter(l => `${l.code} ${l.title} ${l.prof}`.toLowerCase().includes(q))
        : LECTURES;

      grid.innerHTML = list.length
        ? list.map(l => buildDeckCardHTML(l, QUESTIONS, false)).join("")
        : `<div class="col-span-full p-8 text-center text-sm text-slate-400 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200 dark:border-slate-800">No lectures match "${escapeHtml(q)}".</div>`;
    }

    function renderMockProgressChart(compareElId, svgElId, cardElId) {
      const card = document.getElementById(cardElId);
      const cmp = document.getElementById(compareElId);
      const svgBox = document.getElementById(svgElId);
      if (!card || !cmp || !svgBox) return;
      const hist = records.mockHistory || [];
      if (!hist.length) {
        card.classList.add("hidden");
        return;
      }
      card.classList.remove("hidden");

      const latest = hist[hist.length - 1];
      const prev = hist.length >= 2 ? hist[hist.length - 2] : null;
      const best = Math.max(...hist.map(h => h.pct));
      const avg = Math.round(hist.reduce((s, h) => s + h.pct, 0) / hist.length);
      const delta = prev ? latest.pct - prev.pct : 0;

      cmp.innerHTML = `
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-extrabold uppercase text-slate-400">Latest</div>
          <div class="text-xl font-black text-dojo-600 dark:text-indigo-400 tabular-nums">${latest.pct}%</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-extrabold uppercase text-slate-400">vs Previous</div>
          <div class="text-xl font-black ${delta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"} tabular-nums">${prev ? (delta >= 0 ? "+" : "") + delta + "%" : "First run"}</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-extrabold uppercase text-slate-400">Best Mock</div>
          <div class="text-xl font-black text-amber-600 dark:text-amber-400 tabular-nums">${best}%</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-extrabold uppercase text-slate-400">Average</div>
          <div class="text-xl font-black text-slate-900 dark:text-white tabular-nums">${avg}%</div>
        </div>
      `;

      const pts = hist.slice(-12);
      const W = 640, H = 170, padL = 38, padR = 20, padT = 18, padB = 28;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const coords = pts.map((h, i) => {
        const x = pts.length === 1 ? padL + plotW / 2 : padL + (i / (pts.length - 1)) * plotW;
        const y = padT + plotH - (Math.max(0, Math.min(100, h.pct)) / 100) * plotH;
        return { x, y, pct: h.pct, lbl: `#${hist.length - pts.length + i + 1}` };
      });
      const poly = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      svgBox.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[360px] h-auto">
          ${[0, 50, 100].map(v => {
            const y = padT + plotH - (v / 100) * plotH;
            return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" class="text-slate-200 dark:text-slate-800" stroke-dasharray="4 4"/>
                    <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#94a3b8" font-weight="700">${v}%</text>`;
          }).join("")}
          ${coords.length > 1 ? `<polyline fill="none" stroke="#635bff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>` : ""}
          ${coords.map(c => `
            <circle cx="${c.x}" cy="${c.y}" r="5.5" fill="#635bff" stroke="#ffffff" stroke-width="2"/>
            <text x="${c.x}" y="${c.y - 10}" text-anchor="middle" font-size="10.5" fill="#635bff" font-weight="800">${c.pct}%</text>
            <text x="${c.x}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8" font-weight="700">${c.lbl}</text>
          `).join("")}
        </svg>
      `;
    }

    function renderMockHub() {
      const grid = document.getElementById("mock-grid");
      const clearBtn = document.getElementById("btn-clear-mock-history");
      if (!grid) return;
      if (clearBtn) clearBtn.classList.toggle("hidden", !records.mockHistory.length);
      renderMockProgressChart("dash-mock-compare", "dash-mock-svg", "dash-mock-chart-card");

      const fixedCards = [1, 2, 3, 4, 5, 6].map(num => {
        const key = `mock-${num}`;
        const runs = records.mockHistory.filter(h => h.id === key);
        const best = runs.length ? Math.max(...runs.map(r => r.pct)) : null;
        return `
          <div class="p-5 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500 shadow-sm transition-all flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">Revision Mock ${num}</span>
                ${best !== null ? `<span class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">66 Questions</span>`}
              </div>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white">Full IBS 1 Revision Mock Exam ${num}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Balanced 66-question set drawn strictly from IBS Revision 1–12 across all 11 revision units (3 MCQ, 1 Match, 1 1–2W, 1 Written per unit).</p>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${runs.length} attempt${runs.length === 1 ? "" : "s"}</span>
              <button onclick="startFixedMock(${num})" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors">Start Mock ${num} →</button>
            </div>
          </div>
        `;
      }).join("");

      const mock7Card = `
        <div class="md:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-emerald-900 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-200">Mock Exam 7 • Unlimited Shuffles</span>
            <h3 class="text-xl font-black">Custom Random Revision Mock</h3>
            <p class="text-xs sm:text-sm text-slate-200/90">Pick 20, 30, or 45 shuffled questions exclusively from IBS Revision 1–12, in Exam Mode or Dojo Practice Mode.</p>
          </div>
          <button onclick="openMockModal()" class="shrink-0 px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-emerald-50 font-extrabold text-sm shadow-sm transition-colors">Configure Mock 7 →</button>
        </div>
      `;

      grid.innerHTML = fixedCards + mock7Card;
    }

    // =========================================================================
    // 10. CONFIG MODALS & EXAM BUILDERS (WITH A/B/C/D OPTION SHUFFLING)
    // =========================================================================
    function cloneAndShuffleQuestion(q) {
      const copy = JSON.parse(JSON.stringify(q));
      if (copy.type === "mcq" && Array.isArray(copy.options) && copy.options.length > 1) {
        const order = shuffle(copy.options.map((_, i) => i));
        copy.options = order.map(i => q.options[i]);
        copy.answer = order.indexOf(q.answer);
      }
      if (copy.type === "match" && Array.isArray(copy.shuffledOptions)) {
        copy.shuffledOptions = shuffle(copy.shuffledOptions);
      }
      return copy;
    }

    function selectConfigMode(mode) {
      selectedConfigMode = mode;
      document.querySelectorAll(".cfg-mode-btn").forEach(btn => {
        const act = btn.getAttribute("data-mode") === mode;
        btn.classList.toggle("border-dojo-500", act);
        btn.classList.toggle("bg-dojo-50/70", act);
        btn.classList.toggle("dark:bg-dojo-500/15", act);
        btn.classList.toggle("border-slate-200", !act);
        btn.classList.toggle("dark:border-slate-700", !act);
      });
    }

    function selectAllConfigTypes() {
      ["cfg-mcq", "cfg-match", "cfg-quick", "cfg-def", "cfg-short", "cfg-long"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = true;
      });
    }

    function openLectureConfig(lecId, isRev) {
      activeConfigLec = lecId;
      activeConfigIsRev = !!isRev;
      const pool = isRev ? REVISION_QUESTIONS : QUESTIONS;
      const meta = (isRev ? REVISION_LECTURES : LECTURES).find(x => x.id === lecId);
      if (!meta) return;

      const qs = pool.filter(q => q.lec === lecId);
      document.getElementById("cfg-lec-num").textContent = meta.code;
      document.getElementById("cfg-lec-title").textContent = meta.title;
      document.getElementById("cfg-lec-prof").textContent = meta.prof;

      const types = [
        ["mcq", "MCQ"], ["match", "Matching"], ["quick", "1–2 Word"],
        ["def", "Definitions"], ["short", "Short Answer"], ["long", "Long Answer"]
      ];
      types.forEach(([t, lbl]) => {
        const cnt = qs.filter(q => q.type === t).length;
        const lblEl = document.getElementById(`cfg-lbl-${t}`);
        const cb = document.getElementById(`cfg-${t}`);
        if (lblEl) lblEl.textContent = `${lbl} (${cnt})`;
        if (cb) { cb.checked = cnt > 0; cb.disabled = cnt === 0; }
      });

      selectConfigMode(selectedConfigMode || "exam");
      openModal("modal-lecture-config");
    }

    function startConfiguredLecture() {
      const pool = activeConfigIsRev ? REVISION_QUESTIONS : QUESTIONS;
      const meta = (activeConfigIsRev ? REVISION_LECTURES : LECTURES).find(x => x.id === activeConfigLec);
      if (!meta) return;

      const allowed = new Set();
      ["mcq", "match", "quick", "def", "short", "long"].forEach(t => {
        if (document.getElementById(`cfg-${t}`)?.checked) allowed.add(t);
      });
      if (!allowed.size) {
        showToast("Please select at least one question type.");
        return;
      }

      let selected = pool.filter(q => q.lec === activeConfigLec && allowed.has(q.type));
      if (!selected.length) {
        showToast("No questions available for the selected types.");
        return;
      }
      if (document.getElementById("cfg-shuffle")?.checked) {
        selected = shuffle(selected);
      }

      closeModal("modal-lecture-config");
      startExamSession({
        id: meta.id,
        title: `${meta.code}: ${meta.title}`,
        isMock: false,
        isRevision: activeConfigIsRev,
        mode: selectedConfigMode,
        showTimer: !!document.getElementById("cfg-timer")?.checked,
        questions: selected.map(cloneAndShuffleQuestion),
        relaunch: () => startConfiguredLecture()
      });
    }

    function startAllRevisionExam() {
      startExamSession({
        id: "rev-all",
        title: "Full IBS Revision 1–12 Exam",
        isMock: false,
        isRevision: true,
        mode: "exam",
        showTimer: true,
        questions: shuffle(REVISION_QUESTIONS).map(cloneAndShuffleQuestion),
        relaunch: () => startAllRevisionExam()
      });
    }

    // Revision-only Mocks 1–6: 66 balanced Qs strictly from REVISION_QUESTIONS across all 11 units
    function startFixedMock(mockNum) {
      const chosen = [];
      const offset = mockNum - 1;

      REVISION_LECTURES.forEach(rev => {
        const unitQs = REVISION_QUESTIONS.filter(q => q.lec === rev.id);
        const mcqs = unitQs.filter(q => q.type === "mcq");
        const matches = unitQs.filter(q => q.type === "match");
        const quicks = unitQs.filter(q => q.type === "quick");
        const writtens = unitQs.filter(q => q.type === "def" || q.type === "short" || q.type === "long");

        for (let k = 0; k < 3 && mcqs.length; k++) {
          chosen.push(mcqs[(offset * 3 + k) % mcqs.length]);
        }
        if (matches.length) chosen.push(matches[offset % matches.length]);
        if (quicks.length) chosen.push(quicks[offset % quicks.length]);
        if (writtens.length) chosen.push(writtens[offset % writtens.length]);
      });

      startExamSession({
        id: `mock-${mockNum}`,
        title: `Revision Mock Exam ${mockNum} (All 12 Lectures)`,
        isMock: true,
        isRevision: true,
        mode: "exam",
        showTimer: true,
        questions: shuffle(chosen).map(cloneAndShuffleQuestion),
        relaunch: () => startFixedMock(mockNum)
      });
    }

    function selectMockLen(len, btn) {
      selectedMockLen = len;
      document.querySelectorAll(".mock-len-btn").forEach(b => {
        const act = Number(b.getAttribute("data-len")) === len;
        b.classList.toggle("border-dojo-500", act);
        b.classList.toggle("bg-dojo-50", act);
        b.classList.toggle("dark:bg-dojo-500/20", act);
        b.classList.toggle("text-dojo-700", act);
        b.classList.toggle("dark:text-indigo-300", act);
        b.classList.toggle("border-slate-200", !act);
        b.classList.toggle("dark:border-slate-700", !act);
      });
    }

    function selectMockMode(mode) {
      selectedMockMode = mode;
      document.querySelectorAll(".mock-mode-btn").forEach(b => {
        const act = b.getAttribute("data-mode") === mode;
        b.classList.toggle("border-dojo-500", act);
        b.classList.toggle("bg-dojo-50", act);
        b.classList.toggle("dark:bg-dojo-500/20", act);
        b.classList.toggle("border-slate-200", !act);
        b.classList.toggle("dark:border-slate-700", !act);
      });
    }

    function openMockModal() {
      selectMockLen(selectedMockLen || 20);
      selectMockMode(selectedMockMode || "exam");
      openModal("modal-mock");
    }

    function startRandomMock() {
      const count = Math.min(selectedMockLen, REVISION_QUESTIONS.length);
      const picked = shuffle(REVISION_QUESTIONS).slice(0, count).map(cloneAndShuffleQuestion);
      closeModal("modal-mock");
      startExamSession({
        id: "mock-7",
        title: `Custom Revision Mock 7 (${count} Qs)`,
        isMock: true,
        isRevision: true,
        mode: selectedMockMode,
        showTimer: !!document.getElementById("mock-timer")?.checked,
        questions: picked,
        relaunch: () => startRandomMock()
      });
    }

    // =========================================================================
    // 11. EXAM & DOJO PRACTICE RUNNER
    // =========================================================================
    function stopTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function startExamSession(cfg) {
      stopTimer();
      currentExam = {
        id: cfg.id,
        title: cfg.title,
        isMock: !!cfg.isMock,
        isRevision: !!cfg.isRevision,
        mode: cfg.mode || "exam",
        showTimer: cfg.showTimer !== false,
        questions: cfg.questions,
        answers: {},
        flagged: new Set(),
        dojoChecked: {},
        dojoPending: {},
        aiGrades: {},
        overrides: {},
        idx: 0,
        elapsed: 0,
        submitted: false,
        relaunch: cfg.relaunch
      };
      paletteFilter = "all";

      document.getElementById("exam-header-title").textContent = currentExam.title;
      const badge = document.getElementById("exam-mode-badge");
      if (badge) {
        badge.textContent = currentExam.mode === "dojo" ? "⚡ Dojo Practice" : "📝 Exam Mode";
        badge.className = currentExam.mode === "dojo"
          ? "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
          : "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-dojo-50 text-dojo-600 dark:bg-dojo-500/20 dark:text-indigo-300";
      }

      const timerPill = document.getElementById("exam-timer-pill");
      const timerText = document.getElementById("exam-timer-text");
      if (timerPill && timerText) {
        timerPill.classList.toggle("hidden", !currentExam.showTimer);
        timerText.textContent = "00:00";
        if (currentExam.showTimer) {
          timerInterval = setInterval(() => {
            if (!currentExam || currentExam.submitted) return;
            currentExam.elapsed++;
            timerText.textContent = formatTime(currentExam.elapsed);
          }, 1000);
        }
      }

      switchView("exam");
      renderCurrentQuestion();
      renderPalette();
    }

    function isQuestionAnswered(idx) {
      if (!currentExam) return false;
      const q = currentExam.questions[idx];
      const ans = currentExam.answers[idx];
      if (q.type === "mcq") return typeof ans === "number";
      if (q.type === "match") {
        if (!ans || typeof ans !== "object") return false;
        return q.pairs.every((_, pi) => Boolean(ans[pi]));
      }
      return typeof ans === "string" && ans.trim().length > 0;
    }

    function getLecShortLabel(lecId) {
      const r = REVISION_LECTURES.find(x => x.id === lecId);
      if (r) return r.code;
      const l = LECTURES.find(x => x.id === lecId);
      return l ? l.code : `Lecture ${lecId}`;
    }

    const TYPE_META = {
      mcq: { label: "Multiple Choice", cls: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300" },
      match: { label: "Matching", cls: "bg-teal-50 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300" },
      quick: { label: "1–2 Word", cls: "bg-sky-50 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300" },
      def: { label: "Definition", cls: "bg-purple-50 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300" },
      short: { label: "Short Answer", cls: "bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300" },
      long: { label: "Long Answer", cls: "bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300" }
    };

    function renderCurrentQuestion() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      const total = currentExam.questions.length;
      const q = currentExam.questions[idx];
      const ans = currentExam.answers[idx];

      // Progress bar
      const answeredCnt = currentExam.questions.filter((_, i) => isQuestionAnswered(i)).length;
      document.getElementById("exam-progress-fill").style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
      document.getElementById("palette-answered-count").textContent = `${answeredCnt} / ${total}`;

      // Meta chips
      document.getElementById("q-counter").textContent = `Q ${idx + 1} / ${total}`;
      const tm = TYPE_META[q.type] || TYPE_META.mcq;
      const typeChip = document.getElementById("q-type-chip");
      typeChip.textContent = tm.label;
      typeChip.className = `text-[11px] font-bold px-2.5 py-1 rounded-lg ${tm.cls}`;
      document.getElementById("q-pts-badge").textContent = `${q.pts} pt${q.pts === 1 ? "" : "s"}`;
      document.getElementById("q-lec-chip").textContent = getLecShortLabel(q.lec);

      // Revise button only for MCQs
      const revBtn = document.getElementById("q-revise-btn");
      if (revBtn) revBtn.classList.toggle("hidden", q.type !== "mcq");

      // Flag button state
      const isFlagged = currentExam.flagged.has(idx);
      const flagBtn = document.getElementById("q-flag-btn");
      const flagTxt = document.getElementById("q-flag-text");
      if (flagBtn) {
        flagBtn.className = isFlagged
          ? "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-400 bg-amber-50 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold transition-all min-h-[36px]"
          : "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold transition-all min-h-[36px]";
      }
      if (flagTxt) flagTxt.textContent = isFlagged ? "Flagged" : "Flag";

      // Prompt & Optional Visual-Only Diagram
      document.getElementById("q-prompt").textContent = q.prompt;
      const diagArea = document.getElementById("q-diagram-area");
      const diag = getQuestionDiagram(q);
      if (diag) {
        diagArea.classList.remove("hidden");
        diagArea.innerHTML = `
          <div class="mb-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div class="max-w-lg mx-auto">${diag.svg}</div>
            <div class="text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-2">${escapeHtml(diag.caption)}</div>
          </div>
        `;
      } else {
        diagArea.classList.add("hidden");
        diagArea.innerHTML = "";
      }

      // Input Area
      const inputArea = document.getElementById("q-input-area");
      const checkedDojo = currentExam.mode === "dojo" && !!currentExam.dojoChecked[idx];

      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        inputArea.innerHTML = `<div class="space-y-2.5">${q.options.map((opt, oi) => {
          const picked = ans === oi;
          let cls = "border-slate-200 dark:border-slate-700/90 bg-white dark:bg-slate-900/60 hover:border-dojo-500/70";
          let badgeCls = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
          if (checkedDojo) {
            if (oi === q.answer) {
              cls = "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-500/15";
              badgeCls = "bg-emerald-600 text-white";
            } else if (picked && oi !== q.answer) {
              cls = "border-rose-500 bg-rose-50/80 dark:bg-rose-500/15";
              badgeCls = "bg-rose-600 text-white";
            }
          } else if (picked) {
            cls = "border-dojo-500 bg-dojo-50/70 dark:bg-dojo-500/20 ring-1 ring-dojo-500/40";
            badgeCls = "bg-dojo-500 text-white";
          }
          return `
            <button type="button" onclick="selectMCQ(${oi})" class="w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-center gap-3.5 min-h-[54px] ${cls}">
              <span class="w-8 h-8 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${badgeCls}">${letters[oi]}</span>
              <span class="text-sm sm:text-[15px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("")}</div>`;
      } else if (q.type === "match") {
        const map = (ans && typeof ans === "object") ? ans : {};
        inputArea.innerHTML = `<div class="space-y-3">${q.pairs.map((pair, pi) => `
          <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="text-sm font-extrabold text-slate-900 dark:text-white sm:w-[40%]">${pi + 1}. ${escapeHtml(pair.term)}</div>
            <select onchange="updateMatchAnswer(${pi}, this.value)" class="flex-1 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#141824] text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-dojo-500/30 focus:border-dojo-500">
              <option value="">— Select matching definition —</option>
              ${q.shuffledOptions.map(opt => `<option value="${escapeHtml(opt)}" ${map[pi] === opt ? "selected" : ""}>${escapeHtml(opt)}</option>`).join("")}
            </select>
          </div>
        `).join("")}</div>`;
      } else if (q.type === "quick") {
        inputArea.innerHTML = `
          <div class="space-y-2">
            <input id="quick-answer-input" type="text" value="${escapeHtml(ans || "")}" oninput="updateTextAnswer(this.value)" placeholder="Type your 1–2 word answer and press Enter…" autocomplete="off" class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-dojo-500 focus:bg-white dark:focus:bg-[#141824] transition-all" />
            <div class="text-[11px] text-slate-400">Case-insensitive • Accepted synonyms &amp; Gemini typo tolerance supported • Press <span class="kbd">Enter</span> to advance</div>
          </div>
        `;
        setTimeout(() => document.getElementById("quick-answer-input")?.focus(), 20);
      } else {
        const val = typeof ans === "string" ? ans : "";
        const words = val.trim() ? val.trim().split(/\s+/).length : 0;
        const rows = q.type === "long" ? 6 : q.type === "short" ? 4 : 3;
        const tip = q.type === "def"
          ? `<div class="mb-2 text-xs font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-500/15 px-3 py-2 rounded-xl border border-purple-200/70 dark:border-purple-500/25">Tip: Write 1–2 concise sentences covering every point requested in the prompt.</div>`
          : "";
        inputArea.innerHTML = `
          ${tip}
          <textarea id="written-answer-input" rows="${rows}" oninput="updateTextAnswer(this.value)" placeholder="Write your answer clearly…" class="w-full p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-sm sm:text-[15px] font-medium text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:border-dojo-500 focus:bg-white dark:focus:bg-[#141824] transition-all">${escapeHtml(val)}</textarea>
          <div class="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
            <span>Press <span class="kbd">Enter</span> for next • <span class="kbd">Shift</span> + <span class="kbd">Enter</span> for new line</span>
            <span id="written-word-count" class="font-semibold tabular-nums">${words} word${words === 1 ? "" : "s"}</span>
          </div>
        `;
      }

      // Slide Source Footer
      document.getElementById("q-source-bar").innerHTML = `<span>📄</span><span>Source: ${escapeHtml(getQuestionSlideLabel(q))}</span>`;

      // Nav & Dojo buttons
      document.getElementById("btn-prev").disabled = idx === 0;
      const isLast = idx === total - 1;
      document.getElementById("btn-next").classList.toggle("hidden", isLast);
      document.getElementById("btn-submit-inline").classList.toggle("hidden", !isLast);

      const dojoCheckBtn = document.getElementById("btn-dojo-check");
      if (dojoCheckBtn) {
        const showCheck = currentExam.mode === "dojo" && !checkedDojo && !currentExam.dojoPending[idx];
        dojoCheckBtn.classList.toggle("hidden", !showCheck);
      }

      renderDojoFeedback();
      renderPalette();
    }

    function selectMCQ(optIdx) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.answers[idx] = optIdx;
      if (currentExam.mode === "dojo") {
        currentExam.dojoChecked[idx] = true;
      }
      renderCurrentQuestion();
    }

    function updateMatchAnswer(pairIdx, val) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      if (!currentExam.answers[idx] || typeof currentExam.answers[idx] !== "object") {
        currentExam.answers[idx] = {};
      }
      currentExam.answers[idx][pairIdx] = val;
      if (currentExam.mode === "dojo") {
        delete currentExam.dojoChecked[idx];
      }
      renderPalette();
      const answeredCnt = currentExam.questions.filter((_, i) => isQuestionAnswered(i)).length;
      document.getElementById("palette-answered-count").textContent = `${answeredCnt} / ${currentExam.questions.length}`;
    }

    function updateTextAnswer(val) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.answers[idx] = val;
      if (currentExam.mode === "dojo") {
        delete currentExam.dojoChecked[idx];
        delete currentExam.aiGrades[idx];
      }
      const wc = document.getElementById("written-word-count");
      if (wc) {
        const words = val.trim() ? val.trim().split(/\s+/).length : 0;
        wc.textContent = `${words} word${words === 1 ? "" : "s"}`;
      }
      renderPalette();
      const answeredCnt = currentExam.questions.filter((_, i) => isQuestionAnswered(i)).length;
      document.getElementById("palette-answered-count").textContent = `${answeredCnt} / ${currentExam.questions.length}`;
    }

    function toggleFlag() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      if (currentExam.flagged.has(idx)) currentExam.flagged.delete(idx);
      else currentExam.flagged.add(idx);
      renderCurrentQuestion();
    }

    function navQuestion(delta) {
      if (!currentExam) return;
      const next = currentExam.idx + delta;
      if (next < 0 || next >= currentExam.questions.length) return;
      currentExam.idx = next;
      renderCurrentQuestion();
    }

    function jumpToQuestion(idx) {
      if (!currentExam) return;
      currentExam.idx = Math.max(0, Math.min(currentExam.questions.length - 1, idx));
      renderCurrentQuestion();
    }

    function setPaletteFilter(f) {
      paletteFilter = f;
      ["all", "unanswered", "flagged"].forEach(k => {
        const btn = document.getElementById(`pfilt-${k}`);
        if (!btn) return;
        const act = k === f;
        btn.classList.toggle("bg-white", act);
        btn.classList.toggle("dark:bg-slate-800", act);
        btn.classList.toggle("text-slate-900", act);
        btn.classList.toggle("dark:text-white", act);
        btn.classList.toggle("shadow-sm", act);
        btn.classList.toggle("text-slate-500", !act);
        btn.classList.toggle("dark:text-slate-400", !act);
      });
      renderPalette();
    }

    function renderPalette() {
      const grid = document.getElementById("palette-grid");
      if (!grid || !currentExam) return;
      const items = [];
      currentExam.questions.forEach((_, i) => {
        const done = isQuestionAnswered(i);
        const flagged = currentExam.flagged.has(i);
        if (paletteFilter === "unanswered" && done) return;
        if (paletteFilter === "flagged" && !flagged) return;

        const isCur = i === currentExam.idx;
        let cls = done
          ? "bg-dojo-500 text-white border-dojo-500"
          : "bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";
        if (isCur) cls += " ring-2 ring-slate-900 dark:ring-white ring-offset-1 dark:ring-offset-[#141824]";
        items.push(`
          <button type="button" onclick="jumpToQuestion(${i})" class="relative h-9 rounded-xl border text-xs font-extrabold transition-all tabular-nums ${cls} ${flagged ? "pal-flagged-dot" : ""}">${i + 1}</button>
        `);
      });

      grid.innerHTML = items.length
        ? items.join("")
        : `<div class="col-span-full py-4 text-center text-[11px] text-slate-400">No questions match this filter.</div>`;
    }

    async function checkCurrentDojoAnswer() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      const q = currentExam.questions[idx];
      if (!isQuestionAnswered(idx)) {
        showToast("Enter or select an answer first.");
        return;
      }

      // Objective MCQs, Matching, and exact-match Quick answers grade instantaneously
      if (q.type === "mcq" || q.type === "match") {
        currentExam.dojoChecked[idx] = true;
        renderCurrentQuestion();
        return;
      }

      if (q.type === "quick") {
        const ev = evaluateSingleQuestion(q, currentExam.answers[idx]);
        if (ev.earned >= q.pts) {
          currentExam.dojoChecked[idx] = true;
          renderCurrentQuestion();
          return;
        }
      }

      // Written or unmatched 1-2 Word: show Gemini loading state instead of prematurely stamping green
      currentExam.dojoPending[idx] = true;
      currentExam.dojoChecked[idx] = true;
      renderCurrentQuestion();

      try {
        await gradeIndicesWithGemini([idx]);
      } catch (e) {}
      if (currentExam) {
        currentExam.dojoPending[idx] = false;
        renderCurrentQuestion();
      }
    }

    function setDojoManualScore(score) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.overrides[idx] = score;
      renderDojoFeedback();
    }

    function renderDojoFeedback() {
      const box = document.getElementById("dojo-check-area");
      if (!box || !currentExam) return;
      const idx = currentExam.idx;
      if (currentExam.mode !== "dojo" || !currentExam.dojoChecked[idx]) {
        box.classList.add("hidden");
        box.innerHTML = "";
        return;
      }

      box.classList.remove("hidden");
      const q = currentExam.questions[idx];

      if (currentExam.dojoPending[idx]) {
        box.innerHTML = `
          <div class="p-4 rounded-2xl bg-dojo-50 dark:bg-dojo-500/15 border border-dojo-200 dark:border-indigo-500/30 flex items-center gap-3 text-xs font-bold text-dojo-700 dark:text-indigo-200">
            <span class="animate-spin">✨</span>
            <span>Gemini AI is checking your answer against the lecture rubric…</span>
          </div>
        `;
        return;
      }

      const ev = getEffectiveScore(idx);
      const isWritten = q.type === "def" || q.type === "short" || q.type === "long";
      const aiObj = currentExam.aiGrades[idx];
      const hasOverride = currentExam.overrides[idx] !== undefined;

      // If written & Gemini didn't grade (offline/no key) and user hasn't manually overridden, show honest Local Keyword Estimate
      if (isWritten && !aiObj && !hasOverride) {
        box.innerHTML = `
          <div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/35 space-y-2.5 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-extrabold text-amber-900 dark:text-amber-200">⚠ Local Keyword Estimate (${ev.earned}/${q.pts}) — Compare with Model Answer</span>
              <button type="button" onclick="checkCurrentDojoAnswer()" class="px-2.5 py-1 rounded-lg bg-dojo-500 text-white font-bold text-[11px]">↻ Retry Gemini</button>
            </div>
            <div class="text-slate-800 dark:text-slate-100"><strong>Model Answer:</strong> ${escapeHtml(q.modelAnswer)}</div>
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Self-Grade:</span>
              <button type="button" onclick="setDojoManualScore(0)" class="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold">0</button>
              <button type="button" onclick="setDojoManualScore(${Number((q.pts / 2).toFixed(1))})" class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 font-bold">Partial (${Number((q.pts / 2).toFixed(1))})</button>
              <button type="button" onclick="setDojoManualScore(${q.pts})" class="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">Full (${q.pts})</button>
            </div>
          </div>
        `;
        return;
      }

      const ok = ev.earned >= q.pts;
      const partial = ev.earned > 0 && ev.earned < q.pts;
      const cls = ok
        ? "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/35 text-emerald-900 dark:text-emerald-200"
        : partial
          ? "bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/35 text-amber-900 dark:text-amber-200"
          : "bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/35 text-rose-900 dark:text-rose-200";
      const header = ok ? `✓ Correct (${ev.earned}/${q.pts})` : partial ? `◐ Partial Credit (${ev.earned}/${q.pts})` : `✕ Incorrect (${ev.earned}/${q.pts})`;

      let detail = "";
      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        detail = `<div><strong>Correct:</strong> ${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>`;
        if (q.explanation) detail += `<div class="opacity-90"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>`;
      } else if (q.type === "match") {
        detail = `<div><strong>Key:</strong> ${escapeHtml(q.explanation)}</div>`;
      } else {
        detail = `<div><strong>Model Answer:</strong> ${escapeHtml(q.modelAnswer)}</div>`;
        if (aiObj && aiObj.feedback) {
          detail += `<div class="font-semibold">✨ <strong>Gemini Feedback:</strong> ${escapeHtml(aiObj.feedback)}</div>`;
        }
      }

      box.innerHTML = `<div class="p-4 rounded-2xl border space-y-1.5 text-xs sm:text-[13px] ${cls}"><div class="font-extrabold">${header}</div>${detail}</div>`;
    }

    function confirmExitExam() {
      navigateWithGuard(() => openIBS1());
    }

    function requestSubmitExam() {
      if (!currentExam) return;
      const unanswered = currentExam.questions.filter((_, i) => !isQuestionAnswered(i)).length;
      if (unanswered > 0) {
        showConfirm(
          "Submit Exam?",
          `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Submit and grade now?`,
          () => submitExam()
        );
      } else {
        submitExam();
      }
    }

    // =========================================================================
    // 12. STRICT LOCAL EVALUATOR & GEMINI AI WRITTEN GRADER
    // =========================================================================
    function normalizeShortToken(s) {
      return String(s || "")
        .toLowerCase()
        .replace(/²⁺|2\+/g, "2+")
        .replace(/⁺/g, "+")
        .replace(/⁻/g, "-")
        .replace(/[^a-z0-9+\-β α]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function hasTokenMatch(haystack, key) {
      const k = String(key || "").toLowerCase().trim();
      if (!k) return false;
      // Avoid matching bare single characters or standalone numbers inside unrelated words
      if (/^[a-z0-9+\-]+$/.test(k) && k.length <= 3) {
        const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(^|[^a-z0-9])${esc}($|[^a-z0-9])`, "i").test(haystack);
      }
      return haystack.includes(k);
    }

    function evaluateSingleQuestion(q, ans) {
      if (q.type === "mcq") {
        const ok = typeof ans === "number" && ans === q.answer;
        return { earned: ok ? q.pts : 0, max: q.pts };
      }

      if (q.type === "match") {
        if (!ans || typeof ans !== "object") return { earned: 0, max: q.pts };
        let correctPairs = 0;
        q.pairs.forEach((p, pi) => {
          if (ans[pi] === p.match) correctPairs++;
        });
        const earned = Number(((correctPairs / q.pairs.length) * q.pts).toFixed(2));
        return { earned: correctPairs === q.pairs.length ? q.pts : earned, max: q.pts };
      }

      if (q.type === "quick") {
        const clean = normalizeShortToken(ans);
        if (!clean) return { earned: 0, max: q.pts };
        const accepted = (q.accepted || []).map(normalizeShortToken);
        const editDist1 = (a, b) => {
          if (Math.abs(a.length - b.length) > 1) return false;
          let i = 0, j = 0, diffs = 0;
          while (i < a.length && j < b.length) {
            if (a[i] === b[j]) { i++; j++; }
            else {
              diffs++;
              if (diffs > 1) return false;
              if (a.length > b.length) i++;
              else if (b.length > a.length) j++;
              else { i++; j++; }
            }
          }
          return diffs + (a.length - i) + (b.length - j) <= 1;
        };
        const exact = accepted.some(a =>
          a === clean ||
          (a.length >= 4 && clean.includes(a)) ||
          (a.length >= 5 && clean.length >= 5 && editDist1(a, clean))
        );
        return { earned: exact ? q.pts : 0, max: q.pts };
      }

      // Written (def / short / long): strict concept-based local rubric estimate
      let raw = String(ans || "").trim().toLowerCase();
      if (!raw || raw.length < 3) return { earned: 0, max: q.pts };

      // Expand common BUE pharmacy/physiology abbreviations for fair local matching
      const abbrExpansions = [
        [/\bach\b/g, " ach acetylcholine "],
        [/\bache\b/g, " ache acetylcholinesterase "],
        [/\bsr\b/g, " sr sarcoplasmic reticulum "],
        [/\bcsf\b/g, " csf cerebrospinal fluid "],
        [/\bbbb\b/g, " bbb blood-brain barrier "],
        [/\bepp\b/g, " epp end plate potential "],
        [/\brmp\b/g, " rmp resting membrane potential "],
        [/\bnmj\b/g, " nmj neuromuscular junction "],
        [/\bumn\b/g, " umn upper motor neuron "],
        [/\blmn\b/g, " lmn lower motor neuron "],
        [/\bdhp\b/g, " dhp dihydropyridine "],
        [/\bryrs?\b/g, " ryr ryanodine receptor "],
        [/\bhtn\b/g, " htn hypertension "],
        [/\bvc\b/g, " vc vasoconstriction "]
      ];
      abbrExpansions.forEach(([re, rep]) => { raw = raw.replace(re, rep); });

      // Detect classic factual swaps so reversed concepts are strictly penalized
      let swapPenalty = 0;
      if (/active\s*[:=]?\s*93|93%?\s*active|passive\s*[:=]?\s*7|7%?\s*passive/.test(raw)) {
        swapPenalty += 0.5;
      }
      if (/sympathetic[^.;]{0,30}cranio[-\s]?sacral|parasympathetic[^.;]{0,30}thoraco[-\s]?lumbar/.test(raw)) {
        swapPenalty += 0.5;
      }
      if (/icf[^.;]{0,20}(1\/3|one[-\s]?third)|ecf[^.;]{0,20}(2\/3|two[-\s]?thirds)/.test(raw)) {
        swapPenalty += 0.5;
      }

      const rubric = q.rubric || [];
      if (!rubric.length) return { earned: 0, max: q.pts };

      let hitScore = 0;
      rubric.forEach(item => {
        const keys = (item.keys || []).map(k => String(k).toLowerCase());
        const conceptKeys = keys.filter(k => !/^\d+%?$/.test(k));
        const matchedAll = keys.filter(k => hasTokenMatch(raw, k));
        const matchedConcepts = conceptKeys.filter(k => hasTokenMatch(raw, k));

        // Require at least 2 distinct concept hits when rubric item has 4+ concept keys, else 1 concept key (never bare number alone)
        const needed = conceptKeys.length >= 4 ? 2 : 1;
        if (matchedConcepts.length >= needed) {
          hitScore += 1;
        } else if (matchedConcepts.length === 1 && matchedAll.length >= 2) {
          hitScore += 0.5;
        }
      });

      const ratio = Math.max(0, (hitScore / rubric.length) - swapPenalty);
      const rawPts = Math.round(ratio * q.pts * 2) / 2;
      return { earned: Math.min(q.pts, Math.max(0, rawPts)), max: q.pts };
    }

    function getEffectiveScore(idx) {
      if (!currentExam) return { earned: 0, max: 1 };
      const q = currentExam.questions[idx];
      if (currentExam.overrides[idx] !== undefined) {
        return { earned: currentExam.overrides[idx], max: q.pts, source: "manual" };
      }
      if (currentExam.aiGrades[idx]) {
        return { earned: currentExam.aiGrades[idx].score, max: q.pts, source: "ai" };
      }
      const ev = evaluateSingleQuestion(q, currentExam.answers[idx]);
      return { earned: ev.earned, max: q.pts, source: "local" };
    }

    function getGeminiKey() {
      try { return (localStorage.getItem(AI_KEY_STORAGE) || "").trim(); } catch (e) { return ""; }
    }

    function getCFProxyUrl() {
      const host = (window.location && window.location.hostname) || "";
      if (/\.pages\.dev$/i.test(host) && !getGeminiKey()) {
        return "/api/gemini";
      }
      return "";
    }

    function hasGeminiBackend() {
      return Boolean(getCFProxyUrl() || getGeminiKey());
    }

    function saveGeminiApiKey() {
      const inp = document.getElementById("gemini-key-input");
      if (!inp) return;
      const val = inp.value.trim();
      try {
        if (val) localStorage.setItem(AI_KEY_STORAGE, val);
        else localStorage.removeItem(AI_KEY_STORAGE);
      } catch (e) {}
      showToast(val ? "Gemini API key saved privately!" : "Cleared custom key.");
    }

    async function callGeminiJSON(systemText, userText, schema) {
      const proxyUrl = getCFProxyUrl();
      const key = getGeminiKey();
      if (!proxyUrl && !key) {
        throw new Error("NO_GEMINI_KEY");
      }
      const payload = {
        systemInstruction: { parts: [{ text: systemText }] },
        contents: [{ parts: [{ text: userText }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: schema
        }
      };

      const url = proxyUrl
        ? proxyUrl
        : `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(key)}`;

      const delays = [1000, 2000, 4000];
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          const resp = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (resp.ok) {
            const data = await resp.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (txt) return JSON.parse(txt);
            throw new Error("Empty Gemini response");
          }
          if ((resp.status === 429 || resp.status >= 500) && attempt < delays.length) {
            await new Promise(r => setTimeout(r, delays[attempt]));
            continue;
          }
          throw new Error(`HTTP ${resp.status}`);
        } catch (err) {
          if (attempt < delays.length) {
            await new Promise(r => setTimeout(r, delays[attempt]));
            continue;
          }
          throw err;
        }
      }
    }

    async function gradeIndicesWithGemini(indices) {
      if (!currentExam || !indices.length) return 0;
      const items = indices.map(idx => {
        const q = currentExam.questions[idx];
        return {
          index: idx,
          type: q.type,
          maxPoints: q.pts,
          prompt: q.prompt,
          modelAnswer: q.modelAnswer,
          studentAnswer: String(currentExam.answers[idx] || "").trim()
        };
      }).filter(it => it.studentAnswer.length > 0);

      if (!items.length) return 0;

      const sys = "You are a strict, fair Pharmacy Year 1 professor grading IBS 1 written and 1-2 word recall answers. Accept valid medical synonyms, abbreviations (ACh, SR, CSF, BBB, AChE, EPP, UMN, LMN), paraphrasing, and minor typos. STRICTLY penalize reversed/swapped facts (e.g., swapping active 93% vs passive 7%), contradictions, or omitted required mechanisms. Award score in 0.5-point increments from 0 up to maxPoints. Give concise 1-sentence feedback explaining what was right or missing.";

      const schema = {
        type: "OBJECT",
        properties: {
          grades: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                index: { type: "INTEGER" },
                score: { type: "NUMBER" },
                feedback: { type: "STRING" }
              },
              required: ["index", "score", "feedback"]
            }
          }
        },
        required: ["grades"]
      };

      let gradedCount = 0;
      for (let i = 0; i < items.length; i += 8) {
        const chunk = items.slice(i, i + 8);
        const res = await callGeminiJSON(sys, `Grade these answers:\n${JSON.stringify(chunk)}`, schema);
        const arr = Array.isArray(res?.grades) ? res.grades : [];
        arr.forEach(g => {
          const q = currentExam?.questions?.[g.index];
          if (!q) return;
          const clamped = Math.max(0, Math.min(q.pts, Math.round(Number(g.score) * 2) / 2));
          currentExam.aiGrades[g.index] = {
            score: clamped,
            feedback: String(g.feedback || "").trim()
          };
          gradedCount++;
        });
      }
      return gradedCount;
    }

    async function gradeExamWrittenWithAI(userTriggered) {
      if (!currentExam) return;
      const targets = [];
      currentExam.questions.forEach((q, idx) => {
        if (!isQuestionAnswered(idx)) return;
        if (q.type === "def" || q.type === "short" || q.type === "long") {
          targets.push(idx);
        } else if (q.type === "quick") {
          const ev = evaluateSingleQuestion(q, currentExam.answers[idx]);
          if (ev.earned < q.pts) targets.push(idx);
        }
      });

      const banner = document.getElementById("ai-grading-banner");
      const title = document.getElementById("ai-banner-title");
      const sub = document.getElementById("ai-banner-sub");
      const btn = document.getElementById("btn-ai-grade-all");

      if (!targets.length) {
        if (banner) banner.classList.add("hidden");
        return;
      }

      if (!hasGeminiBackend()) {
        if (banner) banner.classList.remove("hidden");
        if (title) title.textContent = "✓ Graded with Strict Medical Rubric";
        if (sub) sub.textContent = "Written answers are scored locally with medical synonym & swap checks. Fine-tune any score with Self-Grade Override below (or add an optional Gemini key in Share → Advanced for AI grading).";
        if (btn) { btn.disabled = false; btn.textContent = "⚙ Add Optional AI Key"; btn.onclick = () => openPublishModal(); }
        return;
      }

      if (banner) banner.classList.remove("hidden");
      if (btn) { btn.onclick = () => gradeExamWrittenWithAI(true); }
      if (btn) { btn.disabled = true; btn.textContent = "Grading with Gemini…"; }
      if (title) title.textContent = `✨ Gemini AI is grading ${targets.length} answer${targets.length === 1 ? "" : "s"}…`;
      if (sub) sub.textContent = "Checking medical accuracy, synonyms, and factual swaps…";

      try {
        const n = await gradeIndicesWithGemini(targets);
        if (title) title.textContent = `✓ Gemini AI graded ${n} written/recall answer${n === 1 ? "" : "s"}`;
        if (sub) sub.textContent = "Scores and breakdown updated live. You can still adjust any question using Self-Grade Override.";
        if (btn) { btn.disabled = false; btn.textContent = "↻ Re-grade with Gemini"; }
        recalculateAndPersistExamResults();
        renderResults();
      } catch (err) {
        if (title) title.textContent = "Gemini AI Grader Unavailable Right Now";
        if (sub) sub.textContent = "Using local rubric estimates. You can adjust any written question with Self-Grade Override below.";
        if (btn) { btn.disabled = false; btn.textContent = "↻ Retry Gemini Grader"; }
        if (userTriggered) showToast("Could not reach Gemini AI grader.");
      }
    }

    async function gradeSingleQuestionWithAI(idx) {
      if (!currentExam) return;
      showToast("Asking Gemini AI to grade this answer…");
      try {
        await gradeIndicesWithGemini([idx]);
        recalculateAndPersistExamResults();
        renderResults();
        showToast("✓ Graded by Gemini AI!");
      } catch (e) {
        showToast("Gemini AI unavailable — use Self-Grade Override.");
      }
    }

    // =========================================================================
    // 13. SUBMIT, PERSIST, AND INCORRECT-FIRST RESULTS REPORT
    // =========================================================================
    function computeExamSummary() {
      let earned = 0, max = 0;
      const byType = {};
      currentExam.questions.forEach((q, i) => {
        const sc = getEffectiveScore(i);
        earned += sc.earned;
        max += sc.max;
        if (!byType[q.type]) byType[q.type] = { earned: 0, max: 0, count: 0 };
        byType[q.type].earned += sc.earned;
        byType[q.type].max += sc.max;
        byType[q.type].count++;
      });
      const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
      return { earned: Number(earned.toFixed(1)), max, pct, byType };
    }

    function recalculateAndPersistExamResults() {
      if (!currentExam) return;
      const sum = computeExamSummary();
      if (currentExam.isMock) {
        const entry = records.mockHistory[currentExam.mockRecordIndex];
        if (entry) {
          entry.pct = sum.pct;
          entry.earned = sum.earned;
          entry.max = sum.max;
        }
      } else if (currentExam.id !== "rev-all") {
        const prev = records.lectures[currentExam.id];
        if (prev) {
          prev.lastPct = sum.pct;
          prev.bestPct = Math.max(prev.bestPct || 0, sum.pct);
        }
      }
      if (records.bestPct === null || sum.pct > records.bestPct) {
        records.bestPct = sum.pct;
      }
      saveRecords();
      updateSidebarWidgets();
    }

    function submitExam() {
      if (!currentExam) return;
      stopTimer();
      currentExam.submitted = true;
      reviewFilter = "all";

      const sum = computeExamSummary();
      const answeredCount = currentExam.questions.filter((_, i) => isQuestionAnswered(i)).length;
      records.totalSolved += Math.max(answeredCount, 0);
      recordDailySolved(answeredCount);

      if (currentExam.isMock) {
        records.mockHistory.push({
          id: currentExam.id,
          title: currentExam.title,
          pct: sum.pct,
          earned: sum.earned,
          max: sum.max,
          date: new Date().toISOString()
        });
        currentExam.mockRecordIndex = records.mockHistory.length - 1;
      } else if (currentExam.id !== "rev-all") {
        const prev = records.lectures[currentExam.id] || { attempts: 0, bestPct: 0 };
        records.lectures[currentExam.id] = {
          attempts: prev.attempts + 1,
          lastPct: sum.pct,
          bestPct: Math.max(prev.bestPct, sum.pct)
        };
      }
      if (records.bestPct === null || sum.pct > records.bestPct) {
        records.bestPct = sum.pct;
      }

      saveRecords();
      updateSidebarWidgets();
      switchView("results");
      renderResults();

      // Automatically evaluate written & unmatched 1-2 Word answers with Gemini
      gradeExamWrittenWithAI(false);
    }

    function overrideReviewScore(qIdx, newPts) {
      if (!currentExam) return;
      currentExam.overrides[qIdx] = newPts;
      recalculateAndPersistExamResults();
      renderResults();
      showToast(`Updated Q${qIdx + 1} score to ${newPts} pts`);
    }

    function retakeCurrentExam() {
      if (currentExam && typeof currentExam.relaunch === "function") {
        currentExam.relaunch();
      } else {
        openIBS1();
      }
    }

    function filterToMissedQuick() {
      const btn = document.getElementById("tab-missed-filter");
      setReviewFilter("missed", btn);
      document.getElementById("review-filters")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function setReviewFilter(filter, btnEl) {
      reviewFilter = filter;
      document.querySelectorAll(".filter-tab").forEach(b => {
        const act = b.getAttribute("data-filter") === filter;
        b.classList.toggle("bg-dojo-500", act);
        b.classList.toggle("text-white", act);
        b.classList.toggle("border-dojo-500", act);
        b.classList.toggle("bg-white", !act);
        b.classList.toggle("dark:bg-[#141824]", !act);
        b.classList.toggle("text-slate-600", !act);
        b.classList.toggle("dark:text-slate-300", !act);
        b.classList.toggle("border-slate-200", !act);
        b.classList.toggle("dark:border-slate-700", !act);
      });
      renderReviewList();
    }

    function renderResults() {
      if (!currentExam) return;
      const sum = computeExamSummary();
      const letter = getLetterGrade(sum.pct);

      // Ring SVG
      const circle = document.getElementById("res-ring-circle");
      const circ = 2 * Math.PI * 62;
      if (circle) {
        circle.style.strokeDashoffset = String(circ * (1 - sum.pct / 100));
        circle.style.stroke = sum.pct >= 80 ? "#10b981" : sum.pct >= 60 ? "#635bff" : "#f43f5e";
      }
      document.getElementById("res-pct").textContent = `${sum.pct}%`;
      document.getElementById("res-letter").textContent = letter;
      document.getElementById("res-title").textContent = currentExam.title;

      const flaggedCnt = currentExam.flagged.size;
      const missedCnt = currentExam.questions.filter((q, i) => getEffectiveScore(i).earned < q.pts).length;
      document.getElementById("res-meta").innerHTML = `
        <span><strong>Score:</strong> ${sum.earned} / ${sum.max} pts</span>
        <span><strong>Questions:</strong> ${currentExam.questions.length}</span>
        <span><strong>Time:</strong> ${formatTime(currentExam.elapsed)}</span>
        <span><strong>Missed / Partial:</strong> ${missedCnt}</span>
      `;

      // Type Breakdown
      const bd = document.getElementById("res-breakdown");
      const order = ["mcq", "match", "quick", "def", "short", "long"];
      bd.innerHTML = order.filter(t => sum.byType[t]).map(t => {
        const d = sum.byType[t];
        const p = d.max > 0 ? Math.round((d.earned / d.max) * 100) : 0;
        return `
          <div class="p-3.5 rounded-2xl bg-white dark:bg-[#141824] border border-slate-200/80 dark:border-slate-800">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${TYPE_META[t].label}</div>
            <div class="text-lg font-black text-slate-900 dark:text-white mt-0.5 tabular-nums">${p}%</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">${Number(d.earned.toFixed(1))} / ${d.max} pts</div>
          </div>
        `;
      }).join("");

      // Update live counts on filter tabs
      const missedTab = document.getElementById("tab-missed-filter");
      const flagTab = document.getElementById("tab-flagged-filter");
      if (missedTab) missedTab.textContent = `Incorrect / Partial (${missedCnt})`;
      if (flagTab) flagTab.textContent = `⚑ Flagged / Marked (${flaggedCnt})`;

      // Show post-mock progress chart if mock
      if (currentExam.isMock) {
        renderMockProgressChart("res-mock-compare", "res-mock-svg", "res-mock-chart-card");
      } else {
        document.getElementById("res-mock-chart-card")?.classList.add("hidden");
      }

      setReviewFilter(reviewFilter);
    }

    function renderReviewList() {
      const box = document.getElementById("review-list");
      if (!box || !currentExam) return;

      // Build sortable entries so INCORRECT appear first, then PARTIAL, then CORRECT
      const entries = currentExam.questions.map((q, idx) => {
        const sc = getEffectiveScore(idx);
        const rank = sc.earned === 0 ? 0 : sc.earned < q.pts ? 1 : 2;
        return { q, idx, sc, rank, flagged: currentExam.flagged.has(idx) };
      });

      entries.sort((a, b) => (a.rank - b.rank) || (a.idx - b.idx));

      const filtered = entries.filter(e => {
        if (reviewFilter === "missed") return e.sc.earned < e.q.pts;
        if (reviewFilter === "flagged") return e.flagged;
        if (reviewFilter !== "all") return e.q.type === reviewFilter;
        return true;
      });

      if (!filtered.length) {
        box.innerHTML = `<div class="p-8 text-center text-sm text-slate-400 rounded-3xl bg-white dark:bg-[#141824] border border-slate-200 dark:border-slate-800">No questions match this filter.</div>`;
        return;
      }

      box.innerHTML = filtered.map(({ q, idx, sc, flagged }) => {
        const isCorrect = sc.earned >= q.pts;
        const isPartial = sc.earned > 0 && sc.earned < q.pts;
        const borderCls = isCorrect
          ? "border-emerald-200 dark:border-emerald-500/30"
          : isPartial
            ? "border-amber-300 dark:border-amber-500/40"
            : "border-rose-300 dark:border-rose-500/40";
        const statusBadge = isCorrect
          ? `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">✓ Correct (${sc.earned}/${q.pts})</span>`
          : isPartial
            ? `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">◐ Partial (${sc.earned}/${q.pts})</span>`
            : `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300">✕ Incorrect (${sc.earned}/${q.pts})</span>`;

        const ans = currentExam.answers[idx];
        const letters = ["A", "B", "C", "D"];
        let bodyHtml = "";

        if (q.type === "mcq") {
          bodyHtml = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              ${q.options.map((o, oi) => {
                const isAns = oi === q.answer;
                const isUser = ans === oi;
                let cls = "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300";
                if (isAns) cls = "border-emerald-400 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-bold";
                else if (isUser) cls = "border-rose-400 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200 font-bold";
                return `<div class="p-2.5 rounded-xl border ${cls}">${letters[oi]}. ${escapeHtml(o)} ${isAns ? "✓" : isUser ? "(Your pick)" : ""}</div>`;
              }).join("")}
            </div>
            ${q.explanation ? `<div class="text-xs text-slate-600 dark:text-slate-300"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>` : ""}
          `;
        } else if (q.type === "match") {
          const map = (ans && typeof ans === "object") ? ans : {};
          bodyHtml = `<div class="space-y-1.5 text-xs">${q.pairs.map((p, pi) => {
            const ok = map[pi] === p.match;
            return `
              <div class="p-2.5 rounded-xl border ${ok ? "border-emerald-200 bg-emerald-50/60 dark:bg-emerald-500/10" : "border-rose-200 bg-rose-50/60 dark:bg-rose-500/10"}">
                <div class="font-bold text-slate-900 dark:text-white">${pi + 1}. ${escapeHtml(p.term)}</div>
                <div class="text-slate-600 dark:text-slate-300 mt-0.5">Your match: ${escapeHtml(map[pi] || "(Blank)")}</div>
                ${!ok ? `<div class="text-emerald-700 dark:text-emerald-300 font-semibold mt-0.5">Correct: ${escapeHtml(p.match)}</div>` : ""}
              </div>
            `;
          }).join("")}</div>`;
        } else {
          const aiObj = currentExam.aiGrades[idx];
          const steps = [];
          for (let s = 0; s <= q.pts; s += (q.pts <= 1 ? 1 : 0.5)) steps.push(Number(s.toFixed(1)));
          bodyHtml = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div class="text-[10px] font-extrabold uppercase text-slate-400 mb-1">Your Answer</div>
                <div class="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">${escapeHtml(ans || "(No answer given)")}</div>
              </div>
              <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                <div class="text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300 mb-1">Model Answer</div>
                <div class="text-slate-800 dark:text-slate-100">${escapeHtml(q.modelAnswer)}</div>
              </div>
            </div>
            ${aiObj && aiObj.feedback ? `<div class="p-3 rounded-xl bg-dojo-50 dark:bg-dojo-500/15 border border-dojo-200 dark:border-indigo-500/30 text-xs text-dojo-800 dark:text-indigo-200">✨ <strong>Gemini Feedback:</strong> ${escapeHtml(aiObj.feedback)}</div>` : ""}
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1 no-print">
              <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span class="font-bold text-slate-400">Self-Grade Override:</span>
                ${steps.map(v => `<button type="button" onclick="overrideReviewScore(${idx}, ${v})" class="px-2 py-1 rounded-lg border font-bold ${sc.earned === v ? "bg-dojo-500 text-white border-dojo-500" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${v}</button>`).join("")}
              </div>
              <button type="button" onclick="gradeSingleQuestionWithAI(${idx})" class="px-3 py-1.5 rounded-xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-700 dark:text-indigo-300 font-bold text-[11px] hover:bg-dojo-100">✨ Grade with Gemini</button>
            </div>
          `;
        }

        const diag = getQuestionDiagram(q);
        return `
          <div class="review-card p-5 rounded-3xl bg-white dark:bg-[#141824] border-2 ${borderCls} shadow-sm space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 tabular-nums">Q ${idx + 1}</span>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${TYPE_META[q.type].cls}">${TYPE_META[q.type].label}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(getLecShortLabel(q.lec))}</span>
                ${flagged ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">⚑ Flagged</span>` : ""}
              </div>
              <div class="flex items-center gap-2">
                ${q.type === "mcq" ? `<button type="button" onclick="reviseSingleQuestionById('${q.id}')" class="no-print text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-dojo-500">🤖 Revise Q</button>` : ""}
                ${statusBadge}
              </div>
            </div>
            <div class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(q.prompt)}</div>
            ${diag ? `<div class="max-w-md mx-auto p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${diag.svg}</div>` : ""}
            ${bodyHtml}
            <div class="text-[11px] font-semibold text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">📄 Source: ${escapeHtml(getQuestionSlideLabel(q))}</div>
          </div>
        `;
      }).join("");
    }

    // =========================================================================
    // 14. AI QUESTION REVISER AGENT (AUTO-REVISES FLAGGED MCQS)
    // =========================================================================
    const AUTO_REVISE_KEY = "pharmadojo_auto_revise_v1";
    let revisedQuestionsMap = {};
    const originalMcqSnapshots = {};
    let qaAgentRunning = false;
    let qaAgentStopRequested = false;

    function loadSavedQuestionRevisions() {
      [QUESTIONS, REVISION_QUESTIONS].forEach(bank => {
        bank.forEach(q => {
          if (q.type === "mcq" && !originalMcqSnapshots[q.id]) {
            originalMcqSnapshots[q.id] = {
              prompt: q.prompt,
              options: q.options.slice(),
              answer: q.answer,
              explanation: q.explanation
            };
          }
        });
      });
      try {
        const raw = localStorage.getItem(REVISED_QS_STORAGE);
        if (raw) revisedQuestionsMap = JSON.parse(raw) || {};
      } catch (e) { revisedQuestionsMap = {}; }
      applyRevisionsToBanks();
    }

    function applyRevisionsToBanks() {
      [QUESTIONS, REVISION_QUESTIONS].forEach(bank => {
        bank.forEach(q => {
          const rev = revisedQuestionsMap[q.id];
          if (rev && q.type === "mcq") {
            q.prompt = rev.prompt;
            q.options = rev.options.slice();
            q.answer = rev.answer;
            q.explanation = rev.explanation;
            q._revised = true;
          }
        });
      });
    }

    function auditMCQQuality(q) {
      if (!q || q.type !== "mcq" || !Array.isArray(q.options)) return [];
      const issues = [];
      const lens = q.options.map(o => String(o || "").length);
      const ansLen = lens[q.answer] || 0;
      const otherLens = lens.filter((_, i) => i !== q.answer);
      const avgOther = otherLens.reduce((a, b) => a + b, 0) / Math.max(1, otherLens.length);

      if (ansLen > 40 && ansLen > avgOther * 1.95) issues.push("Length giveaway (correct option much longer)");
      const onlyCount = q.options.filter(o => /^\s*only\b/i.test(String(o))).length;
      if (onlyCount >= 2) issues.push("Weak 'Only…' distractors");
      if (q.options.some(o => /\b(none of the above|all of the above|both equal)\b/i.test(String(o)))) {
        issues.push("Throwaway option wording");
      }
      return issues;
    }

    function getAllFlaggedMCQs() {
      const flagged = [];
      [...REVISION_QUESTIONS, ...QUESTIONS].forEach(q => {
        if (q.type !== "mcq") return;
        const issues = auditMCQQuality(q);
        if (issues.length) flagged.push({ q, issues });
      });
      return flagged;
    }

    function updateQAAgentBadge(text) {
      const b = document.getElementById("qa-agent-flag-badge");
      if (!b) return;
      if (text) { b.textContent = text; return; }
      const cnt = getAllFlaggedMCQs().length;
      b.textContent = cnt > 0 ? `${cnt} Flagged` : "Clean ✓";
    }

    function toggleAutoRevise(checked) {
      try { localStorage.setItem(AUTO_REVISE_KEY, checked ? "1" : "0"); } catch (e) {}
    }

    function openQAAgentModal() {
      const cb = document.getElementById("qa-auto-revise-toggle");
      if (cb) {
        let autoOn = true;
        try { autoOn = localStorage.getItem(AUTO_REVISE_KEY) !== "0"; } catch (e) {}
        cb.checked = autoOn;
      }
      renderQAAgentList();
      openModal("modal-qa-agent");
    }

    function renderQAAgentList() {
      const statsEl = document.getElementById("qa-agent-stats");
      const listEl = document.getElementById("qa-agent-list");
      const scope = document.getElementById("qa-agent-scope")?.value || "all-flagged";
      if (!statsEl || !listEl) return;

      const allMcqs = [...REVISION_QUESTIONS, ...QUESTIONS].filter(q => q.type === "mcq");
      const flaggedAll = getAllFlaggedMCQs();
      const revisedCount = Object.keys(revisedQuestionsMap).length;

      statsEl.innerHTML = `
        <div class="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-base font-black text-slate-900 dark:text-white">${allMcqs.length}</div>
          <div class="text-[10px] font-bold text-slate-400 uppercase">Total MCQs</div>
        </div>
        <div class="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
          <div class="text-base font-black text-amber-700 dark:text-amber-300">${flaggedAll.length}</div>
          <div class="text-[10px] font-bold text-amber-700/80 dark:text-amber-300/80 uppercase">Flagged</div>
        </div>
        <div class="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
          <div class="text-base font-black text-emerald-700 dark:text-emerald-300">${revisedCount}</div>
          <div class="text-[10px] font-bold text-emerald-700/80 dark:text-emerald-300/80 uppercase">Revised</div>
        </div>
      `;

      let showList = flaggedAll;
      if (scope === "rev-all") showList = REVISION_QUESTIONS.filter(q => q.type === "mcq").map(q => ({ q, issues: auditMCQQuality(q) }));
      else if (scope === "ibs-all") showList = QUESTIONS.filter(q => q.type === "mcq").map(q => ({ q, issues: auditMCQQuality(q) }));

      if (!showList.length) {
        listEl.innerHTML = `<div class="p-6 text-center text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ All MCQs passed quality audit — zero weak distractors detected!</div>`;
        return;
      }

      listEl.innerHTML = showList.slice(0, 60).map(({ q, issues }) => `
        <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div class="min-w-0 space-y-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${escapeHtml(q.id)}</span>
              ${issues.map(iss => `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">${escapeHtml(iss)}</span>`).join("")}
              ${q._revised ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Revised ✓</span>` : ""}
            </div>
            <div class="text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(q.prompt)}</div>
          </div>
          <button type="button" onclick="reviseSingleQuestionById('${q.id}')" class="shrink-0 px-3 py-1.5 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-[11px] font-bold">Revise</button>
        </div>
      `).join("");
    }

    async function reviseMCQBatchWithGemini(qList) {
      if (!qList.length) return 0;
      const sys = "You are a Pharmacy exam editor. Rewrite each weak MCQ so all 4 options are medically plausible, balanced in length/format, contain zero 'Only…' or throwaway distractors, and preserve the exact same tested medical fact and correct answer concept. Keep explanation under 16 words.";
      const schema = {
        type: "OBJECT",
        properties: {
          rewrites: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                id: { type: "STRING" },
                prompt: { type: "STRING" },
                options: { type: "ARRAY", items: { type: "STRING" } },
                answer: { type: "INTEGER" },
                explanation: { type: "STRING" }
              },
              required: ["id", "prompt", "options", "answer", "explanation"]
            }
          }
        },
        required: ["rewrites"]
      };

      const payloadItems = qList.map(q => ({
        id: q.id,
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answer,
        correctOption: q.options[q.answer],
        explanation: q.explanation || ""
      }));

      const res = await callGeminiJSON(
        sys,
        `Rewrite these MCQs to high-yield pharmacy exam quality:\n${JSON.stringify(payloadItems)}`,
        schema
      );
      const rewrites = Array.isArray(res?.rewrites) ? res.rewrites : [];
      let applied = 0;

      rewrites.forEach(rw => {
        if (!rw || !rw.id || !Array.isArray(rw.options) || rw.options.length !== 4) return;
        const ansIdx = Number(rw.answer);
        if (!Number.isInteger(ansIdx) || ansIdx < 0 || ansIdx > 3) return;
        const cleanOpts = rw.options.map(o => String(o || "").trim());
        if (cleanOpts.some(o => !o)) return;

        revisedQuestionsMap[rw.id] = {
          prompt: String(rw.prompt || "").trim(),
          options: cleanOpts,
          answer: ansIdx,
          explanation: String(rw.explanation || "").trim()
        };
        applied++;

        // Safely sync unanswered active exam question if currently loaded
        if (currentExam && !currentExam.submitted) {
          currentExam.questions.forEach((eq, eIdx) => {
            if (eq.id === rw.id && !isQuestionAnswered(eIdx)) {
              const shuffled = cloneAndShuffleQuestion({ ...eq, ...revisedQuestionsMap[rw.id] });
              currentExam.questions[eIdx] = shuffled;
            }
          });
        }
      });

      if (applied > 0) {
        try { localStorage.setItem(REVISED_QS_STORAGE, JSON.stringify(revisedQuestionsMap)); } catch (e) {}
        applyRevisionsToBanks();
      }
      return applied;
    }

    function stopQAAgent() {
      qaAgentStopRequested = true;
      const st = document.getElementById("qa-agent-status-text");
      if (st) st.textContent = "Stopping after current batch…";
    }

    async function runQAAgentBatch(isAuto = false) {
      if (qaAgentRunning) return;
      const scope = isAuto ? "all-flagged" : (document.getElementById("qa-agent-scope")?.value || "all-flagged");
      let targets = [];
      if (scope === "all-flagged") {
        targets = getAllFlaggedMCQs().map(x => x.q);
      } else if (scope === "rev-all") {
        targets = REVISION_QUESTIONS.filter(q => q.type === "mcq" && !q._revised);
      } else if (scope === "ibs-all") {
        targets = QUESTIONS.filter(q => q.type === "mcq" && !q._revised);
      }

      if (!targets.length) {
        updateQAAgentBadge();
        if (!isAuto) showToast("All MCQs in this scope are already clean!");
        return;
      }

      qaAgentRunning = true;
      qaAgentStopRequested = false;

      const runBtn = document.getElementById("btn-qa-run-batch");
      const stopBtn = document.getElementById("btn-qa-stop");
      const progWrap = document.getElementById("qa-agent-progress-wrap");
      const progBar = document.getElementById("qa-agent-progress-bar");
      const statusTxt = document.getElementById("qa-agent-status-text");

      if (runBtn) runBtn.disabled = true;
      if (stopBtn) stopBtn.classList.remove("hidden");
      if (progWrap) progWrap.classList.remove("hidden");

      const total = targets.length;
      let done = 0;
      let totalFixed = 0;

      try {
        for (let i = 0; i < total; i += 6) {
          if (qaAgentStopRequested) break;
          const batch = targets.slice(i, i + 6);
          const label = `Fixing ${Math.min(i + batch.length, total)}/${total}…`;
          updateQAAgentBadge(label);
          if (statusTxt) statusTxt.textContent = `Revising batch ${Math.floor(i / 6) + 1} (${done}/${total} done)…`;
          if (progBar) progBar.style.width = `${Math.round((done / total) * 100)}%`;

          const fixed = await reviseMCQBatchWithGemini(batch);
          totalFixed += fixed;
          done += batch.length;
          if (progBar) progBar.style.width = `${Math.round((done / total) * 100)}%`;
          renderQAAgentList();
        }
        if (statusTxt) {
          statusTxt.textContent = qaAgentStopRequested
            ? `Stopped (${totalFixed} revised)`
            : `Completed (${totalFixed} revised ✓)`;
        }
        if (!isAuto && totalFixed > 0) {
          showToast(`🤖 Question Reviser updated ${totalFixed} MCQ${totalFixed === 1 ? "" : "s"}!`);
        }
      } catch (err) {
        if (statusTxt) statusTxt.textContent = "Gemini unavailable right now — try again later.";
        if (!isAuto) showToast("Could not reach Gemini Reviser right now.");
      } finally {
        qaAgentRunning = false;
        qaAgentStopRequested = false;
        if (runBtn) runBtn.disabled = false;
        if (stopBtn) stopBtn.classList.add("hidden");
        updateQAAgentBadge();
        renderQAAgentList();
        if (activeView === "exam" && currentExam && !currentExam.submitted) {
          renderCurrentQuestion();
        }
      }
    }

    async function reviseSingleQuestionById(qId) {
      const q = [...REVISION_QUESTIONS, ...QUESTIONS].find(x => x.id === qId);
      if (!q || q.type !== "mcq") return;
      showToast(`🤖 Revising ${qId} with Gemini…`);
      try {
        const n = await reviseMCQBatchWithGemini([q]);
        if (n > 0) {
          updateQAAgentBadge();
          renderQAAgentList();
          if (currentExam) {
            currentExam.questions.forEach((eq, idx) => {
              if (eq.id === qId && (!currentExam.submitted || activeView === "results")) {
                const updated = revisedQuestionsMap[qId];
                if (updated && !isQuestionAnswered(idx)) {
                  currentExam.questions[idx] = cloneAndShuffleQuestion({ ...eq, ...updated });
                } else if (updated && currentExam.submitted) {
                  currentExam.questions[idx] = { ...eq, ...updated };
                }
              }
            });
            if (activeView === "exam") renderCurrentQuestion();
            if (activeView === "results") renderResults();
          }
          showToast(`✓ Revised ${qId} and saved locally!`);
        } else {
          showToast("No rewrite returned for this question.");
        }
      } catch (err) {
        showToast("Gemini Reviser unavailable right now.");
      }
    }

    async function reviseCurrentQuestionWithAgent() {
      if (!currentExam) return;
      const q = currentExam.questions[currentExam.idx];
      if (!q || q.type !== "mcq") return;
      const btn = document.getElementById("q-revise-btn");
      const txt = document.getElementById("q-revise-text");
      if (btn) btn.disabled = true;
      if (txt) txt.textContent = "Revising…";
      try {
        await reviseSingleQuestionById(q.id);
      } finally {
        if (btn) btn.disabled = false;
        if (txt) txt.textContent = "Revise Q";
      }
    }

    function resetQuestionRevisions() {
      showConfirm("Reset Question Revisions?", "Restore all AI-revised MCQs back to their original versions?", () => {
        revisedQuestionsMap = {};
        try { localStorage.removeItem(REVISED_QS_STORAGE); } catch (e) {}
        [QUESTIONS, REVISION_QUESTIONS].forEach(bank => {
          bank.forEach(q => {
            const orig = originalMcqSnapshots[q.id];
            if (orig) {
              q.prompt = orig.prompt;
              q.options = orig.options.slice();
              q.answer = orig.answer;
              q.explanation = orig.explanation;
              delete q._revised;
            }
          });
        });
        updateQAAgentBadge();
        renderQAAgentList();
        showToast("Restored original MCQs.");
      });
    }

    // =========================================================================
    // 15. SHARE MODAL & PROGRESS BACKUP
    // =========================================================================
    function getPublicShareUrl() {
      try {
        const href = window.location && window.location.href ? window.location.href : "";
        if (/^https?:\/\//i.test(href) && !/localhost|127\.0\.0\.1|usercontent|webcontainer/i.test(href)) {
          return href.split("#")[0];
        }
      } catch (e) {}
      return "";
    }

    function openPublishModal() {
      const linkInp = document.getElementById("share-link-input");
      const url = getPublicShareUrl();
      if (linkInp) {
        linkInp.value = url || "Live link appears automatically once published";
      }
      const keyInp = document.getElementById("gemini-key-input");
      if (keyInp) keyInp.value = getGeminiKey();
      openModal("modal-publish");
    }

    function copyTextFallback(txt, okMsg) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(txt).then(
          () => showToast(okMsg),
          () => legacyCopy(txt, okMsg)
        );
        return;
      }
      legacyCopy(txt, okMsg);
    }

    function legacyCopy(txt, okMsg) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(okMsg);
      } catch (e) {
        showToast("Could not copy automatically.");
      }
      document.body.removeChild(ta);
    }

    function copyShareLink() {
      const url = getPublicShareUrl();
      if (!url) {
        copyClassmateMsg();
        return;
      }
      copyTextFallback(url, "Website link copied!");
    }

    function copyClassmateMsg() {
      const url = getPublicShareUrl();
      const base = "Hey everyone! Here's our Pharmacy Year 1 IBS 1 Study Hub (PharmaDojo) — includes IBS Revision 1–12, all 12 lectures (11 study units), Revision Mocks 1–7, and the animated Lecture 8 Video. All scores stay private in your own browser!";
      const txt = url ? `${base}\n${url}` : base;
      copyTextFallback(txt, "Classmate invite copied!");
    }

    function exportProgressJSON() {
      try {
        const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `pharmadojo_progress_${todayISO()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Progress backup downloaded!");
      } catch (e) {
        showToast("Backup export failed.");
      }
    }

    function importProgressJSON(event) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (!parsed || typeof parsed !== "object") throw new Error("Invalid file");
          records = {
            lectures: parsed.lectures || {},
            mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
            totalSolved: Number(parsed.totalSolved) || 0,
            bestPct: parsed.bestPct !== undefined ? parsed.bestPct : null,
            dailyLog: parsed.dailyLog || {},
            streak: Number(parsed.streak) || 0
          };
          saveRecords();
          renderHomeScreen();
          renderIBSHub();
          renderDashboard();
          renderRevisionFolder();
          renderMockHub();
          updateSidebarWidgets();
          showToast("Progress imported successfully!");
        } catch (err) {
          showToast("Invalid backup JSON file.");
        }
      };
      reader.readAsText(file);
      event.target.value = "";
    }

    function confirmClearMockHistory() {
      showConfirm("Clear Mock History?", "Delete all saved Mock Exam scores and chart history?", () => {
        records.mockHistory = [];
        saveRecords();
        renderMockHub();
        renderHomeScreen();
        showToast("Mock history cleared.");
      });
    }

    function confirmResetProgress() {
      showConfirm("Reset All Grades?", "Clear all saved lecture grades, streaks, and mock scores in this browser?", () => {
        records = { lectures: {}, mockHistory: [], totalSolved: 0, bestPct: null, dailyLog: {}, streak: 0 };
        saveRecords();
        renderHomeScreen();
        renderIBSHub();
        renderDashboard();
        renderRevisionFolder();
        renderMockHub();
        updateSidebarWidgets();
        showToast("All grades reset.");
      });
    }

    // =========================================================================
    // 16. KEYBOARD SHORTCUTS, TOUCH SWIPE & BOOTSTRAP
    // =========================================================================
    function handleGlobalKeydown(e) {
      // Ctrl+K / Cmd+K global search
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
        return;
      }

      // Escape closes any open modal
      if (e.key === "Escape") {
        ["modal-search", "modal-lecture-config", "modal-mock", "modal-publish", "modal-qa-agent", "modal-confirm"].forEach(closeModal);
        return;
      }

      if (activeView !== "exam" || !currentExam || currentExam.submitted) return;

      const tag = (e.target && e.target.tagName) || "";
      const inEditable = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      // Enter advances / submits (Shift+Enter adds newline in textarea)
      if (e.key === "Enter" && !e.shiftKey) {
        if (tag === "SELECT") return;
        e.preventDefault();
        if (currentExam.idx < currentExam.questions.length - 1) navQuestion(1);
        else requestSubmitExam();
        return;
      }

      // Pause navigation/MCQ shortcuts while typing inside an input/textarea/select
      if (inEditable) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navQuestion(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navQuestion(1);
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFlag();
      } else {
        const q = currentExam.questions[currentExam.idx];
        if (q && q.type === "mcq") {
          const map = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
          const k = e.key.toLowerCase();
          if (map[k] !== undefined && map[k] < q.options.length) {
            e.preventDefault();
            selectMCQ(map[k]);
          }
        }
      }
    }

    function attachTouchSwipe() {
      const card = document.getElementById("question-card");
      if (!card) return;
      let startX = 0, startY = 0;
      card.addEventListener("touchstart", e => {
        if (!e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      card.addEventListener("touchend", e => {
        if (!e.changedTouches.length || activeView !== "exam" || !currentExam) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          navQuestion(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    window.onload = function () {
      try {
        initTheme();
        convertTFToMatching(QUESTIONS);
        convertTFToMatching(REVISION_QUESTIONS);
        loadSavedQuestionRevisions();

        renderHomeScreen();
        renderIBSHub();
        renderDashboard();
        renderRevisionFolder();
        renderMockHub();
        renderIBSVideosFolder();
        updateSidebarWidgets();
        updateQAAgentBadge();
        attachTouchSwipe();

        document.addEventListener("keydown", handleGlobalKeydown);
        switchView("home");

        // Auto-run Question Reviser Agent in background if enabled and flagged MCQs exist
        let autoOn = true;
        try { autoOn = localStorage.getItem(AUTO_REVISE_KEY) !== "0"; } catch (e) {}
        if (autoOn && hasGeminiBackend() && getAllFlaggedMCQs().length > 0) {
          setTimeout(() => runQAAgentBatch(true), 1200);
        }
      } catch (err) {
        console.error("PharmaDojo boot error:", err);
      }
    };
