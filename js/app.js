// PharmaDojo v2 — RevisionDojo × ExamMate Study Hub (Dojo-First, Cloud Reports & Live Overrides)
    // =========================================================================
    // 1. CORE STATE, STORAGE, MODERN THEME & NATIVE DIALOGS
    // =========================================================================
    const STORAGE_KEY = "bue_pharm_y1_ibs1_v4";
    const THEME_KEY = "color-scheme";
    const LEGACY_THEME_KEY = "pharmadojo_theme_v1";
    const AI_KEY_STORAGE = "pharmadojo_gemini_key_v1";
    const REPORTED_QS_KEY = "pharmadojo_reported_qs_v1";
    const DAILY_GOAL = 30;

    let records = {
      lectures: {},
      mockHistory: [],
      totalSolved: 0,
      bestPct: null,
      dailyLog: {},
      streak: 0,
      solvedQuestions: {},
      clientUpdatedAt: 0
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
          streak: Number(parsed.streak) || 0,
          solvedQuestions: parsed.solvedQuestions && typeof parsed.solvedQuestions === "object" ? parsed.solvedQuestions : {},
          clientUpdatedAt: Number(parsed.clientUpdatedAt) || 0
        };
      }
    } catch (e) {}

    let reportedQuestionIds = new Set();
    try {
      const rawRep = localStorage.getItem(REPORTED_QS_KEY);
      if (rawRep) reportedQuestionIds = new Set(JSON.parse(rawRep));
    } catch (e) {}

    function saveReportedIds() {
      try { localStorage.setItem(REPORTED_QS_KEY, JSON.stringify([...reportedQuestionIds])); } catch (e) {}
    }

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

    function saveRecords(opts = {}) {
      if (!opts.preserveTimestamp) {
        records.clientUpdatedAt = Date.now();
      }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); } catch (e) {}
      if (!opts.skipCloud) {
        window.PharmaCloud?.scheduleProgressSync?.(records, { immediate: !!opts.immediate });
      }
    }

    // Optional Google Sign-In & Cloud Progress Sync Bridge
    let signedInUser = null;

    window.getLocalPharmaRecords = function () {
      return records;
    };

    function refreshAllProgressViews() {
      try {
        renderHomeScreen();
        renderIBSHub();
        renderDashboard();
        renderRevisionFolder();
        renderMockHub();
        renderMathHub();
        renderMathSheets();
        renderMathRevision();
        renderMathMocks();
        updateSidebarWidgets();
        if (activeView === "exam" && currentExam && !currentExam.submitted) {
          renderCurrentQuestion();
        }
      } catch (e) {}
    }

    window.applySyncedPharmaRecords = function (synced, meta = {}) {
      if (!synced || typeof synced !== "object") return;
      records = {
        lectures: synced.lectures || {},
        mockHistory: Array.isArray(synced.mockHistory) ? synced.mockHistory : [],
        totalSolved: Number(synced.totalSolved) || 0,
        bestPct: synced.bestPct !== undefined ? synced.bestPct : null,
        dailyLog: synced.dailyLog && typeof synced.dailyLog === "object" ? synced.dailyLog : {},
        streak: computeStreakFromMap(synced.dailyLog || {}),
        solvedQuestions: synced.solvedQuestions && typeof synced.solvedQuestions === "object" ? synced.solvedQuestions : {},
        clientUpdatedAt: Number(synced.clientUpdatedAt) || Date.now()
      };
      saveRecords({ skipCloud: true, preserveTimestamp: true });
      refreshAllProgressViews();

      if (meta.explicitSignIn) {
        const name = meta.userName || "back";
        if (meta.source === "merged") {
          showToast(`Signed in as ${name} — merged & synced ${records.totalSolved} solved Qs!`);
        } else if (records.totalSolved > 0) {
          showToast(`Welcome back, ${name} — restored ${records.totalSolved} solved Qs!`);
        } else {
          showToast(`Signed in as ${name} — progress will auto-save to Google!`);
        }
      }
    };

    function computeStreakFromMap(logMap) {
      let streak = 0;
      const d = new Date();
      for (let i = 0; i < 365; i++) {
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        if ((logMap[key] || 0) > 0) {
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

    window.onPharmaFirstCloudBackup = function ({ userName, totalSolved } = {}) {
      const name = userName || "Student";
      if (totalSolved > 0) {
        showToast(`Signed in as ${name} — backed up ${totalSolved} solved Qs to Google!`);
      } else {
        showToast(`Signed in as ${name} — progress will auto-save to Google!`);
      }
    };

    window.onPharmaAuthStateChanged = function ({ user, syncState } = {}) {
      signedInUser = user || null;
      const guestEl = document.getElementById("sidebar-auth-guest");
      const userEl = document.getElementById("sidebar-auth-user");
      const avatarEl = document.getElementById("sidebar-user-avatar");
      const nameEl = document.getElementById("sidebar-user-name");
      const statusEl = document.getElementById("sidebar-sync-status");
      const heroBtn = document.getElementById("hero-google-btn");
      const heroBadge = document.getElementById("hero-sync-badge");
      const mobileBtn = document.getElementById("mobile-auth-btn");

      if (!user) {
        guestEl?.classList.remove("hidden");
        userEl?.classList.add("hidden");
        heroBtn?.classList.remove("hidden");
        if (heroBadge) {
          heroBadge.classList.add("hidden");
          heroBadge.classList.remove("inline-flex");
        }
        if (mobileBtn) {
          mobileBtn.innerHTML = `
            <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
            </svg>
            <span id="mobile-auth-label">Sign in</span>
          `;
        }
        return;
      }

      const firstName = (user.displayName || user.email || "Student").split(" ")[0];
      const initial = firstName.charAt(0).toUpperCase() || "S";

      guestEl?.classList.add("hidden");
      userEl?.classList.remove("hidden");
      heroBtn?.classList.add("hidden");

      if (heroBadge) {
        heroBadge.classList.remove("hidden");
        heroBadge.classList.add("inline-flex");
        const statusSpan = heroBadge.querySelector("span:last-child");
        if (statusSpan) statusSpan.textContent = `☁️ Synced · ${firstName}`;
      }

      if (nameEl) nameEl.textContent = user.displayName || user.email || "Student";
      if (avatarEl) {
        if (user.photoURL) {
          avatarEl.innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" onerror="this.parentElement.textContent='${escapeHtml(initial)}'" />`;
        } else {
          avatarEl.textContent = initial;
        }
      }

      if (statusEl) {
        if (syncState === "loading") {
          statusEl.textContent = "⏳ Loading cloud data…";
          statusEl.className = "text-[10px] font-semibold text-indigo-300 truncate mt-0.5";
        } else if (syncState === "syncing") {
          statusEl.textContent = "⏳ Saving to Google…";
          statusEl.className = "text-[10px] font-semibold text-indigo-300 truncate mt-0.5";
        } else if (syncState === "error") {
          statusEl.textContent = "⚠️ Saved locally (retry soon)";
          statusEl.className = "text-[10px] font-semibold text-amber-400 truncate mt-0.5";
        } else {
          statusEl.textContent = "☁️ Synced to Google";
          statusEl.className = "text-[10px] font-semibold text-emerald-400 truncate mt-0.5";
        }
      }

      if (mobileBtn) {
        if (user.photoURL) {
          mobileBtn.innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="${escapeHtml(firstName)}" referrerpolicy="no-referrer" class="w-5 h-5 rounded-full object-cover" /><span class="max-w-[70px] truncate">${escapeHtml(firstName)}</span>`;
        } else {
          mobileBtn.innerHTML = `<span class="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-extrabold inline-flex items-center justify-center">${escapeHtml(initial)}</span><span class="max-w-[70px] truncate">${escapeHtml(firstName)}</span>`;
        }
      }
    };

    async function handleGoogleSignIn() {
      if (!window.PharmaCloud?.signInWithGoogle) {
        showToast("Cloud sync is still loading — please try again in a second.");
        return;
      }
      const res = await window.PharmaCloud.signInWithGoogle();
      if (!res.ok && !res.cancelled) {
        showToast(res.error || "Could not sign in with Google.");
      }
    }

    async function handleGoogleSignOut() {
      if (!window.PharmaCloud?.signOutGoogle) return;
      const res = await window.PharmaCloud.signOutGoogle();
      if (res.ok) {
        showToast("Signed out — your progress stays backed up in Google.");
      }
    }

    function handleMobileAuthClick() {
      if (!signedInUser) {
        handleGoogleSignIn();
        return;
      }
      const label = signedInUser.displayName || signedInUser.email || "your Google account";
      showConfirm(
        "Google Cloud Sync Active",
        `Signed in as ${label}. Your ${records.totalSolved} solved questions, grades, and streak are backed up automatically. Sign out on this device?`,
        () => handleGoogleSignOut()
      );
    }

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function formatMathProse(str) {
      const safe = escapeHtml(str ?? "");
      return safe
        .replace(/\*\*(.+?)\*\*/g, `<strong class="font-extrabold text-slate-900 dark:text-white">$1</strong>`)
        .replace(/\r?\n/g, "<br/>");
    }

    // =========================================================================
    // ORGANIC CHEMICAL STRUCTURES — CUSTOM SVGs & SMILESDRAWER HYDRATION
    // =========================================================================
    function getOrganicCustomSvg(svgType) {
      if (!svgType) return "";
      if (svgType === "aromaticity_set1") {
        const panels = [
          ["c3h3_cation", "C3H3+"],
          ["c4h4", "C4H4"],
          ["c7h7_cation", "C7H7+"],
          ["c7h7_anion", "C7H7−"],
          ["c4h4_dication", "C4H4²+"]
        ];
        return `<div class="flex flex-wrap lg:flex-nowrap gap-3">${panels.map(([type, label], i) => `
          <div class="flex-1 min-w-[150px] p-3 rounded-2xl bg-white dark:bg-slate-900 border border-violet-200/70 dark:border-violet-500/25 text-center text-slate-700 dark:text-slate-200">
            ${getOrganicCustomSvg(type)}
            <div class="mt-1 text-xs font-extrabold text-violet-700 dark:text-violet-300">(${i + 1}) ${label}</div>
          </div>
        `).join("")}</div>`;
      }

      if (svgType === "cot_tub") {
        // True 8-vertex non-planar tub/boat conformation of cyclooctatetraene (C8H8) with 4 alternating interior double bonds
        return `<svg viewBox="0 0 240 165" width="240" height="165" class="mx-auto max-w-full text-slate-700 dark:text-slate-200" role="img" aria-label="Non-planar tub-shaped cyclooctatetraene">
          <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="36,52 68,108 172,108 204,52 178,34 150,72 90,72 62,34"/>
            <line x1="74" y1="101" x2="166" y2="101" stroke="#8b5cf6" stroke-width="2.2"/>
            <line x1="45" y1="53" x2="66" y2="42" stroke="#8b5cf6" stroke-width="2.2"/>
            <line x1="94" y1="79" x2="146" y2="79" stroke="#8b5cf6" stroke-width="2.2"/>
            <line x1="195" y1="53" x2="174" y2="42" stroke="#8b5cf6" stroke-width="2.2"/>
          </g>
          <text x="120" y="146" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Non-planar tub (C8H8)</text>
        </svg>`;
      }

      const configs = {
        c3h3_cation: { sides: 3, doubles: [1], charge: "+" },
        c3h4: { sides: 3, doubles: [1], sp3: true },
        c3h3_anion: { sides: 3, doubles: [1], charge: "−" },
        c4h4_dication: { sides: 4, doubles: [2], dication: true },
        c4h4: { sides: 4, doubles: [1, 3] },
        c5h5_anion: { sides: 5, doubles: [1, 3], charge: "−" },
        c5h6: { sides: 5, doubles: [1, 3], sp3: true },
        c5h5_cation: { sides: 5, doubles: [1, 3], charge: "+" },
        c7h7_cation: { sides: 7, doubles: [1, 3, 5], charge: "+" },
        c7h8: { sides: 7, doubles: [1, 3, 5], sp3: true },
        c7h7_anion: { sides: 7, doubles: [1, 3, 5], charge: "−" }
      };
      const cfg = configs[svgType];
      if (!cfg) return "";
      const cx = 110, cy = 88, radius = cfg.sides === 3 ? 46 : cfg.sides === 4 ? 50 : 50;
      const startAngle = cfg.sides === 4 ? (-3 * Math.PI / 4) : (-Math.PI / 2);
      const points = Array.from({ length: cfg.sides }, (_, i) => {
        const angle = startAngle + (i * Math.PI * 2 / cfg.sides);
        return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
      });
      const pointString = points.map(p => p.map(n => n.toFixed(2)).join(",")).join(" ");
      const doubleLines = cfg.doubles.map(edge => {
        const a = points[edge % cfg.sides];
        const b = points[(edge + 1) % cfg.sides];
        const shrink = 0.78;
        const innerA = [cx + (a[0] - cx) * shrink, cy + (a[1] - cy) * shrink];
        const innerB = [cx + (b[0] - cx) * shrink, cy + (b[1] - cy) * shrink];
        return `<line x1="${innerA[0].toFixed(2)}" y1="${innerA[1].toFixed(2)}" x2="${innerB[0].toFixed(2)}" y2="${innerB[1].toFixed(2)}" stroke="#8b5cf6"/>`;
      }).join("");
      const apexY = Math.round(points[0][1]);
      return `<svg viewBox="0 0 220 160" width="220" height="160" class="mx-auto max-w-full text-slate-700 dark:text-slate-200" role="img" aria-label="${escapeHtml(svgType.replaceAll("_", " "))}">
        <g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="${pointString}"/>
          ${doubleLines}
        </g>
        ${cfg.charge ? `<circle cx="110" cy="${Math.max(18, apexY - 17)}" r="10" fill="#8b5cf6" fill-opacity="0.16"/><text x="110" y="${Math.max(23, apexY - 11)}" text-anchor="middle" fill="#8b5cf6" font-size="18" font-weight="800">${cfg.charge}</text>` : ""}
        ${cfg.dication ? `<circle cx="${Math.round(points[0][0] - 12)}" cy="${Math.round(points[0][1] - 12)}" r="10" fill="#8b5cf6" fill-opacity="0.16"/><text x="${Math.round(points[0][0] - 12)}" y="${Math.round(points[0][1] - 6)}" text-anchor="middle" fill="#8b5cf6" font-size="17" font-weight="800">+</text><circle cx="${Math.round(points[1][0] + 12)}" cy="${Math.round(points[1][1] - 12)}" r="10" fill="#8b5cf6" fill-opacity="0.16"/><text x="${Math.round(points[1][0] + 12)}" y="${Math.round(points[1][1] - 6)}" text-anchor="middle" fill="#8b5cf6" font-size="17" font-weight="800">+</text>` : ""}
        ${cfg.sp3 ? `<text x="110" y="${Math.max(20, apexY - 12)}" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="800">CH2 (sp3)</text>` : ""}
      </svg>`;
    }

    function renderOrganicMoleculesHTML(smilesVal, svgType, titleLabel, compact = false) {
      const molecules = typeof smilesVal === "string"
        ? [{ smiles: smilesVal, label: "" }]
        : Array.isArray(smilesVal)
          ? smilesVal.filter(m => m && m.smiles).map(m => ({ smiles: String(m.smiles), label: String(m.label || "") }))
          : [];
      const custom = svgType ? `<div class="${compact ? "" : "p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/60"}">${getOrganicCustomSvg(svgType)}</div>` : "";
      if (!molecules.length && !custom) return "";
      if (compact && molecules.length === 1 && !custom) {
        const m = molecules[0];
        return `<div class="mt-1.5 text-center overflow-hidden">
          <svg class="smiles-svg mx-auto max-w-full" data-smiles="${escapeHtml(m.smiles)}" data-label="${escapeHtml(m.label)}" width="220" height="145" role="img" aria-label="${escapeHtml(m.label || m.smiles)}"></svg>
        </div>`;
      }
      return `<div class="space-y-2.5">
        ${titleLabel ? `<div class="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">${escapeHtml(titleLabel)}</div>` : ""}
        ${custom}
        ${molecules.length ? `<div class="grid grid-cols-1 ${molecules.length > 1 ? "sm:grid-cols-2" : ""} gap-3">${molecules.map(m => `
          <div class="organic-molecule-card p-3 rounded-2xl bg-white dark:bg-slate-900 border border-violet-200/70 dark:border-violet-500/25 text-center overflow-hidden">
            <svg class="smiles-svg mx-auto max-w-full" data-smiles="${escapeHtml(m.smiles)}" data-label="${escapeHtml(m.label)}" width="220" height="145" role="img" aria-label="${escapeHtml(m.label || m.smiles)}"></svg>
            ${m.label ? `<div class="organic-molecule-label mt-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(m.label)}</div>` : ""}
          </div>
        `).join("")}</div>` : ""}
      </div>`;
    }

    function hydrateSmilesSvgs(rootEl, retries = 6) {
      const root = rootEl || document;
      const svgs = root.matches?.("svg.smiles-svg[data-smiles]")
        ? [root, ...root.querySelectorAll("svg.smiles-svg[data-smiles]")]
        : [...root.querySelectorAll("svg.smiles-svg[data-smiles]")];
      if (!svgs.length) return;
      const dark = document.documentElement.classList.contains("dark");
      const showFallback = svg => {
        const label = svg.dataset.label || svg.dataset.smiles || "Structure";
        svg.setAttribute("viewBox", "0 0 220 145");
        svg.replaceChildren();
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", "110");
        text.setAttribute("y", "76");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", dark ? "#e2e8f0" : "#475569");
        text.setAttribute("font-size", "10");
        text.setAttribute("font-family", "monospace");
        text.textContent = label.length > 34 ? `${label.slice(0, 31)}…` : label;
        svg.appendChild(text);
      };
      if (!window.SmilesDrawer || !window.SmilesDrawer.SmiDrawer) {
        if (retries > 0) {
          setTimeout(() => hydrateSmilesSvgs(root, retries - 1), 220);
        } else {
          svgs.forEach(showFallback);
        }
        return;
      }
      const drawer = new window.SmilesDrawer.SmiDrawer({
        width: 220,
        height: 145,
        bondThickness: 1.8,
        fontSizeLarge: 11,
        fontSizeSmall: 6,
        padding: 16,
        themes: {
          dark: { C: "#e2e8f0", O: "#fca5a5", N: "#93c5fd", S: "#fcd34d", P: "#fdba74", F: "#86efac", CL: "#86efac", BR: "#fdba74", I: "#c4b5fd", B: "#f9a8d4", BACKGROUND: "transparent" },
          light: { C: "#334155", O: "#dc2626", N: "#2563eb", S: "#ca8a04", P: "#ea580c", F: "#16a34a", CL: "#16a34a", BR: "#ea580c", I: "#7c3aed", B: "#db2777", BACKGROUND: "transparent" }
        }
      });
      svgs.forEach(svg => {
        try {
          svg.replaceChildren();
          svg.style.background = "transparent";
          drawer.draw(svg.dataset.smiles, svg, dark ? "dark" : "light", null, () => showFallback(svg));
        } catch (err) {
          showFallback(svg);
        }
      });
    }

    function renderMathInto(el, retries = 8) {
      if (!el) return;
      if (typeof window.renderMathInElement === "function") {
        try {
          window.renderMathInElement(el, {
            delimiters: [
              { left: "$$", right: "$$", display: true },
              { left: "$", right: "$", display: false }
            ],
            throwOnError: false,
            strict: false
          });
        } catch (e) {}
      } else if (retries > 0) {
        setTimeout(() => renderMathInto(el, retries - 1), 120);
      }
    }

    function keepPearl(text) {
      if (!text) return "";
      const clean = String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return clean.length > 185 ? clean.slice(0, 182).trim() + "…" : clean;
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

    // Native <dialog> modal helpers (Modern Web Guidance)
    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === "DIALOG") {
        if (!el.open) el.showModal();
      } else {
        el.classList.remove("hidden");
      }
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === "DIALOG") {
        if (el.open) {
          el.returnValue = "";
          el.close();
        }
      } else {
        el.classList.add("hidden");
      }
    }

    // Progressive fallback for Safari light-dismiss on <dialog closedby="any">
    function initDialogLightDismissFallback() {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", e => { pressedOutside = outside(e, dialog); });
        dialog.addEventListener("pointerup", e => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      });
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

    // Modern Two-State Dark Mode (respects system preference, stores only explicit override)
    function getSystemScheme() {
      return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    }

    function getStoredScheme() {
      try {
        const v = localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
        return (v === "dark" || v === "light") ? v : null;
      } catch (e) { return null; }
    }

    function applyTheme(storedOverride) {
      const resolved = storedOverride === "light" ? "light" : "dark";
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = resolved;
      const isDark = resolved === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      const icon = document.getElementById("theme-icon");
      const iconM = document.getElementById("theme-icon-mobile");
      const label = document.getElementById("theme-label");
      if (icon) icon.textContent = isDark ? "☀️" : "🌙";
      if (iconM) iconM.textContent = isDark ? "☀️" : "🌙";
      if (label) label.textContent = isDark ? "Light" : "Dark";
    }

    function initTheme() {
      applyTheme(getStoredScheme());
      window.addEventListener("storage", e => {
        if (e.key === THEME_KEY) applyTheme(getStoredScheme());
      });
    }

    function toggleTheme() {
      const renderedDark = document.documentElement.classList.contains("dark");
      const target = renderedDark ? "light" : "dark";
      try {
        localStorage.removeItem(LEGACY_THEME_KEY);
        localStorage.setItem(THEME_KEY, target);
      } catch (e) {}
      applyTheme(target);
      hydrateSmilesSvgs(document);
      showToast(`${target === "dark" ? "Dark" : "Light"} mode enabled`);
    }

    // Global runtime state — DOJO MODE IS THE PRIMARY DEFAULT MODE EVERYWHERE!
    let currentExam = null;
    let activeView = "home";
    let reviewFilter = "all";
    let paletteFilter = "all";
    let globalStudyMode = "dojo";
    let revTypeFilter = "all";
    let lecTypeFilter = "all";
    let activeConfigLec = null;
    let activeConfigIsRev = false;
    let selectedConfigMode = "dojo";
    let selectedMockLen = 20;
    let selectedMockMode = "dojo";
    let timerInterval = null;

    // Live Admin Overrides Support (keeps raw immutable snapshots so overrides can apply/restore cleanly)
    let BASE_QUESTIONS = [];
    let BASE_REVISION_QUESTIONS = [];
    let BASE_ORGANIC_QUESTIONS = [];
    let BASE_ANALYTICAL_QUESTIONS = [];
    let BASE_ORIENTATION_QUESTIONS = [];
    let activeOverridesMap = {};

    function snapshotBaseQuestionBanks() {
      if (!BASE_QUESTIONS.length) {
        BASE_QUESTIONS = QUESTIONS.map(q => JSON.parse(JSON.stringify(q)));
      }
      if (!BASE_REVISION_QUESTIONS.length) {
        BASE_REVISION_QUESTIONS = REVISION_QUESTIONS.map(q => JSON.parse(JSON.stringify(q)));
      }
      if (!BASE_ORGANIC_QUESTIONS.length && typeof ORGANIC_QUESTIONS !== "undefined") {
        BASE_ORGANIC_QUESTIONS = ORGANIC_QUESTIONS.map(q => JSON.parse(JSON.stringify(q)));
      }
      if (!BASE_ANALYTICAL_QUESTIONS.length && typeof ANALYTICAL_QUESTIONS !== "undefined") {
        BASE_ANALYTICAL_QUESTIONS = ANALYTICAL_QUESTIONS.map(q => JSON.parse(JSON.stringify(q)));
      }
      if (!BASE_ORIENTATION_QUESTIONS.length && typeof ORIENTATION_QUESTIONS !== "undefined") {
        BASE_ORIENTATION_QUESTIONS = ORIENTATION_QUESTIONS.map(q => JSON.parse(JSON.stringify(q)));
      }
    }

    function rebuildPoolWithOverrides(basePool, targetPool, overrides) {
      targetPool.length = 0;
      basePool.forEach(orig => {
        const ov = overrides && overrides[orig.id];
        if (ov && ov.action === "delete") return;
        const copy = JSON.parse(JSON.stringify(orig));
        if (ov && ov.action === "replace" && ov.replacement) {
          const rep = ov.replacement;
          if (typeof rep.prompt === "string" && rep.prompt.trim()) copy.prompt = rep.prompt.trim();
          if (Array.isArray(rep.options) && rep.options.length === 4 && copy.type === "mcq") {
            copy.options = rep.options.map(s => String(s));
            if (typeof rep.answer === "number" && rep.answer >= 0 && rep.answer < 4) copy.answer = rep.answer;
          }
          if (typeof rep.explanation === "string") copy.explanation = rep.explanation;
          if (typeof rep.modelAnswer === "string" && rep.modelAnswer.trim()) copy.modelAnswer = rep.modelAnswer.trim();
          if (Array.isArray(rep.accepted) && rep.accepted.length) copy.accepted = rep.accepted.slice();
          if (typeof rep.slide === "string" && rep.slide.trim()) copy.slide = rep.slide.trim();
        }
        targetPool.push(copy);
      });
    }

    window.applyAdminQuestionOverrides = function (overridesMap) {
      activeOverridesMap = overridesMap || {};
      if (!BASE_QUESTIONS.length) snapshotBaseQuestionBanks();
      rebuildPoolWithOverrides(BASE_QUESTIONS, QUESTIONS, activeOverridesMap);
      rebuildPoolWithOverrides(BASE_REVISION_QUESTIONS, REVISION_QUESTIONS, activeOverridesMap);
      if (typeof ORGANIC_QUESTIONS !== "undefined") {
        rebuildPoolWithOverrides(BASE_ORGANIC_QUESTIONS, ORGANIC_QUESTIONS, activeOverridesMap);
        renderOrganicHub();
        if (activeView === "org-lectures") renderOrganicLectures();
        if (activeView === "org-oral") renderOrganicOral();
        if (activeView === "org-mocks") renderOrganicMocks();
      }
      if (typeof ANALYTICAL_QUESTIONS !== "undefined") {
        rebuildPoolWithOverrides(BASE_ANALYTICAL_QUESTIONS, ANALYTICAL_QUESTIONS, activeOverridesMap);
        renderAnalyticalHub();
        if (activeView === "ana-lectures") renderAnalyticalLectures();
        if (activeView === "ana-schemes") renderAnalyticalSchemes();
        if (activeView === "ana-mocks") renderAnalyticalMocks();
      }
      if (typeof ORIENTATION_QUESTIONS !== "undefined") {
        rebuildPoolWithOverrides(BASE_ORIENTATION_QUESTIONS, ORIENTATION_QUESTIONS, activeOverridesMap);
        renderOrientationHub();
        if (activeView === "ori-lectures") renderOrientationLectures();
        if (activeView === "ori-decks") renderOrientationDecks();
        if (activeView === "ori-mocks") renderOrientationMocks();
      }
      renderHomeScreen();
      renderIBSHub();
      renderDashboard();
      renderRevisionFolder();
      renderMockHub();
      updateSidebarWidgets();
    };

    // =========================================================================
    // 6. SHELL, SIDEBAR, MOBILE DRAWER & NAVIGATION
    // =========================================================================
    const IBS_VIDEOS = [
      {
        id: "lec1",
        code: "Lecture 1 Video",
        title: "Cell Biology, Transport, Homeostasis & Body Fluids",
        prof: "Assoc. Prof. Eman Ramadan",
        duration: "04:23",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-1.html",
        tags: ["Bilayer & Glycocalyx", "Passive vs Active", "Na⁺/K⁺ Pump", "Golgi Pathway", "ICF/ECF"],
        desc: "6 animated chapters covering membrane structure, diffusion/osmosis, 3 Na⁺/2 K⁺ pump, organelles, feedback loops, and fluid compartments."
      },
      {
        id: "lec2",
        code: "Lecture 2 Video",
        title: "Cell Injury, Cell Death & Adaptations",
        prof: "Assoc. Prof. Eman Ramadan",
        duration: "04:05",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-2.html",
        tags: ["ATP Depletion", "Ca²⁺ & 4 Enzymes", "ROS", "Adaptations", "Necrosis vs Apoptosis"],
        desc: "Visualize hypoxic pump failure, Ca²⁺ destructive enzymes, free radical defenses, atrophy/hypertrophy/hyperplasia, metaplasia, and nuclear changes."
      },
      {
        id: "lec3",
        code: "Lecture 3 Video",
        title: "Central Dogma, Transcription & Translation",
        prof: "Assoc. Prof. Eman Ramadan",
        duration: "03:53",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-3.html",
        tags: ["DNA vs RNA", "Transcription Bubble", "Alternative Splicing", "E·P·A Ribosome", "Codons"],
        desc: "See the double helix, promoter binding, RNA splicing isoforms, ribosome translocation across E/P/A sites, and genetic code signals."
      },
      {
        id: "lec4",
        code: "Lecture 4 Video",
        title: "Epigenetics, Genome, Cell Cycle & Mutations",
        prof: "Assoc. Prof. Eman Ramadan",
        duration: "03:57",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-4.html",
        tags: ["Histones & DNA", "Methylation & RNAi", "SNPs", "Cell Cycle", "Point Mutations"],
        desc: "How 2 meters of DNA pack into 6 µm, epigenetic ON/OFF switches, G1/S/G2/M checkpoints, meiotic crossing over, and silent/missense/nonsense mutations."
      },
      {
        id: "lec5",
        code: "Lectures 5 & 6 Video",
        title: "Pathophysiology of Cancer & Tumour Biology",
        prof: "Assoc. Prof. Eman Ramadan & Dr. Yasmeen M. Attia",
        duration: "03:50",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-5-6.html",
        tags: ["Clonal Expansion", "Ras Oncogene", "Rb & p53", "MYC", "Telomerase"],
        desc: "Compare germline vs somatic hits, hyperactive Ras signaling, master brakes Rb & p53, contact inhibition, anaplasia, and telomerase immortality."
      },
      {
        id: "lec7",
        code: "Lecture 7 Video",
        title: "Nerve Physiology & Action Potentials",
        prof: "Dr. Ienass Mohamed Bahaa El-Dein",
        duration: "03:46",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-7.html",
        tags: ["RMP −70 mV", "Depolarization", "Saltatory (50×)", "Nav Block (LA)", "Graded vs AP"],
        desc: "Animated ion fluxes behind −70 mV rest, +30 mV Na⁺ positive feedback, K⁺ repolarization, saltatory jumping across myelin, and lidocaine action."
      },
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
      },
      {
        id: "lec9",
        code: "Lecture 9 Video",
        title: "Central & Peripheral Nervous System",
        prof: "Dr. Ienass Mohamed Bahaa El-Dein",
        duration: "04:02",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-9.html",
        tags: ["Cerebrum Lobes", "Meninges & CSF", "Synapse", "EPSP / IPSP", "UMN vs LMN"],
        desc: "Explore CNS/PNS wiring, 150 mL CSF cushion & BBB, synaptic transmission, excitatory vs inhibitory NT, nociceptors, and motor lesions."
      },
      {
        id: "lec10",
        code: "Lecture 10 Video",
        title: "Autonomic Nervous System (Symp & Parasymp)",
        prof: "Dr. Ienass Mohamed Bahaa El-Dein",
        duration: "04:25",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-10.html",
        tags: ["1 vs 2 Neurons", "5 S's Only", "T1–L2 vs CN", "Nicotinic / Muscarinic", "α1·α2·β1·β2"],
        desc: "Visual guide to somatic vs ANS wiring, ganglia, thoracolumbar vs craniosacral fibers, organ contrasts, vagal tone, and drug receptors."
      },
      {
        id: "lec11",
        code: "Lecture 11 Video",
        title: "Anatomy: Body Plan, Planes, Bones & Joints",
        prof: "Ass Prof. Eman Ramadan / Dr. Ienass Bahaa",
        duration: "03:37",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-11.html",
        tags: ["Directional Terms", "Movements", "Body Planes", "Serous Mem.", "Bones & Joints"],
        desc: "Anatomical position compass, joint movements, animated slicing planes, 9 abdominal regions, serous membranes, long bone anatomy, and 3 joint types."
      },
      {
        id: "lec12",
        code: "Lecture 12 Video",
        title: "Medical Terminology: Roots, Prefixes & Suffixes",
        prof: "Dr. Ienass Bahaa",
        duration: "03:22",
        chapters: 6,
        videoUrl: "ibs-videos/lecture-12.html",
        tags: ["Term Formula", "brady-/tachy-", "-itis/-ectomy", "System Roots", "Synergy / Antagonism"],
        desc: "Snap-together prefix/root/suffix decoder, 6 organ system roots, clinical term pairs (sign vs symptom, acute vs chronic), and drug synergy."
      }
    ];
    let activeIBSVideoId = null;

    const ALL_VIEWS = [
      "home", "empty-folder", "ibs-hub", "ibs-mocks",
      "ibs-revision", "ibs-lectures", "ibs-videos",
      "math-hub", "math-sheets", "math-revision", "math-mocks", "math-videos",
      "org-hub", "org-lectures", "org-oral", "org-mocks", "org-videos",
      "ana-hub", "ana-lectures", "ana-schemes", "ana-mocks", "ana-videos",
      "ori-hub", "ori-lectures", "ori-decks", "ori-mocks", "ori-videos",
      "exam", "results"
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
      const badgeMathSheets = document.getElementById("nav-badge-math-sheets");
      const badgeMathRev = document.getElementById("nav-badge-math-rev");
      const badgeMathVids = document.getElementById("nav-badge-math-videos");
      const badgeOrgLecs = document.getElementById("nav-badge-org-lecs");
      const badgeOrgOral = document.getElementById("nav-badge-org-oral");
      const badgeOrgVids = document.getElementById("nav-badge-org-videos");
      if (dailyTxt) dailyTxt.textContent = `${todaySolved} / ${DAILY_GOAL} Qs`;
      if (dailyBar) dailyBar.style.width = `${pct}%`;
      const st = computeStreak();
      if (streakTxt) streakTxt.textContent = st > 0 ? `${st}-day study streak! Keep going.` : "Start solving to build your streak";
      if (badgeRev) badgeRev.textContent = String(REVISION_QUESTIONS.length);
      if (badgeIbs) badgeIbs.textContent = String(QUESTIONS.length);
      if (badgeVideos) badgeVideos.textContent = String(IBS_VIDEOS.length);
      if (badgeMathSheets && typeof MATH_QUESTIONS !== "undefined") {
        badgeMathSheets.textContent = String(MATH_QUESTIONS.filter(q => q.lec !== "math-rev").length);
      }
      if (badgeMathRev && typeof MATH_QUESTIONS !== "undefined") {
        badgeMathRev.textContent = String(MATH_QUESTIONS.filter(q => q.lec === "math-rev").length);
      }
      if (badgeMathVids && typeof MATH_VIDEOS !== "undefined") {
        badgeMathVids.textContent = String(MATH_VIDEOS.reduce((s, g) => s + g.videos.length, 0));
      }
      if (typeof ORGANIC_QUESTIONS !== "undefined") {
        if (badgeOrgLecs) badgeOrgLecs.textContent = String(ORGANIC_QUESTIONS.filter(q => q.lec !== "org-oral").length);
        if (badgeOrgOral) badgeOrgOral.textContent = String(ORGANIC_QUESTIONS.filter(q => q.lec === "org-oral").length);
      }
      const badgeOrgMocks = document.getElementById("nav-badge-org-mocks");
      if (badgeOrgMocks && typeof ORGANIC_MOCKS !== "undefined") {
        badgeOrgMocks.textContent = String(ORGANIC_MOCKS.length);
      }
      if (badgeOrgVids && typeof ORGANIC_VIDEOS !== "undefined") {
        badgeOrgVids.textContent = String(ORGANIC_VIDEOS.reduce((s, g) => s + g.videos.length, 0));
      }
      const badgeAnaLecs = document.getElementById("nav-badge-ana-lecs");
      const badgeAnaMocks = document.getElementById("nav-badge-ana-mocks");
      const badgeAnaVids = document.getElementById("nav-badge-ana-videos");
      if (badgeAnaLecs && typeof ANALYTICAL_QUESTIONS !== "undefined") {
        badgeAnaLecs.textContent = String(ANALYTICAL_QUESTIONS.length);
      }
      if (badgeAnaMocks && typeof ANALYTICAL_MOCKS !== "undefined") {
        badgeAnaMocks.textContent = String(ANALYTICAL_MOCKS.length);
      }
      if (badgeAnaVids && typeof ANALYTICAL_VIDEOS !== "undefined") {
        badgeAnaVids.textContent = String(ANALYTICAL_VIDEOS.reduce((s, g) => s + g.videos.length, 0));
      }
      const badgeOriLecs = document.getElementById("nav-badge-ori-lecs");
      const badgeOriMocks = document.getElementById("nav-badge-ori-mocks");
      const badgeOriVids = document.getElementById("nav-badge-ori-videos");
      if (badgeOriLecs && typeof ORIENTATION_QUESTIONS !== "undefined") {
        badgeOriLecs.textContent = String(ORIENTATION_QUESTIONS.length);
      }
      if (badgeOriMocks && typeof ORIENTATION_MOCKS !== "undefined") {
        badgeOriMocks.textContent = String(ORIENTATION_MOCKS.length);
      }
      if (badgeOriVids && typeof ORIENTATION_VIDEOS !== "undefined") {
        badgeOriVids.textContent = String(ORIENTATION_VIDEOS.reduce((s, g) => s + g.videos.length, 0));
      }
    }

    function highlightNavLink(viewName) {
      document.querySelectorAll(".sidebar-link").forEach(btn => {
        const nav = btn.getAttribute("data-nav");
        const active = nav === viewName;
        btn.classList.toggle("bg-indigo-500/20", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("ring-1", active);
        btn.classList.toggle("ring-inset", active);
        btn.classList.toggle("ring-indigo-400/35", active);
        btn.classList.toggle("text-slate-300", !active);
        btn.classList.toggle("hover:bg-white/[0.06]", !active);
        btn.classList.toggle("hover:text-white", !active);
      });
    }

    function switchView(name) {
      if (activeView === "ibs-videos" && name !== "ibs-videos") {
        closeIBSVideoPlayer(true);
      }
      if (activeView === "math-videos" && name !== "math-videos") {
        closeMathVideoPlayer(true);
      }
      if (activeView === "org-videos" && name !== "org-videos") {
        closeOrganicVideoPlayer(true);
      }
      if (activeView === "ana-videos" && name !== "ana-videos") {
        closeAnalyticalVideoPlayer(true);
      }
      if (activeView === "ori-videos" && name !== "ori-videos") {
        closeOrientationVideoPlayer(true);
      }
      activeView = name;
      ALL_VIEWS.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle("hidden", v !== name);
      });
      toggleMobileSidebar(false);

      const sidebar = document.getElementById("sidebar");
      const mobileTop = document.getElementById("mobile-topbar");
      if (sidebar) sidebar.classList.toggle("lg:hidden", name === "exam");
      if (mobileTop) mobileTop.classList.toggle("hidden", name === "exam");

      highlightNavLink(name);
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.PharmaCloud?.sendPresenceHeartbeat?.(true);
    }

    window.getCurrentPharmaView = () => activeView;

    function navigateWithGuard(fn) {
      if (activeView === "exam" && currentExam && !currentExam.submitted) {
        showConfirm(
          "Leave Active Session?",
          "Your current session progress will not be saved if you leave before finishing.",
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
        syncGlobalModeButtons();
        renderMockHub();
        switchView("ibs-mocks");
      } else if (folder === "ibs-revision") {
        syncGlobalModeButtons();
        renderRevisionFolder();
        switchView("ibs-revision");
      } else if (folder === "ibs-lectures") {
        syncGlobalModeButtons();
        renderDashboard();
        switchView("ibs-lectures");
      } else if (folder === "ibs-videos") {
        closeIBSVideoPlayer(true);
        renderIBSVideosFolder();
        switchView("ibs-videos");
      }
    }

    // =========================================================================
    // MATHEMATICS (MTH101) — NAVIGATION, HUB, SHEETS, REVISION, MOCKS & FORMULA SHEET
    // =========================================================================
    let mathRevCategoryFilter = "all";
    let mathSheetSourceFilter = "all"; // "all" | "official" | "practice"

    function openMathHub() {
      renderMathHub();
      updateSidebarWidgets();
      switchView("math-hub");
    }

    function openMathFolder(folder) {
      if (folder === "math-sheets") {
        renderMathSheets();
        switchView("math-sheets");
      } else if (folder === "math-revision") {
        renderMathRevision();
        switchView("math-revision");
      } else if (folder === "math-mocks") {
        renderMathMocks();
        switchView("math-mocks");
      } else if (folder === "math-videos") {
        closeMathVideoPlayer(true);
        renderMathVideos();
        switchView("math-videos");
      }
    }

    function renderMathHub() {
      const grid = document.getElementById("math-hub-grid");
      if (!grid || typeof MATH_UNITS === "undefined") return;
      const sheetQs = MATH_QUESTIONS.filter(q => q.lec !== "math-rev");
      const revQs = MATH_QUESTIONS.filter(q => q.lec === "math-rev");

      const solvedSheetQs = sheetQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const solvedRevQs = revQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const sheetPct = sheetQs.length ? Math.round((solvedSheetQs / sheetQs.length) * 100) : 0;
      const revPct = revQs.length ? Math.round((solvedRevQs / revQs.length) * 100) : 0;
      const mathMockRuns = (records.mockHistory || []).filter(m => String(m.id || "").startsWith("math-")).length;
      const bestMathMock = mathMockRuns
        ? `${Math.max(...records.mockHistory.filter(m => String(m.id || "").startsWith("math-")).map(m => m.pct))}%`
        : "—";

      grid.innerHTML = `
        <button onclick="openMathFolder('math-sheets')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-emerald-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">${sheetQs.length} Problems · 10 Sheets</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Official Sheets 1–10</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Functions, Logs, Limits, Derivatives, Extrema, Integrals, Modeling, DEs, Matrices &amp; Cramer's Rule.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">${solvedSheetQs}/${sheetQs.length} Solved</span><span class="text-emerald-600 dark:text-emerald-400 tabular-nums">${sheetPct}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-emerald-500" style="width:${sheetPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400"><span>Open Sheets 1–10</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openMathFolder('math-revision')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-indigo-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-dojo-50 dark:bg-dojo-500/15 text-dojo-600 dark:text-indigo-300">${revQs.length} Problems · Official</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Revision Sheet</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">All 25 official MTH101 Revision Sheet problems with hints and step-by-step worked answers.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">${solvedRevQs}/${revQs.length} Solved</span><span class="text-dojo-600 dark:text-indigo-400 tabular-nums">${revPct}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-dojo-500" style="width:${revPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-dojo-600 dark:text-indigo-400"><span>Open Revision Sheet</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openMathFolder('math-mocks')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-violet-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-violet-50 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300">${MATH_MOCKS.length} Exam Papers</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Math Mock Papers</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Midterm, Calculus &amp; Modeling, Linear Algebra &amp; Full Final notebook mock papers.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-center">
              <div><div class="text-sm font-extrabold text-slate-900 dark:text-white">${MATH_MOCKS.length}</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Papers</div></div>
              <div><div class="text-sm font-extrabold text-slate-900 dark:text-white">${mathMockRuns}</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Runs</div></div>
              <div><div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">${bestMathMock}</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Best</div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-violet-600 dark:text-violet-400"><span>Open Math Mocks</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openMathFolder('math-videos')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-rose-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="3"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300">${typeof MATH_VIDEOS !== "undefined" ? MATH_VIDEOS.reduce((s, g) => s + g.videos.length, 0) : 26} YouTube Videos</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Math Videos</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Curated YouTube tutorials by The Organic Chemistry Tutor covering every MTH101 sheet (1–10).</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="flex flex-wrap gap-1.5 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">The Organic Chemistry Tutor</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">Sheets 1–10</span>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400"><span>Watch YouTube Lessons</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `;
    }

    function setMathSheetSourceFilter(mode) {
      mathSheetSourceFilter = mode;
      renderMathSheets();
    }

    function renderMathSheets() {
      const grid = document.getElementById("math-sheets-grid");
      const bar = document.getElementById("math-sheets-filter-bar");
      if (!grid || typeof MATH_UNITS === "undefined") return;
      const units = MATH_UNITS.filter(u => u.group === "sheets");
      const allSheetQs = MATH_QUESTIONS.filter(q => q.lec !== "math-rev");
      const offTotal = allSheetQs.filter(q => q.isOfficial).length;
      const extTotal = allSheetQs.length - offTotal;

      if (bar) {
        const pills = [
          { id: "all", label: `All Problems (${allSheetQs.length + MATH_QUESTIONS.filter(q => q.lec === "math-rev").length})` },
          { id: "official", label: `Official Only (${offTotal + MATH_QUESTIONS.filter(q => q.lec === "math-rev").length})` },
          { id: "practice", label: `AI Gen Only (${extTotal})` }
        ];
        bar.innerHTML = pills.map(p => `
          <button type="button" onclick="setMathSheetSourceFilter('${p.id}')" class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${mathSheetSourceFilter === p.id ? "bg-dojo-500 border-dojo-500 text-white shadow-sm" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-dojo-400"}">${p.label}</button>
        `).join("");
      }

      grid.innerHTML = units.map(u => {
        const allQs = getMathUnitQuestions(u.id);
        const offCnt = allQs.filter(q => q.isOfficial).length;
        const extCnt = allQs.length - offCnt;
        const qs = mathSheetSourceFilter === "official"
          ? allQs.filter(q => q.isOfficial)
          : mathSheetSourceFilter === "practice"
            ? allQs.filter(q => !q.isOfficial)
            : allQs;
        const solvedCnt = qs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
        const rec = records.lectures[u.id];
        const cats = [...new Set(allQs.map(q => q.category))].slice(0, 4);
        const hasVid = typeof MATH_VIDEOS !== "undefined" && MATH_VIDEOS.some(v => v.unitId === u.id);
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">${escapeHtml(u.code)}</span>
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 tabular-nums">${offCnt} Official · ${extCnt} AI Gen</span>
                </div>
                ${rec
                  ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">Best ${rec.bestPct}% (${getLetterGrade(rec.bestPct)})</span>`
                  : solvedCnt > 0
                    ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 tabular-nums">${solvedCnt}/${qs.length} solved</span>`
                    : `<span class="text-[11px] font-medium text-slate-400">New</span>`}
              </div>
              <div>
                <h3 class="font-display text-[15.5px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(u.title)}</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(u.prof)}</p>
              </div>
              <div class="flex flex-wrap gap-1 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 pt-0.5">
                ${cats.map(c => `<span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${escapeHtml(c)}</span>`).join("")}
              </div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">📓 ${qs.length} Qs</span>
                ${hasVid ? `<button type="button" onclick="openMathFolder('math-videos'); openMathVideo('${u.id}', 0)" class="text-[11px] font-bold px-2 py-1 rounded-lg bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/25 transition-colors">▶ Video</button>` : ""}
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="startMathSheet('${u.id}', { shuffle: true, sourceFilter: '${mathSheetSourceFilter}' })" ${qs.length === 0 ? "disabled" : ""} title="Shuffle problems" class="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors">🔀</button>
                <button type="button" onclick="startMathSheet('${u.id}', { sourceFilter: '${mathSheetSourceFilter}' })" ${qs.length === 0 ? "disabled" : ""} class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 disabled:opacity-40 text-white text-xs font-bold shadow-sm transition-colors">Solve Sheet →</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function renderMathVideos() {
      const grid = document.getElementById("math-videos-grid");
      if (!grid || typeof MATH_VIDEOS === "undefined") return;
      grid.innerHTML = MATH_VIDEOS.map(g => `
        <div class="p-5 rounded-3xl rd-card flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">${escapeHtml(g.code)}</span>
              <span class="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">${g.videos.length} YouTube lessons</span>
            </div>
            <div>
              <h3 class="font-display text-[15.5px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(g.title)}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(g.desc)}</p>
            </div>
            <div class="space-y-1.5 pt-1">
              ${g.videos.map((v, vi) => `
                <button type="button" onclick="openMathVideo('${g.unitId}', ${vi})" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.04] hover:border-rose-400 dark:hover:border-rose-400/60 hover:bg-rose-50/50 dark:hover:bg-rose-500/10 transition-colors flex items-center justify-between gap-2.5">
                  <span class="flex items-center gap-2 min-w-0">
                    <span class="w-6 h-6 rounded-lg bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">▶</span>
                    <span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(v.title)}</span>
                  </span>
                  <span class="text-[10px] font-semibold text-slate-400 shrink-0 hidden sm:inline">Organic Chem Tutor</span>
                </button>
              `).join("")}
            </div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <button type="button" onclick="startMathSheet('${g.unitId}')" class="text-xs font-bold text-dojo-600 dark:text-indigo-400 hover:underline">📓 Practice ${escapeHtml(g.code.replace(" Videos", ""))} →</button>
            <button type="button" onclick="openMathVideo('${g.unitId}', 0)" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition-colors">▶ Watch First</button>
          </div>
        </div>
      `).join("");
    }

    function openMathVideo(unitId, vidIdx = 0) {
      if (typeof MATH_VIDEOS === "undefined") return;
      const group = MATH_VIDEOS.find(g => g.unitId === unitId);
      if (!group || !group.videos.length) return;
      const idx = Math.max(0, Math.min(group.videos.length - 1, Number(vidIdx) || 0));
      const v = group.videos[idx];
      const wrap = document.getElementById("math-video-player-wrap");
      const iframe = document.getElementById("math-vid-iframe");
      const titleEl = document.getElementById("math-vid-player-title");
      const badgeEl = document.getElementById("math-vid-unit-badge");
      const ytLink = document.getElementById("math-vid-yt-link");
      const sw = document.getElementById("math-vid-switcher");

      if (badgeEl) badgeEl.textContent = group.code.replace(" Videos", "");
      if (titleEl) titleEl.textContent = v.title;
      if (ytLink) ytLink.href = `https://www.youtube.com/watch?v=${v.id}`;
      if (iframe) iframe.src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&autoplay=1`;
      if (sw) {
        sw.innerHTML = group.videos.map((item, i) => `
          <button type="button" onclick="openMathVideo('${unitId}', ${i})" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${i === idx ? "bg-rose-600 border-rose-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-400"}">▶ ${escapeHtml(item.title)}</button>
        `).join("");
      }
      wrap?.classList.remove("hidden");
      window.PharmaCloud?.trackVideoPlay?.(`math_${unitId}_${v.id}`);
      wrap?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function closeMathVideoPlayer(silent = false) {
      const wrap = document.getElementById("math-video-player-wrap");
      const iframe = document.getElementById("math-vid-iframe");
      if (iframe) iframe.src = "";
      if (wrap) wrap.classList.add("hidden");
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function setMathRevFilter(cat) {
      mathRevCategoryFilter = cat;
      renderMathRevision();
    }

    function renderMathRevision() {
      const box = document.getElementById("math-revision-container");
      if (!box || typeof MATH_QUESTIONS === "undefined") return;
      const revQs = MATH_QUESTIONS.filter(q => q.lec === "math-rev");
      const cats = ["all", ...new Set(revQs.map(q => q.category))];
      const filtered = mathRevCategoryFilter === "all"
        ? revQs
        : revQs.filter(q => q.category === mathRevCategoryFilter);
      const solvedCnt = revQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;

      box.innerHTML = `
        <div class="p-5 rounded-3xl rd-card space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5">
              ${cats.map(c => `
                <button type="button" onclick="setMathRevFilter('${escapeHtml(c)}')" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${mathRevCategoryFilter === c ? "bg-dojo-500 border-dojo-500 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-dojo-400"}">${c === "all" ? `All (${revQs.length})` : escapeHtml(c)}</button>
              `).join("")}
            </div>
            <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">${solvedCnt}/${revQs.length} solved</span>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span class="text-xs text-slate-500 dark:text-slate-400">Showing <strong>${filtered.length}</strong> official Revision Sheet problem${filtered.length === 1 ? "" : "s"} in Notebook Mode.</span>
            <div class="flex items-center gap-2">
              <button type="button" onclick="startMathSheet('math-rev', { category: '${escapeHtml(mathRevCategoryFilter)}', shuffle: true })" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">🔀 Shuffle</button>
              <button type="button" onclick="startMathSheet('math-rev', { category: '${escapeHtml(mathRevCategoryFilter)}' })" class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs font-bold shadow-sm">Start Practice (${filtered.length}) →</button>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3" id="math-rev-preview-list">
          ${filtered.map((q, i) => {
            const st = records.solvedQuestions && records.solvedQuestions[q.id];
            return `
              <button type="button" onclick="startMathSheet('math-rev', { category: '${escapeHtml(mathRevCategoryFilter)}', startIdx: ${i} })" class="text-left p-4 rounded-2xl rd-card rd-card-interactive space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300">${escapeHtml(q.category)}</span>
                  ${st === "correct" ? `<span class="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">✓ Solved</span>` : st === "wrong" ? `<span class="text-[10px] font-bold text-amber-600 dark:text-amber-300">↺ Practiced</span>` : `<span class="text-[10px] text-slate-400">${q.pts} pts</span>`}
                </div>
                <div class="text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-relaxed math-prompt-box">${formatMathProse(q.prompt)}</div>
              </button>
            `;
          }).join("")}
        </div>
      `;
      renderMathInto(box);
    }

    function renderMathMocks() {
      const grid = document.getElementById("math-mocks-grid");
      if (!grid || typeof MATH_MOCKS === "undefined") return;
      grid.innerHTML = MATH_MOCKS.map(m => {
        const runs = (records.mockHistory || []).filter(h => h.id === m.id);
        const best = runs.length ? Math.max(...runs.map(r => r.pct)) : null;
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">${escapeHtml(m.badge)}</span>
                ${best !== null ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">~${m.durationMins} min</span>`}
              </div>
              <div>
                <h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(m.title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(m.subtitle)}</p>
              </div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">📓 ${m.questionIds.length} sheet problems</span>
              <button type="button" onclick="startMathMock('${m.id}')" class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs font-bold shadow-sm transition-colors">Start Paper →</button>
            </div>
          </div>
        `;
      }).join("");
    }

    // =========================================================================
    // UNIVERSAL OFFICIAL-FIRST PRIORITY & SOURCE LABELING (ALL SUBJECTS)
    // =========================================================================
    function isOfficialQuestion(q) {
      if (!q) return false;
      if (typeof q.isOfficial === "boolean") return q.isOfficial;
      if (String(q.lec || "").startsWith("rev-") || String(q.id || "").startsWith("rev-")) return true;
      return false;
    }

    const MATH_REV_SHEET_MAP = {
      "math-1": new Set(["Domain", "Even / Odd", "Composition"]),
      "math-2": new Set(["Log & Exp Identity"]),
      "math-3": new Set(["Limits", "Limits at Infinity", "Continuity"]),
      "math-4": new Set(["Derivatives", "Product Rule", "Quotient Rule", "Log Derivatives", "Chain Rule"])
    };

    function getMathUnitQuestions(unitId) {
      if (typeof MATH_QUESTIONS === "undefined") return [];
      const direct = MATH_QUESTIONS.filter(q => q.lec === unitId);
      const revCats = MATH_REV_SHEET_MAP[unitId];
      if (!revCats) return prioritizeOfficialFirst(direct);
      const revMatching = MATH_QUESTIONS.filter(q => q.lec === "math-rev" && revCats.has(q.category));
      return prioritizeOfficialFirst([...revMatching, ...direct]);
    }

    function getIBSLectureQuestions(lecId, isRev) {
      if (isRev) {
        return prioritizeOfficialFirst(REVISION_QUESTIONS.filter(q => q.lec === lecId));
      }
      const revQs = REVISION_QUESTIONS.filter(q => q.lec === `rev-${lecId}`);
      const lecQs = QUESTIONS.filter(q => q.lec === lecId);
      return prioritizeOfficialFirst([...revQs, ...lecQs]);
    }

    function getQuestionPriorityTier(q) {
      const official = isOfficialQuestion(q);
      if (official) {
        const slideText = String(q.slide || "");
        const lecStr = String(q.lec || "");
        const highYield =
          lecStr === "org-oral" ||
          lecStr === "math-rev" ||
          lecStr.startsWith("rev-") ||
          /Final Revision|Revision|Oral|Formative|Training|Recording|Scientists|Imp\. Reagents|Guaranteed|Revision Sheet/i.test(slideText);
        return highYield ? 0 : 1;
      }
      return 2;
    }

    function prioritizeOfficialFirst(questions, shuffleWithinTiers = false) {
      const list = Array.isArray(questions) ? questions.slice() : [];
      const tiers = [[], [], []];
      list.forEach(q => {
        tiers[getQuestionPriorityTier(q)].push(q);
      });
      return tiers.flatMap(bucket => (shuffleWithinTiers ? shuffle(bucket) : bucket));
    }

    function getQuestionSourceMeta(q) {
      if (isOfficialQuestion(q)) {
        return {
          label: "Official",
          cls: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"
        };
      }
      return {
        label: "AI Gen",
        cls: "bg-sky-50 text-sky-700 border border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30"
      };
    }

    function startMathSheet(unitId, opts = {}) {
      if (typeof MATH_QUESTIONS === "undefined") return;
      const unit = MATH_UNITS.find(u => u.id === unitId);
      let qs = unitId === "math-rev"
        ? MATH_QUESTIONS.filter(q => q.lec === unitId)
        : getMathUnitQuestions(unitId);
      if (opts.sourceFilter === "official") {
        qs = qs.filter(q => q.isOfficial);
      } else if (opts.sourceFilter === "practice") {
        qs = qs.filter(q => !q.isOfficial);
      }
      if (opts.category && opts.category !== "all") {
        qs = qs.filter(q => q.category === opts.category);
      }
      if (!qs.length) {
        showToast("No problems found in this sheet.");
        return;
      }
      const list = prioritizeOfficialFirst(qs, !!opts.shuffle);
      startExamSession({
        id: unitId,
        title: unit ? `${unit.code} — ${unit.title}` : "Mathematics Sheet",
        isMock: false,
        isMath: true,
        mode: "dojo",
        showTimer: true,
        questions: list,
        startIdx: Number(opts.startIdx) || 0,
        relaunch: () => startMathSheet(unitId, opts)
      });
    }

    function startMathMock(mockId) {
      if (typeof MATH_MOCKS === "undefined") return;
      const m = MATH_MOCKS.find(x => x.id === mockId);
      if (!m) return;
      const qMap = new Map(MATH_QUESTIONS.map(q => [q.id, q]));
      const qs = prioritizeOfficialFirst(m.questionIds.map(id => qMap.get(id)).filter(Boolean));
      if (!qs.length) return;
      startExamSession({
        id: m.id,
        title: m.title,
        isMock: true,
        isMath: true,
        mode: "dojo",
        showTimer: true,
        questions: qs,
        relaunch: () => startMathMock(mockId)
      });
    }

    function startAllMathSheetsMixed() {
      if (typeof MATH_QUESTIONS === "undefined") return;
      const pool = MATH_QUESTIONS.filter(q => q.lec !== "math-rev");
      const picked = prioritizeOfficialFirst(shuffle(pool).slice(0, 15));
      startExamSession({
        id: "math-mixed",
        title: "Mixed Mathematics Practice (Sheets 1–10)",
        isMock: true,
        isMath: true,
        mode: "dojo",
        showTimer: true,
        questions: picked,
        relaunch: () => startAllMathSheetsMixed()
      });
    }

    function openMathFormulaSheet() {
      const body = document.getElementById("formula-sheet-body");
      if (body && typeof MATH_FORMULA_SECTIONS !== "undefined" && !body.dataset.rendered) {
        body.innerHTML = MATH_FORMULA_SECTIONS.map(sec => `
          <div class="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-display text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(sec.title)}</h2>
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300">${escapeHtml(sec.badge)}</span>
            </div>
            <div class="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              ${sec.items.map(it => `
                <div class="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span class="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">${escapeHtml(it.label)}</span>
                  <div class="text-xs sm:text-sm text-slate-900 dark:text-white overflow-x-auto">$$${it.tex}$$</div>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("");
        body.dataset.rendered = "1";
        renderMathInto(body);
      }
      openModal("modal-formula-sheet");
    }

    // =========================================================================
    // ORGANIC CHEMISTRY 1 (PMC102) — VIEWS, SESSIONS, VIDEOS & REFERENCE SHEETS
    // =========================================================================
    let organicLectureFilter = "all";

    function openOrganicHub() {
      renderOrganicHub();
      updateSidebarWidgets();
      switchView("org-hub");
    }

    function openOrganicFolder(viewName) {
      if (viewName === "org-lectures") {
        renderOrganicLectures();
        switchView("org-lectures");
      } else if (viewName === "org-oral") {
        renderOrganicOral();
        switchView("org-oral");
      } else if (viewName === "org-mocks") {
        renderOrganicMocks();
        switchView("org-mocks");
      } else if (viewName === "org-videos") {
        closeOrganicVideoPlayer(true);
        renderOrganicVideos();
        switchView("org-videos");
      }
    }

    function renderOrganicHub() {
      const grid = document.getElementById("org-hub-grid");
      if (!grid || typeof ORGANIC_QUESTIONS === "undefined") return;
      const lectureQs = ORGANIC_QUESTIONS.filter(q => q.lec !== "org-oral");
      const oralQs = ORGANIC_QUESTIONS.filter(q => q.lec === "org-oral");
      const solved = list => list.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const lecturePct = lectureQs.length ? Math.round(solved(lectureQs) / lectureQs.length * 100) : 0;
      const oralPct = oralQs.length ? Math.round(solved(oralQs) / oralQs.length * 100) : 0;
      const unitCount = typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS.filter(u => u.id !== "org-oral").length : 7;
      const mockCount = typeof ORGANIC_MOCKS !== "undefined" ? ORGANIC_MOCKS.length : 6;
      const playlistCount = typeof ORGANIC_VIDEOS !== "undefined" ? ORGANIC_VIDEOS.length : 7;
      const videoCount = typeof ORGANIC_VIDEOS !== "undefined" ? ORGANIC_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 0;
      const mockRuns = (records.mockHistory || []).filter(m => String(m.id || "").startsWith("org-mock-"));
      const bestMock = mockRuns.length ? `${Math.max(...mockRuns.map(m => Number(m.pct) || 0))}%` : "—";
      const cards = [
        { view: "org-lectures", icon: "⚛️", title: "Lectures 1–12", sub: `${unitCount} active-syllabus units with MCQs, matching, structures and notebook mechanisms.`, badge: `${lectureQs.length} Questions · ${unitCount} Units`, footer: `${solved(lectureQs)}/${lectureQs.length} solved`, pct: lecturePct, color: "violet" },
        { view: "org-oral", icon: "🎯", title: "Final & Oral Bank", sub: "Focused revision decks for common names, 1-step conversions, mechanisms & oral training.", badge: `${oralQs.length} Final & Oral Questions`, footer: `${solved(oralQs)}/${oralQs.length} solved`, pct: oralPct, color: "fuchsia" },
        { view: "org-mocks", icon: "📝", title: "Organic Mock Exams", sub: "Three full 75-question Written Final papers, deep Lect 1–6 / 7–12 mocks & Oral simulator.", badge: `${mockCount} Full Exam Papers`, footer: `${mockRuns.length} runs · Best ${bestMock}`, pct: null, color: "emerald" },
        { view: "org-videos", icon: "▶", title: "Organic Video Library", sub: "The Organic Chemistry Tutor plus Prof. Bassem's recommended SN1/SN2 3D animations.", badge: `${videoCount} Verified Videos`, footer: `${playlistCount} lecture playlists`, pct: null, color: "rose" }
      ];
      const colors = {
        violet: "border-t-violet-500 bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300",
        fuchsia: "border-t-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300",
        emerald: "border-t-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
        rose: "border-t-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
      };
      grid.innerHTML = cards.map(c => `
        <button type="button" onclick="openOrganicFolder('${c.view}')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] ${colors[c.color].split(" ")[0]} flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-3">
              <span class="w-11 h-11 rounded-2xl ${colors[c.color].split(" ").slice(1).join(" ")} flex items-center justify-center text-xl">${c.icon}</span>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${colors[c.color].split(" ").slice(1).join(" ")}">${escapeHtml(c.badge)}</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">${escapeHtml(c.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(c.sub)}</p>
            </div>
          </div>
          <div class="space-y-2.5">
            ${c.pct !== null ? `<div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${escapeHtml(c.footer)}</span><span>${c.pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-violet-500" style="width:${c.pct}%"></div></div></div>` : `<div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">${escapeHtml(c.footer)}</div>`}
            <div class="flex items-center justify-between text-xs font-bold text-violet-600 dark:text-violet-400"><span>Open ${escapeHtml(c.title)}</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `).join("");
    }

    function setOrganicLectureFilter(f) {
      organicLectureFilter = ["all", "objective", "org"].includes(f) ? f : "all";
      renderOrganicLectures();
    }

    function renderOrganicLectures() {
      const grid = document.getElementById("org-lectures-grid");
      const bar = document.getElementById("org-lectures-filter-bar");
      if (!grid || typeof ORGANIC_UNITS === "undefined") return;
      const units = ORGANIC_UNITS.filter(u => u.id !== "org-oral");
      const lectureQs = ORGANIC_QUESTIONS.filter(q => q.lec !== "org-oral");
      const filters = [
        ["all", `All (${lectureQs.length})`],
        ["objective", `MCQs & Matching (${lectureQs.filter(q => q.type === "mcq" || q.type === "match").length})`],
        ["org", `Mechanisms & Structures (${lectureQs.filter(q => q.type === "org").length})`]
      ];
      if (bar) {
        bar.innerHTML = filters.map(([id, label]) => `<button type="button" onclick="setOrganicLectureFilter('${id}')" class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${organicLectureFilter === id ? "bg-violet-600 border-violet-600 text-white shadow-sm" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400"}">${label}</button>`).join("");
      }
      grid.innerHTML = units.map(u => {
        const allQs = ORGANIC_QUESTIONS.filter(q => q.lec === u.id);
        const qs = organicLectureFilter === "objective"
          ? allQs.filter(q => q.type === "mcq" || q.type === "match")
          : organicLectureFilter === "org"
            ? allQs.filter(q => q.type === "org")
            : allQs;
        const solvedCnt = allQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
        const offCnt = allQs.filter(q => isOfficialQuestion(q)).length;
        const aiCnt = allQs.length - offCnt;
        const pct = allQs.length ? Math.round(solvedCnt / allQs.length * 100) : 0;
        const hasVideo = typeof ORGANIC_VIDEOS !== "undefined" && ORGANIC_VIDEOS.some(g => g.unitId === u.id);
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-violet-400/80">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-11 h-11 rounded-2xl bg-violet-50 dark:bg-violet-500/15 flex items-center justify-center text-xl shrink-0">${u.icon}</span>
                  <div class="min-w-0"><span class="text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">${escapeHtml(u.code)}</span><h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(u.title)}</h3></div>
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">${escapeHtml(u.subtitle)}</p>
            </div>
            <div class="space-y-3">
              <div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${solvedCnt}/${allQs.length} solved · ${offCnt} Official · ${aiCnt} AI Gen</span><span class="tabular-nums">${pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-violet-500" style="width:${pct}%"></div></div></div>
              <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                ${hasVideo ? `<button type="button" onclick="openOrganicFolder('org-videos'); openOrganicVideo('${u.id}', 0)" class="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold">▶ Video</button>` : `<span></span>`}
                <button type="button" onclick="startOrganicUnit('${u.id}', '${organicLectureFilter}')" ${qs.length ? "" : "disabled"} class="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-xs font-bold shadow-sm">Start Practice →</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function getOrganicOralDecks() {
      if (typeof ORGANIC_QUESTIONS === "undefined") return [];
      const allOrg = ORGANIC_QUESTIONS;
      const oralPool = allOrg.filter(q => q.lec === "org-oral");
      return [
        {
          id: "oral-common",
          icon: "🏷️",
          badge: "Written & Oral",
          title: "Common Names & Nomenclature",
          desc: "All 16 required common names (incl. o/m/p-cresol), IUPAC naming, and skeletal structure drawing.",
          questions: oralPool.filter(q => /common name|cresol|iupac|nomenclature|draw |name the |structure of|chloropentan|anisole|aniline|acetophenone|acetanilide|toluene|phenol|benzaldehyde|benzoic/i.test(q.prompt + " " + (q.slide || "")))
        },
        {
          id: "oral-conversions",
          icon: "🔁",
          badge: "Written Final",
          title: "1-Step Conversions & Complete Equations",
          desc: "High-yield single-reagent conversions across alkanes, alkenes, alkynes, benzene, alcohols & Aspirin.",
          questions: oralPool.filter(q => /convert|conversion|complete|reagent|equation|aspirin|kolbe|lindlar|→|->|gives|yields|product/i.test(q.prompt + " " + (q.slide || "")) && !/scientist|named rule/i.test(q.prompt + " " + (q.slide || "")))
        },
        {
          id: "oral-mechanisms",
          icon: "⚙️",
          badge: "Guaranteed",
          title: "Core Exam Mechanisms",
          desc: "All 6 Written Final mechanisms (E1 dehydration, HBr addition, Nitration, Halogenation, FC Alkylation & Acylation) plus Oral SN1/SN2/SN2Ar.",
          questions: allOrg.filter(q => /mechanism|electrophile|sigma complex|carbocation|backside attack|rate-determining|slow step/i.test(q.prompt + " " + (q.slide || "")))
        },
        {
          id: "oral-aromaticity",
          icon: "⬡",
          badge: "Written & Oral",
          title: "Aromaticity & Directing Groups",
          desc: "Hückel's 4n+2 rule (Aromatic / Anti-Aromatic / Non-Aromatic) and ortho/para vs meta directors.",
          questions: allOrg.filter(q => (q.lec === "org-5" || q.lec === "org-6" || q.lec === "org-7" || q.lec === "org-oral") && /aromatic|hückel|huckel|director|activator|deactivator|cyclobutadiene|cyclooctatetraene|cyclopentadienyl|tropylium/i.test(q.prompt + " " + (q.slide || "")))
        },
        {
          id: "oral-scientists",
          icon: "🧪",
          badge: "Written Final",
          title: "8 Scientists & Named Rules",
          desc: "Saytzeff, Markovnikov, Kharasch, Lindlar, Friedel-Crafts, Williamson, Kolbe & Grignard equations.",
          questions: allOrg.filter(q => /scientist|named rule|saytzeff|zaitsev|markovnikov|kharasch|lindlar|friedel|williamson|grignard|kolbe/i.test(q.prompt + " " + (q.explanation || "") + " " + (q.slide || "")))
        },
        {
          id: "oral-sheet",
          icon: "🎤",
          badge: "Oral Exam",
          title: "Official Oral Training Sheet",
          desc: "SN2 reactivity ranking, True/False checks, complete equations, and oral rapid-fire drills.",
          questions: allOrg.filter(q => q.examWeight === "Oral Exam" || q.lec === "org-oral")
        }
      ].filter(d => d.questions.length > 0);
    }

    function startOrganicOralDeck(deckId) {
      const deck = getOrganicOralDecks().find(d => d.id === deckId);
      if (!deck || !deck.questions.length) { showToast("No questions in this deck yet."); return; }
      const seen = new Set();
      const uniqueQs = deck.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
      startExamSession({
        id: deck.id,
        title: `Organic · ${deck.title}`,
        isMock: false,
        isOrganic: true,
        mode: "dojo",
        showTimer: false,
        questions: prepareOrganicQuestions(uniqueQs),
        startIdx: 0,
        relaunch: () => startOrganicOralDeck(deckId)
      });
    }

    function renderOrganicOral() {
      const box = document.getElementById("org-oral-container");
      if (!box || typeof ORGANIC_QUESTIONS === "undefined") return;
      const oralQs = ORGANIC_QUESTIONS.filter(q => q.lec === "org-oral");
      const solvedCnt = oralQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const pct = oralQs.length ? Math.round(solvedCnt / oralQs.length * 100) : 0;
      const decks = getOrganicOralDecks();

      box.innerHTML = `
        <div class="p-5 rounded-3xl rd-card border-t-[3px] border-t-fuchsia-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h2 class="font-display text-base font-extrabold text-slate-900 dark:text-white">Focused Revision &amp; Oral Decks</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Pick a topic deck below for clean, distraction-free Dojo practice — or launch the complete bank above.</p>
          </div>
          <div class="shrink-0 text-right">
            <div class="text-xs font-extrabold text-fuchsia-600 dark:text-fuchsia-300 tabular-nums">${solvedCnt} / ${oralQs.length} oral bank solved (${pct}%)</div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${decks.map(d => {
          const seen = new Set();
          const qs = d.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
          const done = qs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
          const dpct = qs.length ? Math.round((done / qs.length) * 100) : 0;
          return `
            <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-fuchsia-400/80">
              <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-11 h-11 rounded-2xl bg-fuchsia-50 dark:bg-fuchsia-500/15 flex items-center justify-center text-xl shrink-0">${d.icon}</span>
                    <div class="min-w-0">
                      <span class="text-[10px] font-bold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-300">${escapeHtml(d.badge)}</span>
                      <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(d.title)}</h3>
                    </div>
                  </div>
                  <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${escapeHtml(d.desc)}</p>
              </div>
              <div class="space-y-3">
                <div class="space-y-1">
                  <div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${done}/${qs.length} solved</span><span class="tabular-nums">${dpct}%</span></div>
                  <div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-fuchsia-500" style="width:${dpct}%"></div></div>
                </div>
                <div class="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button type="button" onclick="startOrganicOralDeck('${d.id}')" class="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm">Start Deck →</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}</div>
      `;
    }

    function renderOrganicMocks() {
      const grid = document.getElementById("org-mocks-grid");
      if (!grid || typeof ORGANIC_MOCKS === "undefined") return;
      grid.innerHTML = ORGANIC_MOCKS.map((m, i) => {
        const runs = (records.mockHistory || []).filter(h => h.id === m.id);
        const best = runs.length ? Math.max(...runs.map(r => Number(r.pct) || 0)) : null;
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-violet-500 flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">Organic Mock ${i + 1}</span>${best !== null ? `<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">~${m.timeMin} min</span>`}</div>
              <div><h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(m.title)}</h3><p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(m.subtitle)}</p></div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><span class="text-xs font-semibold text-slate-500 dark:text-slate-400">📝 ${m.questionIds.length} questions</span><button type="button" onclick="startOrganicMock('${m.id}')" class="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm">Start Mock →</button></div>
          </div>
        `;
      }).join("");
    }

    function renderOrganicVideos() {
      const grid = document.getElementById("org-videos-grid");
      if (!grid || typeof ORGANIC_VIDEOS === "undefined") return;
      grid.innerHTML = ORGANIC_VIDEOS.map(g => `
        <div class="p-5 rounded-3xl rd-card flex flex-col justify-between gap-4 border-t-[3px] border-t-violet-400">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-violet-50 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">${escapeHtml(g.code)}</span><span class="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">${g.videos.length} lessons</span></div>
            <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(g.title)}</h3>
            <div class="space-y-1.5">${g.videos.map((v, vi) => `
              <button type="button" onclick="openOrganicVideo('${g.unitId}', ${vi})" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.04] hover:border-violet-400 hover:bg-violet-50/50 dark:hover:bg-violet-500/10 transition-colors flex items-center justify-between gap-2.5">
                <span class="flex items-center gap-2 min-w-0"><span class="w-6 h-6 rounded-lg bg-violet-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">▶</span><span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(v.title)}</span></span>
                <span class="text-[10px] font-semibold text-slate-400 shrink-0 hidden lg:inline">${escapeHtml(v.channel)}</span>
              </button>
            `).join("")}</div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><button type="button" onclick="startOrganicUnit('${g.unitId}')" class="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline">Practice this unit →</button><button type="button" onclick="openOrganicVideo('${g.unitId}', 0)" class="px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold">▶ Watch First</button></div>
        </div>
      `).join("");
    }

    function openOrganicVideo(unitId, vidIdx = 0) {
      if (typeof ORGANIC_VIDEOS === "undefined") return;
      const group = ORGANIC_VIDEOS.find(g => g.unitId === unitId);
      if (!group || !group.videos.length) return;
      const idx = Math.max(0, Math.min(group.videos.length - 1, Number(vidIdx) || 0));
      const v = group.videos[idx];
      const wrap = document.getElementById("org-video-player-wrap");
      const iframe = document.getElementById("org-vid-iframe");
      const badge = document.getElementById("org-vid-unit-badge");
      const channel = document.getElementById("org-vid-channel-badge");
      const title = document.getElementById("org-vid-player-title");
      const link = document.getElementById("org-vid-yt-link");
      const switcher = document.getElementById("org-vid-switcher");
      if (badge) badge.textContent = group.code.replace(" Videos", "");
      if (channel) channel.textContent = `▶ ${v.channel}`;
      if (title) title.textContent = v.title;
      if (link) link.href = `https://www.youtube.com/watch?v=${v.id}`;
      if (iframe) iframe.src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&autoplay=1`;
      if (switcher) switcher.innerHTML = group.videos.map((item, i) => `<button type="button" onclick="openOrganicVideo('${unitId}', ${i})" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${i === idx ? "bg-violet-600 border-violet-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400"}">▶ ${escapeHtml(item.title)}</button>`).join("");
      wrap?.classList.remove("hidden");
      window.PharmaCloud?.trackVideoPlay?.(`org_${unitId}_${v.id}`);
      wrap?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function closeOrganicVideoPlayer(silent = false) {
      const wrap = document.getElementById("org-video-player-wrap");
      const iframe = document.getElementById("org-vid-iframe");
      if (iframe) iframe.src = "";
      if (wrap) wrap.classList.add("hidden");
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function prepareOrganicQuestions(questions, shuffleWithinTiers = false) {
      return prioritizeOfficialFirst(questions, shuffleWithinTiers).map(q => {
        const copy = JSON.parse(JSON.stringify(q));
        if (copy.type === "match") {
          copy.shuffledOptions = shuffle([...(copy.pairs || []).map(p => p.match), ...(copy.distractors || [])]);
        }
        return copy;
      });
    }

    function startOrganicUnit(unitId, filterMode = "all", startIdx = 0) {
      if (typeof ORGANIC_QUESTIONS === "undefined") return;
      const unit = ORGANIC_UNITS.find(u => u.id === unitId);
      let qs = ORGANIC_QUESTIONS.filter(q => q.lec === unitId);
      if (filterMode === "objective" || filterMode === "mcq") qs = qs.filter(q => q.type === "mcq" || q.type === "match");
      if (filterMode === "org") qs = qs.filter(q => q.type === "org");
      if (!qs.length) { showToast("No Organic questions match this filter."); return; }
      startExamSession({
        id: unitId,
        title: unit ? `${unit.code} — ${unit.title}` : "PMC102 Organic Chemistry",
        isMock: false,
        isOrganic: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareOrganicQuestions(qs),
        startIdx,
        relaunch: () => startOrganicUnit(unitId, filterMode, startIdx)
      });
    }

    function startOrganicMock(mockId) {
      if (typeof ORGANIC_MOCKS === "undefined") return;
      const mock = ORGANIC_MOCKS.find(m => m.id === mockId);
      if (!mock) return;
      const qMap = new Map(ORGANIC_QUESTIONS.map(q => [q.id, q]));
      const qs = mock.questionIds.map(id => qMap.get(id)).filter(Boolean);
      if (!qs.length) return;
      startExamSession({ id: mock.id, title: mock.title, isMock: true, isOrganic: true, mode: "dojo", showTimer: true, questions: prepareOrganicQuestions(qs), relaunch: () => startOrganicMock(mockId) });
    }

    function startOrganicRandomDrill() {
      if (typeof ORGANIC_QUESTIONS === "undefined") return;
      const picked = shuffle(ORGANIC_QUESTIONS).slice(0, 15);
      startExamSession({ id: "org-random-15", title: "PMC102 Random 15 Drill", isMock: true, isOrganic: true, mode: "dojo", showTimer: true, questions: prepareOrganicQuestions(picked), relaunch: () => startOrganicRandomDrill() });
    }

    function openOrganicCheatSheet(tabName = "se") {
      renderOrganicCheatSheet(tabName);
      openModal("modal-org-sheets");
    }

    function renderOrganicCheatSheet(tabName = "se") {
      const body = document.getElementById("org-sheets-body");
      if (!body || typeof ORGANIC_CHEAT_SHEETS === "undefined") return;
      const tab = ["se", "reagents", "directors", "aromaticity", "common"].includes(tabName) ? tabName : "se";
      document.querySelectorAll("[data-org-sheet-tab]").forEach(btn => {
        const active = btn.dataset.orgSheetTab === tab;
        btn.setAttribute("aria-selected", String(active));
        btn.className = `px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${active ? "bg-violet-600 border-violet-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400"}`;
      });

      if (tab === "se") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Every Benzene Electrophilic Substitution reaction — Reagent, Electrophile &amp; Product at a glance.</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${ORGANIC_CHEAT_SHEETS.seTable.map(r => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center text-xs">
                  <div class="font-extrabold text-slate-900 dark:text-white">${escapeHtml(r.reaction)}</div>
                  <div class="text-slate-700 dark:text-slate-200 overflow-x-auto">$$${r.reagent}$$</div>
                  <div class="text-violet-700 dark:text-violet-300 font-semibold overflow-x-auto">$$${r.electrophile}$$</div>
                  <div class="text-slate-700 dark:text-slate-200 font-bold">→ ${escapeHtml(r.product)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "reagents") {
        body.innerHTML = `
          <div class="space-y-2.5">
            <p class="text-xs text-slate-500 dark:text-slate-400">Quick reagent lookup — scan left to right.</p>
            <div class="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${ORGANIC_CHEAT_SHEETS.reagents.map(r => `
                <div class="px-4 py-2.5 bg-white dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-xs">
                  <div class="sm:w-52 shrink-0 font-extrabold text-violet-700 dark:text-violet-300">${r.num}. ${escapeHtml(r.reagent)}</div>
                  <div class="text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(r.role)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "directors") {
        const palette = {
          emerald: { box: "border-emerald-300/80 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/10", title: "text-emerald-800 dark:text-emerald-300", pill: "bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-500/30" },
          rose: { box: "border-rose-300/80 dark:border-rose-500/30 bg-rose-50/50 dark:bg-rose-500/10", title: "text-rose-800 dark:text-rose-300", pill: "bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-500/30" },
          amber: { box: "border-amber-300/80 dark:border-amber-500/30 bg-amber-50/50 dark:bg-amber-500/10", title: "text-amber-800 dark:text-amber-300", pill: "bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-500/30" }
        };
        body.innerHTML = `<div class="space-y-3.5">${ORGANIC_CHEAT_SHEETS.directors.map(group => {
          const p = palette[group.color] || palette.amber;
          return `
            <div class="p-4 rounded-2xl border ${p.box} space-y-2.5">
              <div>
                <h2 class="font-display text-sm font-extrabold ${p.title}">${escapeHtml(group.group)}</h2>
                <p class="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">${escapeHtml(group.mechanism)}</p>
              </div>
              <div class="flex flex-wrap gap-2">
                ${group.items.map(item => `
                  <div class="px-3 py-1.5 rounded-xl border ${p.pill} text-xs flex items-center gap-2">
                    <span class="font-extrabold text-slate-900 dark:text-white">${escapeHtml(item.formula)}</span>
                    <span class="text-slate-600 dark:text-slate-300 font-semibold">${escapeHtml(item.name)}</span>
                    <span class="text-[10px] text-slate-400">(${escapeHtml(item.strength)})</span>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}</div>`;
      } else if (tab === "aromaticity") {
        const cols = [
          { key: "Aromatic", label: "Aromatic (4n + 2 πe)", cls: "border-emerald-300/80 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-500/10", h: "text-emerald-700 dark:text-emerald-300" },
          { key: "Non-Aromatic", label: "Non-Aromatic (sp3 or non-planar)", cls: "border-amber-300/80 dark:border-amber-500/30 bg-amber-50/40 dark:bg-amber-500/10", h: "text-amber-700 dark:text-amber-300" },
          { key: "Anti-Aromatic", label: "Anti-Aromatic (4n πe)", cls: "border-rose-300/80 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-500/10", h: "text-rose-700 dark:text-rose-300" }
        ];
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Check cyclic, planar &amp; fully conjugated first — then apply Hückel's rule (4n + 2 = 2, 6, 10…).</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${cols.map(c => `
                <div class="p-3.5 rounded-2xl border ${c.cls} space-y-2.5">
                  <h2 class="font-display text-xs font-extrabold uppercase tracking-wider ${c.h}">${c.label}</h2>
                  <div class="space-y-2">
                    ${ORGANIC_CHEAT_SHEETS.aromaticity.filter(x => x.status === c.key).map(item => `
                      <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1">
                        <div class="flex items-center justify-between gap-2 text-xs">
                          <span class="font-bold text-slate-900 dark:text-white">${escapeHtml(item.name)}</span>
                          <span class="text-[10.5px] font-extrabold text-violet-600 dark:text-violet-300 shrink-0">${escapeHtml(item.pi)}</span>
                        </div>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">${escapeHtml(item.reason)}</p>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div class="space-y-5">
            <section class="space-y-2.5">
              <h2 class="font-display text-sm font-extrabold text-slate-900 dark:text-white">16 Common Names</h2>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                ${ORGANIC_CHEAT_SHEETS.commonNames.map(item => `
                  <div class="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center">
                    <div class="text-xs font-extrabold text-violet-700 dark:text-violet-300">${escapeHtml(item.name)}</div>
                    <div class="text-[10.5px] text-slate-400 truncate">${escapeHtml(item.iupac)}</div>
                    ${renderOrganicMoleculesHTML(item.smiles, null, "", true)}
                  </div>
                `).join("")}
              </div>
            </section>
            <section class="space-y-2.5">
              <h2 class="font-display text-sm font-extrabold text-slate-900 dark:text-white">8 Scientists &amp; Named Rules</h2>
              <div class="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                ${ORGANIC_CHEAT_SHEETS.scientists.map(s => `
                  <div class="p-3 bg-white dark:bg-slate-900/50 space-y-1 text-xs">
                    <div class="font-extrabold text-violet-700 dark:text-violet-300">${escapeHtml(s.name)}</div>
                    <div class="text-slate-600 dark:text-slate-300">${escapeHtml(s.rule)}</div>
                    <div class="pt-1 text-slate-900 dark:text-white overflow-x-auto">$$${s.eq}$$</div>
                  </div>
                `).join("")}
              </div>
            </section>
          </div>
        `;
      }
      renderMathInto(body);
      hydrateSmilesSvgs(body);
    }

    // =========================================================================
    // 8C. ANALYTICAL CHEMISTRY 1 (PMCc101) — HUB, LECTURES, SCHEMES, MOCKS & VIDEOS
    // =========================================================================
    let analyticalLectureFilter = "all";

    function openAnalyticalHub() {
      renderAnalyticalHub();
      switchView("ana-hub");
    }

    function openAnalyticalFolder(viewName) {
      if (viewName === "ana-lectures") { renderAnalyticalLectures(); switchView("ana-lectures"); }
      else if (viewName === "ana-schemes") { renderAnalyticalSchemes(); switchView("ana-schemes"); }
      else if (viewName === "ana-mocks") { renderAnalyticalMocks(); switchView("ana-mocks"); }
      else if (viewName === "ana-videos") { renderAnalyticalVideos(); switchView("ana-videos"); }
      else { openAnalyticalHub(); }
    }

    function renderAnalyticalHub() {
      const grid = document.getElementById("ana-hub-grid");
      if (!grid || typeof ANALYTICAL_QUESTIONS === "undefined") return;
      const allQs = ANALYTICAL_QUESTIONS;
      const officialQs = allQs.filter(q => isOfficialQuestion(q));
      const solved = list => list.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const allPct = allQs.length ? Math.round((solved(allQs) / allQs.length) * 100) : 0;
      const offPct = officialQs.length ? Math.round((solved(officialQs) / officialQs.length) * 100) : 0;
      const unitCount = typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS.length : 8;
      const mockCount = typeof ANALYTICAL_MOCKS !== "undefined" ? ANALYTICAL_MOCKS.length : 6;
      const playlistCount = typeof ANALYTICAL_VIDEOS !== "undefined" ? ANALYTICAL_VIDEOS.length : 8;
      const videoCount = typeof ANALYTICAL_VIDEOS !== "undefined" ? ANALYTICAL_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 0;
      const mockRuns = (records.mockHistory || []).filter(m => String(m.id || "").startsWith("ana-mock-"));
      const bestMock = mockRuns.length ? `${Math.max(...mockRuns.map(m => Number(m.pct) || 0))}%` : "—";
      const cards = [
        { view: "ana-lectures", icon: "🧪", title: "Lectures 1–12", sub: `${unitCount} lecture units with Official in-lecture questions first, followed by AI Gen drills.`, badge: `${allQs.length} Questions · ${unitCount} Units`, footer: `${solved(allQs)}/${allQs.length} solved`, pct: allPct, color: "cyan" },
        { view: "ana-schemes", icon: "🔬", title: "Schemes & Oral Bank", sub: "Focused topic decks for separations, precipitate colors, named tests, Give-Reason & Official Qs.", badge: `${officialQs.length} Official Qs · 6 Decks`, footer: `${solved(officialQs)}/${officialQs.length} official solved`, pct: offPct, color: "teal" },
        { view: "ana-mocks", icon: "📝", title: "Analytical Mock Exams", sub: "Three full 75-question Written Final papers, General & Qualitative mocks & Oral Simulator.", badge: `${mockCount} Full Exam Papers`, footer: `${mockRuns.length} runs · Best ${bestMock}`, pct: null, color: "emerald" },
        { view: "ana-videos", icon: "▶", title: "Analytical Video Library", sub: "The Organic Chemistry Tutor plus Dr. Manar's official slide lab demonstrations.", badge: `${videoCount} Verified Videos`, footer: `${playlistCount} lecture playlists`, pct: null, color: "rose" }
      ];
      const colors = {
        cyan: "border-t-cyan-500 bg-cyan-50 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
        teal: "border-t-teal-500 bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300",
        emerald: "border-t-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
        rose: "border-t-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
      };
      grid.innerHTML = cards.map(c => `
        <button type="button" onclick="openAnalyticalFolder('${c.view}')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] ${colors[c.color].split(" ")[0]} flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-3">
              <span class="w-11 h-11 rounded-2xl ${colors[c.color].split(" ").slice(1).join(" ")} flex items-center justify-center text-xl">${c.icon}</span>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${colors[c.color].split(" ").slice(1).join(" ")}">${escapeHtml(c.badge)}</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">${escapeHtml(c.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(c.sub)}</p>
            </div>
          </div>
          <div class="space-y-2.5">
            ${c.pct !== null ? `<div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${escapeHtml(c.footer)}</span><span>${c.pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-cyan-500" style="width:${c.pct}%"></div></div></div>` : `<div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">${escapeHtml(c.footer)}</div>`}
            <div class="flex items-center justify-between text-xs font-bold text-cyan-600 dark:text-cyan-400"><span>Open ${escapeHtml(c.title)}</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `).join("");
    }

    function setAnalyticalLectureFilter(f) {
      analyticalLectureFilter = ["all", "objective", "ana"].includes(f) ? f : "all";
      renderAnalyticalLectures();
    }

    function renderAnalyticalLectures() {
      const grid = document.getElementById("ana-lectures-grid");
      const bar = document.getElementById("ana-lectures-filter-bar");
      if (!grid || typeof ANALYTICAL_UNITS === "undefined" || typeof ANALYTICAL_QUESTIONS === "undefined") return;
      const allQsTotal = ANALYTICAL_QUESTIONS;
      const filters = [
        ["all", `All (${allQsTotal.length})`],
        ["objective", `MCQs & Matching (${allQsTotal.filter(q => q.type === "mcq" || q.type === "match").length})`],
        ["ana", `Calculations & Schemes (${allQsTotal.filter(q => q.type === "ana").length})`]
      ];
      if (bar) {
        bar.innerHTML = filters.map(([id, label]) => `<button type="button" onclick="setAnalyticalLectureFilter('${id}')" class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${analyticalLectureFilter === id ? "bg-cyan-600 border-cyan-600 text-white shadow-sm" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-400"}">${label}</button>`).join("");
      }
      grid.innerHTML = ANALYTICAL_UNITS.map(u => {
        const allQs = ANALYTICAL_QUESTIONS.filter(q => q.lec === u.id);
        const qs = analyticalLectureFilter === "objective"
          ? allQs.filter(q => q.type === "mcq" || q.type === "match")
          : analyticalLectureFilter === "ana"
            ? allQs.filter(q => q.type === "ana")
            : allQs;
        const solvedCnt = allQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
        const offCnt = allQs.filter(q => isOfficialQuestion(q)).length;
        const aiCnt = allQs.length - offCnt;
        const pct = allQs.length ? Math.round((solvedCnt / allQs.length) * 100) : 0;
        const hasVideo = typeof ANALYTICAL_VIDEOS !== "undefined" && ANALYTICAL_VIDEOS.some(g => g.unitId === u.id);
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-cyan-400/80">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-11 h-11 rounded-2xl bg-cyan-50 dark:bg-cyan-500/15 flex items-center justify-center text-xl shrink-0">${u.icon}</span>
                  <div class="min-w-0"><span class="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">${escapeHtml(u.code)}</span><h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(u.title)}</h3></div>
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">${escapeHtml(u.subtitle)}</p>
            </div>
            <div class="space-y-3">
              <div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${solvedCnt}/${allQs.length} solved · ${offCnt} Official · ${aiCnt} AI Gen</span><span class="tabular-nums">${pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-cyan-500" style="width:${pct}%"></div></div></div>
              <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                ${hasVideo ? `<button type="button" onclick="openAnalyticalFolder('ana-videos'); openAnalyticalVideo('${u.id}', 0)" class="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold">▶ Video</button>` : `<span></span>`}
                <button type="button" onclick="startAnalyticalUnit('${u.id}', '${analyticalLectureFilter}')" ${qs.length ? "" : "disabled"} class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-40 text-white text-xs font-bold shadow-sm">Start Practice →</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function getAnalyticalSchemeDecks() {
      if (typeof ANALYTICAL_QUESTIONS === "undefined") return [];
      const all = ANALYTICAL_QUESTIONS;
      return [
        {
          id: "ana-official-all",
          icon: "⭐",
          badge: "Official First",
          title: "All Official In-Lecture Practice Qs",
          desc: "Every official end-of-lecture practice question, worked example, and Give-Reason problem from Lectures 1–12.",
          questions: all.filter(q => isOfficialQuestion(q))
        },
        {
          id: "ana-calc",
          icon: "⚖️",
          badge: "Lectures 1–5",
          title: "Stoichiometry, Equilibrium & pH Calculations",
          desc: "Moles, percent composition, limiting reagent, percent yield, Kc, Ksp, Le Châtelier, pH, and redox.",
          questions: all.filter(q => (q.lec === "ana-2" || q.lec === "ana-3") && (q.type === "ana" || /mole|limiting|yield|percent|molar|equilibrium|kc|ksp|ph|redox|oxidiz/i.test(q.prompt)))
        },
        {
          id: "ana-separations",
          icon: "🧪",
          badge: "Written & Oral",
          title: "Anion & Cation Mixture Separations",
          desc: "Step-by-step separation schemes for carbonate/bicarbonate, sulphur group, halides, nitrite/nitrate, cyanogens, P/As & Cation Groups I–VI.",
          questions: all.filter(q => /separat|mixture|distinguish|differentiate|filtrate|supernatant|residue/i.test(q.prompt + " " + (q.explanation || "")))
        },
        {
          id: "ana-colors",
          icon: "🎨",
          badge: "Written & Oral",
          title: "Precipitate Colors & Flame Tests",
          desc: "Identify anions and cations by precipitate color (AgCl, CdS, Cu2[Fe(CN)6], MnS, Prussian blue, etc.) and flame colors.",
          questions: all.filter(q => /color|colour|precipitate|ppt|flame|yellow|blue|brown|green|pink|red|violet|lilac|crimson|black|white/i.test(q.prompt))
        },
        {
          id: "ana-named",
          icon: "🔬",
          badge: "High Yield",
          title: "Named & Confirmatory Tests",
          desc: "Chromyl chloride, Brown ring, Sulphamic acid, Vogel's, Bettendorf's, Scheele's green, Gutzeit's, Rhodamine-B, Aluminon, DMG, Magneson & cobalt glass.",
          questions: all.filter(q => /chromyl|brown ring|sulphamic|sulfamic|vogel|prussian|turnbull|bettendorf|scheele|magnesia|molybdate|gutzeit|rhodamine|aluminon|bismuthate|dmg|dimethylglyoxime|magneson|uranyl|hexanitritocobaltate|cobalt blue glass/i.test(q.prompt + " " + (q.explanation || "")))
        },
        {
          id: "ana-why",
          icon: "💡",
          badge: "Give Reason",
          title: "Give-Reason & Common-Ion Effect",
          desc: "High-frequency 'Why?' questions: NH4Cl common-ion effect, Pb²⁺ in Groups I & II, HgS Ksp, amphoteric hydroxides & testing NH4⁺ on the original sample.",
          questions: all.filter(q => /why |reason|explain|common[- ]ion|ksp|amphoteric|original sample|suppress/i.test(q.prompt + " " + (q.explanation || "")))
        }
      ].filter(d => d.questions.length > 0);
    }

    function startAnalyticalSchemeDeck(deckId) {
      const deck = getAnalyticalSchemeDecks().find(d => d.id === deckId);
      if (!deck || !deck.questions.length) { showToast("No questions in this deck yet."); return; }
      const seen = new Set();
      const uniqueQs = deck.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
      startExamSession({
        id: deck.id,
        title: `Analytical · ${deck.title}`,
        isMock: false,
        isAnalytical: true,
        mode: "dojo",
        showTimer: false,
        questions: prepareAnalyticalQuestions(uniqueQs),
        startIdx: 0,
        relaunch: () => startAnalyticalSchemeDeck(deckId)
      });
    }

    function renderAnalyticalSchemes() {
      const box = document.getElementById("ana-schemes-container");
      if (!box || typeof ANALYTICAL_QUESTIONS === "undefined") return;
      const officialQs = ANALYTICAL_QUESTIONS.filter(q => isOfficialQuestion(q));
      const solvedCnt = officialQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const pct = officialQs.length ? Math.round((solvedCnt / officialQs.length) * 100) : 0;
      const decks = getAnalyticalSchemeDecks();

      box.innerHTML = `
        <div class="p-5 rounded-3xl rd-card border-t-[3px] border-t-cyan-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h2 class="font-display text-base font-extrabold text-slate-900 dark:text-white">Focused Qualitative &amp; Oral Decks</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Official in-lecture questions always appear first inside every deck, followed by AI-generated extra drills.</p>
          </div>
          <div class="shrink-0 text-right">
            <div class="text-xs font-extrabold text-cyan-600 dark:text-cyan-300 tabular-nums">${solvedCnt} / ${officialQs.length} official solved (${pct}%)</div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${decks.map(d => {
          const seen = new Set();
          const qs = d.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
          const done = qs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
          const offCnt = qs.filter(q => isOfficialQuestion(q)).length;
          const aiCnt = qs.length - offCnt;
          const dpct = qs.length ? Math.round((done / qs.length) * 100) : 0;
          return `
            <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-teal-400/80">
              <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-11 h-11 rounded-2xl bg-cyan-50 dark:bg-cyan-500/15 flex items-center justify-center text-xl shrink-0">${d.icon}</span>
                    <div class="min-w-0">
                      <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">${escapeHtml(d.badge)}</span>
                      <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(d.title)}</h3>
                    </div>
                  </div>
                  <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${escapeHtml(d.desc)}</p>
              </div>
              <div class="space-y-3">
                <div class="space-y-1">
                  <div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${done}/${qs.length} solved · ${offCnt} Official${aiCnt > 0 ? ` · ${aiCnt} AI Gen` : ""}</span><span class="tabular-nums">${dpct}%</span></div>
                  <div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-cyan-500" style="width:${dpct}%"></div></div>
                </div>
                <div class="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button type="button" onclick="startAnalyticalSchemeDeck('${d.id}')" class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-sm">Start Deck →</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}</div>
      `;
    }

    function renderAnalyticalMocks() {
      const grid = document.getElementById("ana-mocks-grid");
      if (!grid || typeof ANALYTICAL_MOCKS === "undefined") return;
      grid.innerHTML = ANALYTICAL_MOCKS.map((m, i) => {
        const runs = (records.mockHistory || []).filter(h => h.id === m.id);
        const best = runs.length ? Math.max(...runs.map(r => Number(r.pct) || 0)) : null;
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-cyan-500 flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">Analytical Mock ${i + 1}</span>${best !== null ? `<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">~${m.timeMin} min</span>`}</div>
              <div><h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(m.title)}</h3><p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(m.subtitle)}</p></div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><span class="text-xs font-semibold text-slate-500 dark:text-slate-400">📝 ${m.questionIds.length} questions</span><button type="button" onclick="startAnalyticalMock('${m.id}')" class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-sm">Start Mock →</button></div>
          </div>
        `;
      }).join("");
    }

    function renderAnalyticalVideos() {
      const grid = document.getElementById("ana-videos-grid");
      if (!grid || typeof ANALYTICAL_VIDEOS === "undefined") return;
      grid.innerHTML = ANALYTICAL_VIDEOS.map(g => `
        <div class="p-5 rounded-3xl rd-card flex flex-col justify-between gap-4 border-t-[3px] border-t-cyan-400">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">${escapeHtml(g.code)}</span><span class="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">${g.videos.length} lessons</span></div>
            <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(g.title)}</h3>
            <div class="space-y-1.5">${g.videos.map((v, vi) => `
              <button type="button" onclick="openAnalyticalVideo('${g.unitId}', ${vi})" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.04] hover:border-cyan-400 hover:bg-cyan-50/50 dark:hover:bg-cyan-500/10 transition-colors flex items-center justify-between gap-2.5">
                <span class="flex items-center gap-2 min-w-0"><span class="w-6 h-6 rounded-lg bg-cyan-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">▶</span><span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(v.title)}</span></span>
                <span class="text-[10px] font-semibold text-slate-400 shrink-0 hidden lg:inline">${escapeHtml(v.channel)}</span>
              </button>
            `).join("")}</div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><button type="button" onclick="startAnalyticalUnit('${g.unitId}')" class="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Practice this unit →</button><button type="button" onclick="openAnalyticalVideo('${g.unitId}', 0)" class="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold">▶ Watch First</button></div>
        </div>
      `).join("");
    }

    function openAnalyticalVideo(unitId, vidIdx = 0) {
      if (typeof ANALYTICAL_VIDEOS === "undefined") return;
      const group = ANALYTICAL_VIDEOS.find(g => g.unitId === unitId);
      if (!group || !group.videos.length) return;
      const idx = Math.max(0, Math.min(group.videos.length - 1, Number(vidIdx) || 0));
      const v = group.videos[idx];
      const wrap = document.getElementById("ana-video-player-wrap");
      const iframe = document.getElementById("ana-vid-iframe");
      const badge = document.getElementById("ana-vid-unit-badge");
      const channel = document.getElementById("ana-vid-channel-badge");
      const title = document.getElementById("ana-vid-player-title");
      const link = document.getElementById("ana-vid-yt-link");
      const switcher = document.getElementById("ana-vid-switcher");
      if (badge) badge.textContent = group.code.replace(" Videos", "");
      if (channel) channel.textContent = `▶ ${v.channel}`;
      if (title) title.textContent = v.title;
      if (link) link.href = `https://www.youtube.com/watch?v=${v.id}`;
      if (iframe) iframe.src = `https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`;
      if (switcher) {
        switcher.innerHTML = group.videos.map((item, i) => `
          <button type="button" onclick="openAnalyticalVideo('${group.unitId}', ${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${i === idx ? "bg-cyan-600 border-cyan-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-400"}">${i + 1}. ${escapeHtml(item.title)}</button>
        `).join("");
      }
      if (wrap) {
        wrap.classList.remove("hidden");
        wrap.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.PharmaCloud?.trackVideoPlay?.(`ana_${unitId}_${v.id}`);
    }

    function closeAnalyticalVideoPlayer(silent = false) {
      const wrap = document.getElementById("ana-video-player-wrap");
      const iframe = document.getElementById("ana-vid-iframe");
      if (iframe) iframe.src = "about:blank";
      if (wrap) wrap.classList.add("hidden");
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function prepareAnalyticalQuestions(questions, shuffleWithinTiers = false) {
      return prioritizeOfficialFirst(questions, shuffleWithinTiers).map(q => {
        const copy = JSON.parse(JSON.stringify(q));
        if (copy.type === "match") {
          copy.shuffledOptions = shuffle([...(copy.pairs || []).map(p => p.match), ...(copy.distractors || [])]);
        }
        return copy;
      });
    }

    function startAnalyticalUnit(unitId, filterMode = "all", startIdx = 0) {
      if (typeof ANALYTICAL_QUESTIONS === "undefined") return;
      const unit = ANALYTICAL_UNITS.find(u => u.id === unitId);
      let qs = ANALYTICAL_QUESTIONS.filter(q => q.lec === unitId);
      if (filterMode === "objective" || filterMode === "mcq") qs = qs.filter(q => q.type === "mcq" || q.type === "match");
      if (filterMode === "ana") qs = qs.filter(q => q.type === "ana");
      if (!qs.length) { showToast("No Analytical questions match this filter."); return; }
      startExamSession({
        id: unitId,
        title: unit ? `${unit.code} — ${unit.title}` : "PMCc101 Analytical Chemistry",
        isMock: false,
        isAnalytical: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareAnalyticalQuestions(qs),
        startIdx,
        relaunch: () => startAnalyticalUnit(unitId, filterMode, startIdx)
      });
    }

    function startAnalyticalMock(mockId) {
      if (typeof ANALYTICAL_MOCKS === "undefined") return;
      const mock = ANALYTICAL_MOCKS.find(m => m.id === mockId);
      if (!mock) return;
      const qMap = new Map(ANALYTICAL_QUESTIONS.map(q => [q.id, q]));
      const qs = mock.questionIds.map(id => qMap.get(id)).filter(Boolean);
      if (!qs.length) return;
      startExamSession({
        id: mock.id,
        title: mock.title,
        isMock: true,
        isAnalytical: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareAnalyticalQuestions(qs),
        relaunch: () => startAnalyticalMock(mockId)
      });
    }

    function startAnalyticalRandomDrill() {
      if (typeof ANALYTICAL_QUESTIONS === "undefined") return;
      const picked = shuffle(ANALYTICAL_QUESTIONS).slice(0, 15);
      startExamSession({
        id: "ana-random-15",
        title: "PMCc101 Random 15 Drill",
        isMock: true,
        isAnalytical: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareAnalyticalQuestions(picked),
        relaunch: () => startAnalyticalRandomDrill()
      });
    }

    function openAnalyticalCheatSheet(tabName = "formulas") {
      renderAnalyticalCheatSheet(tabName);
      openModal("modal-ana-sheets");
    }

    function renderAnalyticalCheatSheet(tabName = "formulas") {
      const body = document.getElementById("ana-sheets-body");
      if (!body || typeof ANALYTICAL_CHEAT_SHEETS === "undefined") return;
      const tab = ["formulas", "anions", "cations", "special", "flames"].includes(tabName) ? tabName : "formulas";
      document.querySelectorAll("[data-ana-sheet-tab]").forEach(btn => {
        const active = btn.dataset.anaSheetTab === tab;
        btn.setAttribute("aria-selected", String(active));
        btn.className = `px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${active ? "bg-cyan-600 border-cyan-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-400"}`;
      });

      if (tab === "formulas") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Core Stoichiometry, Equilibrium, Ksp &amp; pH formulas for Lectures 1–5.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${(ANALYTICAL_CHEAT_SHEETS.formulas || []).map(f => `
                <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-1">
                  <div class="text-xs font-extrabold text-cyan-700 dark:text-cyan-300">${escapeHtml(f.name)}</div>
                  <div class="font-mono text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(f.formula)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(f.note)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "anions") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">All 6 Anion Groups — Dry tests and defining Wet observations at a glance.</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${(ANALYTICAL_CHEAT_SHEETS.anions || []).map(a => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start text-xs">
                  <div class="sm:col-span-3"><div class="font-extrabold text-cyan-700 dark:text-cyan-300">${escapeHtml(a.group)}</div><div class="font-mono text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(a.ions)}</div></div>
                  <div class="sm:col-span-4 text-slate-700 dark:text-slate-200"><span class="text-[10px] font-bold uppercase text-slate-400 block">Dry Test</span>${escapeHtml(a.dry)}</div>
                  <div class="sm:col-span-5 text-slate-700 dark:text-slate-200"><span class="text-[10px] font-bold uppercase text-slate-400 block">Key Wet / Separation</span>${escapeHtml(a.keyWet)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "cations") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Systematic separation of Cation Groups I–VI by selective precipitation.</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${(ANALYTICAL_CHEAT_SHEETS.cations || []).map(c => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start text-xs">
                  <div class="sm:col-span-2 font-extrabold text-cyan-700 dark:text-cyan-300">${escapeHtml(c.group)}</div>
                  <div class="sm:col-span-3 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(c.reagent)}</div>
                  <div class="sm:col-span-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">${escapeHtml(c.ions)}</div>
                  <div class="sm:col-span-4 text-slate-600 dark:text-slate-300">${escapeHtml(c.ppt)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "special") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Every named &amp; confirmatory test asked in Written and Oral exams.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${(ANALYTICAL_CHEAT_SHEETS.special || []).map(s => `
                <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-1 text-xs">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-extrabold text-cyan-700 dark:text-cyan-300">${escapeHtml(s.test)}</span>
                    <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">${escapeHtml(s.ion)}</span>
                  </div>
                  <div class="text-slate-500 dark:text-slate-400"><strong>Reagent:</strong> ${escapeHtml(s.reagent)}</div>
                  <div class="text-slate-800 dark:text-slate-100 font-medium">${escapeHtml(s.result)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Flame test colors using a conc. HCl-cleaned Platinum wire. Use <strong>Cobalt Blue Glass</strong> to filter out intense golden-yellow Na⁺ so lilac K⁺ is visible.</p>
            <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              ${(ANALYTICAL_CHEAT_SHEETS.flames || []).map(f => `
                <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-center space-y-2">
                  <div class="w-8 h-8 rounded-full mx-auto shadow-sm border border-white/20" style="background:${escapeHtml(f.hex || "#06b6d4")}"></div>
                  <div class="font-display font-extrabold text-base text-slate-900 dark:text-white">${escapeHtml(f.ion)}</div>
                  <div class="text-xs font-bold text-cyan-700 dark:text-cyan-300">${escapeHtml(f.color)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">${escapeHtml(f.note)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }
      renderMathInto(body);
    }

    // =========================================================================
    // 8D. PHARMACY ORIENTATION, LEGISLATION & ETHICS (PCTc101)
    // =========================================================================
    let orientationLectureFilter = "all";

    function openOrientationHub() {
      renderOrientationHub();
      switchView("ori-hub");
    }

    function openOrientationFolder(viewName) {
      if (viewName === "ori-lectures") { renderOrientationLectures(); switchView("ori-lectures"); }
      else if (viewName === "ori-decks") { renderOrientationDecks(); switchView("ori-decks"); }
      else if (viewName === "ori-mocks") { renderOrientationMocks(); switchView("ori-mocks"); }
      else if (viewName === "ori-videos") { renderOrientationVideos(); switchView("ori-videos"); }
      else { openOrientationHub(); }
    }

    function renderOrientationHub() {
      const grid = document.getElementById("ori-hub-grid");
      if (!grid || typeof ORIENTATION_QUESTIONS === "undefined") return;
      const allQs = ORIENTATION_QUESTIONS;
      const officialQs = allQs.filter(q => isOfficialQuestion(q));
      const solved = list => list.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const allPct = allQs.length ? Math.round((solved(allQs) / allQs.length) * 100) : 0;
      const offPct = officialQs.length ? Math.round((solved(officialQs) / officialQs.length) * 100) : 0;
      const unitCount = typeof ORIENTATION_UNITS !== "undefined" ? ORIENTATION_UNITS.length : 10;
      const mockCount = typeof ORIENTATION_MOCKS !== "undefined" ? ORIENTATION_MOCKS.length : 6;
      const playlistCount = typeof ORIENTATION_VIDEOS !== "undefined" ? ORIENTATION_VIDEOS.length : 10;
      const videoCount = typeof ORIENTATION_VIDEOS !== "undefined" ? ORIENTATION_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 0;
      const mockRuns = (records.mockHistory || []).filter(m => String(m.id || "").startsWith("ori-mock-"));
      const bestMock = mockRuns.length ? `${Math.max(...mockRuns.map(m => Number(m.pct) || 0))}%` : "—";
      const cards = [
        { view: "ori-lectures", icon: "💊", title: "Lectures 1–12", sub: `${unitCount} focused units with Official sheets, assignments & sample questions first, followed by AI Gen drills.`, badge: `${allQs.length} Questions · ${unitCount} Units`, footer: `${solved(allQs)}/${allQs.length} solved`, pct: allPct, color: "amber" },
        { view: "ori-decks", icon: "🧭", title: "High-Yield Decks", sub: "Focused decks for Official Qs, Pharmaceutical Calculations, Scientific Terms, Prescriptions, Drug Acts & Ethics.", badge: `${officialQs.length} Official Qs · 6 Decks`, footer: `${solved(officialQs)}/${officialQs.length} official solved`, pct: offPct, color: "orange" },
        { view: "ori-mocks", icon: "📝", title: "Orientation Mock Exams", sub: "Two full 75-question Written Final papers (75%-weighted), Quiz 1 Simulator, Calculations & Ethics/Law mocks.", badge: `${mockCount} Full Exam Papers`, footer: `${mockRuns.length} runs · Best ${bestMock}`, pct: null, color: "emerald" },
        { view: "ori-videos", icon: "▶", title: "Orientation Video Library", sub: "Curated lessons by Amanda PharmD, The Organic Chemistry Tutor & pharmacy educators across all 12 lectures.", badge: `${videoCount} Verified Videos`, footer: `${playlistCount} lecture playlists`, pct: null, color: "rose" }
      ];
      const colors = {
        amber: "border-t-amber-500 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300",
        orange: "border-t-orange-500 bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300",
        emerald: "border-t-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
        rose: "border-t-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
      };
      grid.innerHTML = cards.map(c => `
        <button type="button" onclick="openOrientationFolder('${c.view}')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] ${colors[c.color].split(" ")[0]} flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-3">
              <span class="w-11 h-11 rounded-2xl ${colors[c.color].split(" ").slice(1).join(" ")} flex items-center justify-center text-xl">${c.icon}</span>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${colors[c.color].split(" ").slice(1).join(" ")}">${escapeHtml(c.badge)}</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">${escapeHtml(c.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(c.sub)}</p>
            </div>
          </div>
          <div class="space-y-2.5">
            ${c.pct !== null ? `<div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${escapeHtml(c.footer)}</span><span>${c.pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-amber-500" style="width:${c.pct}%"></div></div></div>` : `<div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">${escapeHtml(c.footer)}</div>`}
            <div class="flex items-center justify-between text-xs font-bold text-amber-600 dark:text-amber-400"><span>Open ${escapeHtml(c.title)}</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `).join("");
    }

    function setOrientationLectureFilter(f) {
      orientationLectureFilter = ["all", "objective", "quick", "ori"].includes(f) ? f : "all";
      renderOrientationLectures();
    }

    function renderOrientationLectures() {
      const grid = document.getElementById("ori-lectures-grid");
      const bar = document.getElementById("ori-lectures-filter-bar");
      if (!grid || typeof ORIENTATION_UNITS === "undefined" || typeof ORIENTATION_QUESTIONS === "undefined") return;
      const allQsTotal = ORIENTATION_QUESTIONS;
      const filters = [
        ["all", `All (${allQsTotal.length})`],
        ["objective", `MCQs & Matching (${allQsTotal.filter(q => q.type === "mcq" || q.type === "match").length})`],
        ["quick", `Scientific Term & Complete (${allQsTotal.filter(q => q.type === "quick").length})`],
        ["ori", `Calculations & Worked Cases (${allQsTotal.filter(q => q.type === "ori").length})`]
      ];
      if (bar) {
        bar.innerHTML = filters.map(([id, label]) => `<button type="button" onclick="setOrientationLectureFilter('${id}')" class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${orientationLectureFilter === id ? "bg-amber-600 border-amber-600 text-white shadow-sm" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-amber-400"}">${label}</button>`).join("");
      }
      grid.innerHTML = ORIENTATION_UNITS.map(u => {
        const allQs = ORIENTATION_QUESTIONS.filter(q => q.lec === u.id);
        const qs = orientationLectureFilter === "objective"
          ? allQs.filter(q => q.type === "mcq" || q.type === "match")
          : orientationLectureFilter === "quick"
            ? allQs.filter(q => q.type === "quick")
            : orientationLectureFilter === "ori"
              ? allQs.filter(q => q.type === "ori")
              : allQs;
        const solvedCnt = allQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
        const offCnt = allQs.filter(q => isOfficialQuestion(q)).length;
        const aiCnt = allQs.length - offCnt;
        const pct = allQs.length ? Math.round((solvedCnt / allQs.length) * 100) : 0;
        const hasVideo = typeof ORIENTATION_VIDEOS !== "undefined" && ORIENTATION_VIDEOS.some(g => g.unitId === u.id);
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-amber-400/80">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-500/15 flex items-center justify-center text-xl shrink-0">${u.icon}</span>
                  <div class="min-w-0"><span class="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">${escapeHtml(u.code)}</span><h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(u.title)}</h3></div>
                </div>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">${escapeHtml(u.subtitle)}</p>
            </div>
            <div class="space-y-3">
              <div class="space-y-1"><div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${solvedCnt}/${allQs.length} solved · ${offCnt} Official · ${aiCnt} AI Gen</span><span class="tabular-nums">${pct}%</span></div><div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-amber-500" style="width:${pct}%"></div></div></div>
              <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                ${hasVideo ? `<button type="button" onclick="openOrientationFolder('ori-videos'); openOrientationVideo('${u.id}', 0)" class="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold">▶ Video</button>` : `<span></span>`}
                <button type="button" onclick="startOrientationUnit('${u.id}', '${orientationLectureFilter}')" ${qs.length ? "" : "disabled"} class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white text-xs font-bold shadow-sm">Start Practice →</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function getOrientationDecks() {
      if (typeof ORIENTATION_QUESTIONS === "undefined") return [];
      const all = ORIENTATION_QUESTIONS;
      return [
        {
          id: "ori-official-all",
          icon: "⭐",
          badge: "Official First",
          title: "All Official Sheets, Assignments & Sample Qs",
          desc: "Every official practice question from Lectures 1–4, Sample Scientific Terms & Complete, Lecture 5 & 6 Problem Sheets, and key in-lecture cases.",
          questions: all.filter(q => isOfficialQuestion(q))
        },
        {
          id: "ori-calcs",
          icon: "🧮",
          badge: "Lectures 5 & 6",
          title: "Pharmaceutical Calculations Mastery",
          desc: "Metric conversions, safe dose writing, household measures, Roman numerals, grains, IU, %, mg/mL, ratio strength, ppm, dilution (Q1C1=Q2C2), alligation & pediatric mg/kg doses.",
          questions: all.filter(q => q.lec === "ori-5" || (q.lec === "ori-6" && !/papyrus|frederick|galen|dioscorides|baghdad|ibn sina|al-razi|fleming|nuovo|apothecary.*era|history/i.test(q.prompt)))
        },
        {
          id: "ori-quick-terms",
          icon: "✍️",
          badge: "Quiz & Written Style",
          title: "Scientific Terms & Complete Bank",
          desc: "Fast recall of exact BUE lecture terminology and fill-in-the-blank statements across all 12 lectures.",
          questions: all.filter(q => q.type === "quick")
        },
        {
          id: "ori-dosage-rx",
          icon: "📋",
          badge: "Lectures 2–4",
          title: "Dosage Forms, Prescriptions & Incompatibilities",
          desc: "Primary/Secondary/Tertiary resources, tablets, excipients, capsules, suppositories, 6 prescription parts, Latin terms, narcotic rules & incompatibilities.",
          questions: all.filter(q => ["ori-2", "ori-3", "ori-4"].includes(q.lec))
        },
        {
          id: "ori-law-schedules",
          icon: "🏛️",
          badge: "Lectures 10 & 11",
          title: "Pharmacy Law, Drug Acts (1906–1994) & DEA Schedules",
          desc: "FDA vs DEA, Controlled Substances C-I through C-V, corresponding responsibility, forged script red flags, Hatch-Waxman ANDA, Orphan Drug, OBRA 90 & DSHEA.",
          questions: all.filter(q => q.lec === "ori-9")
        },
        {
          id: "ori-ethics-clinical",
          icon: "🩺",
          badge: "Lectures 7, 8, 9 & 12",
          title: "Ethics, Pharmacy Licenses & Clinical Care (TDM / PV)",
          desc: "6 Ethical Principles, ADPIE, prescription refusal rules, 4 license categories, 48-hour P&T lockbox, Pharmaceutical Care, 7 MRPs, Pharmacovigilance & TDM.",
          questions: all.filter(q => ["ori-7", "ori-8", "ori-10"].includes(q.lec))
        }
      ].filter(d => d.questions.length > 0);
    }

    function startOrientationDeck(deckId) {
      const deck = getOrientationDecks().find(d => d.id === deckId);
      if (!deck || !deck.questions.length) { showToast("No questions in this deck yet."); return; }
      const seen = new Set();
      const uniqueQs = deck.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
      startExamSession({
        id: deck.id,
        title: `Orientation · ${deck.title}`,
        isMock: false,
        isOrientation: true,
        mode: "dojo",
        showTimer: false,
        questions: prepareOrientationQuestions(uniqueQs),
        startIdx: 0,
        relaunch: () => startOrientationDeck(deckId)
      });
    }

    function renderOrientationDecks() {
      const box = document.getElementById("ori-decks-container");
      if (!box || typeof ORIENTATION_QUESTIONS === "undefined") return;
      const officialQs = ORIENTATION_QUESTIONS.filter(q => isOfficialQuestion(q));
      const solvedCnt = officialQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const pct = officialQs.length ? Math.round((solvedCnt / officialQs.length) * 100) : 0;
      const decks = getOrientationDecks();

      box.innerHTML = `
        <div class="p-5 rounded-3xl rd-card border-t-[3px] border-t-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h2 class="font-display text-base font-extrabold text-slate-900 dark:text-white">Focused Exam-Prep Decks</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Official practice sheet and assignment questions always appear first inside every deck, followed by AI-generated drills.</p>
          </div>
          <div class="shrink-0 text-right">
            <div class="text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums">${solvedCnt} / ${officialQs.length} official solved (${pct}%)</div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${decks.map(d => {
          const seen = new Set();
          const qs = d.questions.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
          const done = qs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
          const offCnt = qs.filter(q => isOfficialQuestion(q)).length;
          const aiCnt = qs.length - offCnt;
          const dpct = qs.length ? Math.round((done / qs.length) * 100) : 0;
          return `
            <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4 border-t-[3px] border-t-orange-400/80">
              <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-500/15 flex items-center justify-center text-xl shrink-0">${d.icon}</span>
                    <div class="min-w-0">
                      <span class="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">${escapeHtml(d.badge)}</span>
                      <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(d.title)}</h3>
                    </div>
                  </div>
                  <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">${qs.length} Qs</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${escapeHtml(d.desc)}</p>
              </div>
              <div class="space-y-3">
                <div class="space-y-1">
                  <div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400"><span>${done}/${qs.length} solved · ${offCnt} Official${aiCnt > 0 ? ` · ${aiCnt} AI Gen` : ""}</span><span class="tabular-nums">${dpct}%</span></div>
                  <div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-amber-500" style="width:${dpct}%"></div></div>
                </div>
                <div class="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button type="button" onclick="startOrientationDeck('${d.id}')" class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm">Start Deck →</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}</div>
      `;
    }

    function renderOrientationMocks() {
      const grid = document.getElementById("ori-mocks-grid");
      if (!grid || typeof ORIENTATION_MOCKS === "undefined") return;
      grid.innerHTML = ORIENTATION_MOCKS.map((m, i) => {
        const runs = (records.mockHistory || []).filter(h => h.id === m.id);
        const best = runs.length ? Math.max(...runs.map(r => Number(r.pct) || 0)) : null;
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-amber-500 flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">Orientation Mock ${i + 1}</span>${best !== null ? `<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">~${m.timeMin} min</span>`}</div>
              <div><h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(m.title)}</h3><p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(m.subtitle)}</p></div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><span class="text-xs font-semibold text-slate-500 dark:text-slate-400">📝 ${m.questionIds.length} questions</span><button type="button" onclick="startOrientationMock('${m.id}')" class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm">Start Mock →</button></div>
          </div>
        `;
      }).join("");
    }

    function renderOrientationVideos() {
      const grid = document.getElementById("ori-videos-grid");
      if (!grid || typeof ORIENTATION_VIDEOS === "undefined") return;
      grid.innerHTML = ORIENTATION_VIDEOS.map(g => `
        <div class="p-5 rounded-3xl rd-card flex flex-col justify-between gap-4 border-t-[3px] border-t-amber-400">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">${escapeHtml(g.code)}</span><span class="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">${g.videos.length} lessons</span></div>
            <h3 class="font-display text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(g.title)}</h3>
            <div class="space-y-1.5">${g.videos.map((v, vi) => `
              <button type="button" onclick="openOrientationVideo('${g.unitId}', ${vi})" class="w-full text-left px-3 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.04] hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-500/10 transition-colors flex items-center justify-between gap-2.5">
                <span class="flex items-center gap-2 min-w-0"><span class="w-6 h-6 rounded-lg bg-amber-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">▶</span><span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(v.title)}</span></span>
                <span class="text-[10px] font-semibold text-slate-400 shrink-0 hidden lg:inline">${escapeHtml(v.channel)}</span>
              </button>
            `).join("")}</div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800"><button type="button" onclick="startOrientationUnit('${g.unitId}')" class="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline">Practice this unit →</button><button type="button" onclick="openOrientationVideo('${g.unitId}', 0)" class="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">▶ Watch First</button></div>
        </div>
      `).join("");
    }

    function openOrientationVideo(unitId, vidIdx = 0) {
      if (typeof ORIENTATION_VIDEOS === "undefined") return;
      const group = ORIENTATION_VIDEOS.find(g => g.unitId === unitId);
      if (!group || !group.videos.length) return;
      const idx = Math.max(0, Math.min(group.videos.length - 1, Number(vidIdx) || 0));
      const v = group.videos[idx];
      const wrap = document.getElementById("ori-video-player-wrap");
      const iframe = document.getElementById("ori-vid-iframe");
      const badge = document.getElementById("ori-vid-unit-badge");
      const channel = document.getElementById("ori-vid-channel-badge");
      const title = document.getElementById("ori-vid-player-title");
      const link = document.getElementById("ori-vid-yt-link");
      const switcher = document.getElementById("ori-vid-switcher");
      if (badge) badge.textContent = group.code.replace(" Videos", "");
      if (channel) channel.textContent = `▶ ${v.channel}`;
      if (title) title.textContent = v.title;
      if (link) link.href = `https://www.youtube.com/watch?v=${v.id}`;
      if (iframe) iframe.src = `https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`;
      if (switcher) {
        switcher.innerHTML = group.videos.map((item, i) => `
          <button type="button" onclick="openOrientationVideo('${group.unitId}', ${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${i === idx ? "bg-amber-600 border-amber-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-amber-400"}">${i + 1}. ${escapeHtml(item.title)}</button>
        `).join("");
      }
      if (wrap) {
        wrap.classList.remove("hidden");
        wrap.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.PharmaCloud?.trackVideoPlay?.(`ori_${unitId}_${v.id}`);
    }

    function closeOrientationVideoPlayer(silent = false) {
      const wrap = document.getElementById("ori-video-player-wrap");
      const iframe = document.getElementById("ori-vid-iframe");
      if (iframe) iframe.src = "about:blank";
      if (wrap) wrap.classList.add("hidden");
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function prepareOrientationQuestions(questions, shuffleWithinTiers = false) {
      return prioritizeOfficialFirst(questions, shuffleWithinTiers).map(q => {
        const copy = JSON.parse(JSON.stringify(q));
        if (copy.type === "match") {
          copy.shuffledOptions = shuffle([...(copy.pairs || []).map(p => p.match), ...(copy.distractors || [])]);
        }
        return copy;
      });
    }

    function startOrientationUnit(unitId, filterMode = "all", startIdx = 0) {
      if (typeof ORIENTATION_QUESTIONS === "undefined") return;
      const unit = ORIENTATION_UNITS.find(u => u.id === unitId);
      let qs = ORIENTATION_QUESTIONS.filter(q => q.lec === unitId);
      if (filterMode === "objective" || filterMode === "mcq") qs = qs.filter(q => q.type === "mcq" || q.type === "match");
      if (filterMode === "quick") qs = qs.filter(q => q.type === "quick");
      if (filterMode === "ori") qs = qs.filter(q => q.type === "ori");
      if (!qs.length) { showToast("No Orientation questions match this filter."); return; }
      startExamSession({
        id: unitId,
        title: unit ? `${unit.code} — ${unit.title}` : "PCTc101 Pharmacy Orientation",
        isMock: false,
        isOrientation: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareOrientationQuestions(qs),
        startIdx,
        relaunch: () => startOrientationUnit(unitId, filterMode, startIdx)
      });
    }

    function startOrientationMock(mockId) {
      if (typeof ORIENTATION_MOCKS === "undefined") return;
      const mock = ORIENTATION_MOCKS.find(m => m.id === mockId);
      if (!mock) return;
      const qMap = new Map(ORIENTATION_QUESTIONS.map(q => [q.id, q]));
      const qs = mock.questionIds.map(id => qMap.get(id)).filter(Boolean);
      if (!qs.length) return;
      startExamSession({
        id: mock.id,
        title: mock.title,
        isMock: true,
        isOrientation: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareOrientationQuestions(qs),
        relaunch: () => startOrientationMock(mockId)
      });
    }

    function startOrientationRandomDrill() {
      if (typeof ORIENTATION_QUESTIONS === "undefined") return;
      const picked = shuffle(ORIENTATION_QUESTIONS).slice(0, 15);
      startExamSession({
        id: "ori-random-15",
        title: "PCTc101 Random 15 Drill",
        isMock: true,
        isOrientation: true,
        mode: "dojo",
        showTimer: true,
        questions: prepareOrientationQuestions(picked),
        relaunch: () => startOrientationRandomDrill()
      });
    }

    function openOrientationCheatSheet(tabName = "calculations") {
      renderOrientationCheatSheet(tabName);
      openModal("modal-ori-sheets");
    }

    function renderOrientationCheatSheet(tabName = "calculations") {
      const body = document.getElementById("ori-sheets-body");
      if (!body || typeof ORIENTATION_CHEAT_SHEETS === "undefined") return;
      const tab = ["calculations", "dosageRx", "drugActs", "schedules", "ethicsClinical"].includes(tabName) ? tabName : "calculations";
      document.querySelectorAll("[data-ori-sheet-tab]").forEach(btn => {
        const active = btn.dataset.oriSheetTab === tab;
        btn.setAttribute("aria-selected", String(active));
        btn.className = `px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${active ? "bg-amber-600 border-amber-600 text-white" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-amber-400"}`;
      });

      if (tab === "calculations") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Core Pharmaceutical Calculation formulas, unit conversions, safe dose writing &amp; Alligation (Lectures 5–6).</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${(ORIENTATION_CHEAT_SHEETS.calculations || []).map(f => `
                <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-1">
                  <div class="text-xs font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(f.name)}</div>
                  <div class="font-mono text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(f.formula)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(f.note)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "dosageRx") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Dosage Forms, Tablet Excipients, Prescription Parts &amp; Incompatibilities (Lectures 2–4).</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${(ORIENTATION_CHEAT_SHEETS.dosageRx || []).map(d => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start text-xs">
                  <div class="sm:col-span-3 font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(d.topic)}</div>
                  <div class="sm:col-span-4 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(d.summary)}</div>
                  <div class="sm:col-span-5 text-slate-600 dark:text-slate-300">${escapeHtml(d.keyDetails)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "drugActs") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Complete Pharmacy Law &amp; Drug Acts Timeline (Lectures 10–11).</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${(ORIENTATION_CHEAT_SHEETS.drugActs || []).map(a => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start text-xs">
                  <div class="sm:col-span-2 font-mono font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(a.year)}</div>
                  <div class="sm:col-span-4 font-bold text-slate-900 dark:text-white">${escapeHtml(a.act)}</div>
                  <div class="sm:col-span-2 font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(a.agencyOrKey)}</div>
                  <div class="sm:col-span-4 text-slate-600 dark:text-slate-300">${escapeHtml(a.impact)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "schedules") {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Controlled Substances Act Schedules (C-I to C-V) — DEA regulates abuse potential &amp; schedules; FDA determines safety, efficacy &amp; Rx/OTC status.</p>
            <div class="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              ${(ORIENTATION_CHEAT_SHEETS.schedules || []).map(s => `
                <div class="p-3.5 bg-white dark:bg-slate-900/50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-start text-xs">
                  <div class="sm:col-span-2 font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(s.schedule)}</div>
                  <div class="sm:col-span-2 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(s.abusePotential)}</div>
                  <div class="sm:col-span-2 text-slate-600 dark:text-slate-300">${escapeHtml(s.medicalUse)}</div>
                  <div class="sm:col-span-3 text-slate-600 dark:text-slate-300">${escapeHtml(s.refillRule)}</div>
                  <div class="sm:col-span-3 text-slate-700 dark:text-slate-200 font-medium">${escapeHtml(s.examples)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div class="space-y-3">
            <p class="text-xs text-slate-500 dark:text-slate-400">Pharmacy Ethics, Licenses &amp; Clinical Pharmacy Care (Lectures 7, 8, 9 &amp; 12).</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${(ORIENTATION_CHEAT_SHEETS.ethicsClinical || []).map(e => `
                <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-1 text-xs">
                  <div class="font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(e.category)}</div>
                  <div class="text-slate-800 dark:text-slate-100 font-medium">${escapeHtml(e.items)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(e.examKey)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }
      renderMathInto(body);
    }

    function openEmptyFolder(title, desc) {
      document.getElementById("empty-folder-title").textContent = title;
      document.getElementById("empty-folder-desc").textContent = desc;
      switchView("empty-folder");
    }

    function setGlobalStudyMode(mode) {
      globalStudyMode = mode === "exam" ? "exam" : "dojo";
      selectedConfigMode = globalStudyMode;
      selectedMockMode = globalStudyMode;
      syncGlobalModeButtons();
      renderRevisionFolder();
      renderDashboard();
      renderMockHub();
    }

    function syncGlobalModeButtons() {
      const isDojo = globalStudyMode === "dojo";
      document.querySelectorAll(".gmode-btn").forEach(btn => {
        const act = btn.getAttribute("data-gmode") === globalStudyMode;
        btn.classList.toggle("bg-white", act);
        btn.classList.toggle("dark:bg-slate-800", act);
        btn.classList.toggle("text-dojo-600", act);
        btn.classList.toggle("dark:text-indigo-300", act);
        btn.classList.toggle("shadow-sm", act);
        btn.classList.toggle("text-slate-500", !act);
        btn.classList.toggle("dark:text-slate-400", !act);
      });
      const mDojo = document.getElementById("mock-hub-mode-dojo");
      const mExam = document.getElementById("mock-hub-mode-exam");
      if (mDojo && mExam) {
        [
          [mDojo, isDojo],
          [mExam, !isDojo]
        ].forEach(([el, act]) => {
          el.classList.toggle("bg-white", act);
          el.classList.toggle("dark:bg-slate-800", act);
          el.classList.toggle("text-dojo-600", act);
          el.classList.toggle("dark:text-indigo-300", act);
          el.classList.toggle("shadow-sm", act);
          el.classList.toggle("text-slate-500", !act);
          el.classList.toggle("dark:text-slate-400", !act);
        });
      }
    }

    // =========================================================================
    // 7. IBS VIDEOS FOLDER & EMBEDDED PLAYER
    // =========================================================================
    function renderIBSVideosFolder() {
      const grid = document.getElementById("ibs-videos-grid");
      if (!grid) return;

      const ytCat = window.PHARMADOJO_YOUTUBE_CATALOG || {};
      const cards = IBS_VIDEOS.map(v => {
        const yts = ytCat[v.id] || [];
        return `
        <div class="p-5 sm:p-6 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="ml-0.5"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                </div>
                <div class="min-w-0">
                  <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">${escapeHtml(v.code)}</span>
                  <h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">${escapeHtml(v.title)}</h3>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(v.prof)}</p>
                </div>
              </div>
              <span class="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">${escapeHtml(v.duration)}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(v.desc)}</p>
            <div class="flex flex-wrap gap-1.5">
              ${v.tags.map(t => `<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(t)}</span>`).join("")}
            </div>
            ${yts.length ? `
              <div class="pt-1 flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">YouTube:</span>
                ${yts.map(yt => `<a href="https://www.youtube.com/watch?v=${yt.id}" target="_blank" rel="noopener" class="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-500/25 hover:bg-rose-100 dark:hover:bg-rose-500/25 transition-colors">▶ ${escapeHtml(yt.channel)}</a>`).join("")}
              </div>
            ` : ""}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${v.chapters} Chapters · Neural Voice${yts.length ? ` · ${yts.length} YT` : ""}</span>
            <div class="flex items-center gap-2">
              <a href="${v.videoUrl}" target="_blank" rel="noopener" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors">↗ Full Tab</a>
              <button onclick="openIBSVideo('${v.id}')" class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs font-bold shadow-sm transition-colors">▶ Watch Video</button>
            </div>
          </div>
        </div>
      `;
      }).join("");

      const summaryCard = `
        <div class="p-6 rounded-3xl rd-card flex flex-col justify-center items-center text-center gap-2 min-h-[210px] border-dashed">
          <div class="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center font-bold">✓</div>
          <div class="font-display text-sm font-extrabold text-slate-900 dark:text-white">Complete IBS 1 Video Library</div>
          <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs">All 11 lecture decks (69 animated chapters) are live with instant Studio Neural Narration &amp; study notes.</p>
        </div>
      `;

      grid.innerHTML = cards + summaryCard;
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
      document.getElementById("active-video-code").textContent = `${vid.code} · ${vid.chapters} Chapters`;
      document.getElementById("active-video-title").textContent = vid.title;
      if (fullLink) fullLink.href = vid.videoUrl;

      lib.classList.add("hidden");
      player.classList.remove("hidden");
      if (mainContainer) {
        mainContainer.classList.remove("max-w-[1120px]");
        mainContainer.classList.add("max-w-[1440px]");
      }

      iframe.removeAttribute("srcdoc");
      iframe.src = vid.videoUrl;
      window.PharmaCloud?.trackVideoPlay(videoId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function closeIBSVideoPlayer(silent) {
      const iframe = document.getElementById("ibs-video-iframe");
      const lib = document.getElementById("ibs-videos-library");
      const player = document.getElementById("ibs-videos-player");
      const mainContainer = document.getElementById("main-container");
      if (iframe && iframe.getAttribute("src") && iframe.getAttribute("src") !== "about:blank") {
        iframe.removeAttribute("srcdoc");
        iframe.src = "about:blank";
      }
      activeIBSVideoId = null;
      if (player) player.classList.add("hidden");
      if (lib) lib.classList.remove("hidden");
      if (mainContainer) {
        mainContainer.classList.remove("max-w-[1440px]");
        mainContainer.classList.add("max-w-[1120px]");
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
        },
        ...(typeof MATH_UNITS !== "undefined" ? MATH_UNITS.map(u => ({
          tag: "Math",
          title: `${u.code}: ${u.title}`,
          sub: `MTH101 Notebook Practice · ${u.prof}`,
          action: () => { closeModal("modal-search"); startMathSheet(u.id); }
        })) : []),
        ...(typeof MATH_MOCKS !== "undefined" ? MATH_MOCKS.map(m => ({
          tag: "Math Mock",
          title: m.title,
          sub: `${m.badge} · ${m.questionIds.length} sheet problems`,
          action: () => { closeModal("modal-search"); startMathMock(m.id); }
        })) : []),
        ...(typeof MATH_VIDEOS !== "undefined" ? MATH_VIDEOS.map(v => ({
          tag: "Math Video",
          title: `${v.code}: ${v.title}`,
          sub: `${v.videos.length} YouTube lessons · The Organic Chemistry Tutor`,
          action: () => { closeModal("modal-search"); openMathFolder("math-videos"); openMathVideo(v.unitId, 0); }
        })) : []),
        {
          tag: "Math Ref",
          title: "MTH101 Official Formula Sheet",
          sub: "Domain, Logs, Limits, Derivatives, Integrals, DE & Cramer's Rule",
          action: () => { closeModal("modal-search"); openMathFormulaSheet(); }
        },
        ...(typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS.map(u => ({
          tag: "Organic",
          title: `${u.code}: ${u.title}`,
          sub: `PMC102 Organic Chemistry 1 · ${u.subtitle}`,
          action: () => { closeModal("modal-search"); startOrganicUnit(u.id); }
        })) : []),
        ...(typeof ORGANIC_MOCKS !== "undefined" ? ORGANIC_MOCKS.map(m => ({
          tag: "Organic Mock",
          title: m.title,
          sub: `PMC102 · ${m.questionIds.length} questions`,
          action: () => { closeModal("modal-search"); startOrganicMock(m.id); }
        })) : []),
        ...(typeof ORGANIC_VIDEOS !== "undefined" ? ORGANIC_VIDEOS.flatMap(g => g.videos.map((v, vi) => ({
          tag: "Organic Video",
          title: v.title,
          sub: `${g.code} · ${v.channel}`,
          action: () => { closeModal("modal-search"); openOrganicFolder("org-videos"); openOrganicVideo(g.unitId, vi); }
        }))) : []),
        ...(typeof ORGANIC_QUESTIONS !== "undefined" ? ORGANIC_QUESTIONS.map(question => ({
          tag: `Organic ${question.type.toUpperCase()}`,
          title: question.prompt,
          sub: `${question.id} · ${getLecShortLabel(question.lec)} · ${question.examWeight || "PMC102"}`,
          action: () => {
            closeModal("modal-search");
            const unitQuestions = prioritizeOfficialFirst(ORGANIC_QUESTIONS.filter(item => item.lec === question.lec));
            const questionIdx = unitQuestions.findIndex(item => item.id === question.id);
            startOrganicUnit(question.lec, "all", Math.max(0, questionIdx));
          }
        })) : []),
        {
          tag: "Organic Ref",
          title: "PMC102 Master Organic Chemistry Reference Sheets",
          sub: "SE reactions, 21 reagents, directors, aromaticity and 16 common names",
          action: () => { closeModal("modal-search"); openOrganicCheatSheet(); }
        },
        ...(typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS.map(u => ({
          tag: "Analytical Unit",
          title: `${u.code}: ${u.title}`,
          sub: `${u.prof} · PMCc101 Analytical Chemistry`,
          action: () => { closeModal("modal-search"); startAnalyticalUnit(u.id); }
        })) : []),
        ...(typeof ANALYTICAL_MOCKS !== "undefined" ? ANALYTICAL_MOCKS.map(m => ({
          tag: "Analytical Mock",
          title: m.title,
          sub: `PMCc101 · ${m.questionIds.length} questions`,
          action: () => { closeModal("modal-search"); startAnalyticalMock(m.id); }
        })) : []),
        ...(typeof ANALYTICAL_VIDEOS !== "undefined" ? ANALYTICAL_VIDEOS.flatMap(g => g.videos.map((v, vi) => ({
          tag: "Analytical Video",
          title: v.title,
          sub: `${g.code} · ${v.channel}`,
          action: () => { closeModal("modal-search"); openAnalyticalFolder("ana-videos"); openAnalyticalVideo(g.unitId, vi); }
        }))) : []),
        ...(typeof ANALYTICAL_QUESTIONS !== "undefined" ? ANALYTICAL_QUESTIONS.map(question => ({
          tag: `Analytical ${question.type.toUpperCase()}`,
          title: question.prompt,
          sub: `${question.id} · ${getLecShortLabel(question.lec)} · ${question.isOfficial ? "Official" : "AI Gen"}`,
          action: () => {
            closeModal("modal-search");
            const unitQuestions = prioritizeOfficialFirst(ANALYTICAL_QUESTIONS.filter(item => item.lec === question.lec));
            const questionIdx = unitQuestions.findIndex(item => item.id === question.id);
            startAnalyticalUnit(question.lec, "all", Math.max(0, questionIdx));
          }
        })) : []),
        {
          tag: "Analytical Ref",
          title: "PMCc101 Analytical Chemistry Reference Sheets",
          sub: "Stoichiometry & Ksp formulas, 6 Anion Groups, 6 Cation Groups, Named Tests & Flame Colors",
          action: () => { closeModal("modal-search"); openAnalyticalCheatSheet(); }
        },
        ...(typeof ORIENTATION_UNITS !== "undefined" ? ORIENTATION_UNITS.map(u => ({
          tag: "Orientation",
          title: `${u.code} — ${u.title}`,
          sub: u.subtitle,
          action: () => { closeModal("modal-search"); startOrientationUnit(u.id); }
        })) : []),
        ...(typeof ORIENTATION_MOCKS !== "undefined" ? ORIENTATION_MOCKS.map(m => ({
          tag: "Orientation Mock",
          title: m.title,
          sub: `PCTc101 · ${m.questionIds.length} questions`,
          action: () => { closeModal("modal-search"); startOrientationMock(m.id); }
        })) : []),
        ...(typeof ORIENTATION_VIDEOS !== "undefined" ? ORIENTATION_VIDEOS.flatMap(g => g.videos.map((v, vi) => ({
          tag: "Orientation Video",
          title: v.title,
          sub: `${g.code} · ${v.channel}`,
          action: () => { closeModal("modal-search"); openOrientationFolder("ori-videos"); openOrientationVideo(g.unitId, vi); }
        }))) : []),
        ...(typeof ORIENTATION_QUESTIONS !== "undefined" ? ORIENTATION_QUESTIONS.map(question => ({
          tag: `Orientation ${question.type.toUpperCase()}`,
          title: question.prompt,
          sub: `${question.id} · ${getLecShortLabel(question.lec)} · ${question.isOfficial ? "Official" : "AI Gen"}`,
          action: () => {
            closeModal("modal-search");
            const unitQuestions = prioritizeOfficialFirst(ORIENTATION_QUESTIONS.filter(item => item.lec === question.lec));
            const questionIdx = unitQuestions.findIndex(item => item.id === question.id);
            startOrientationUnit(question.lec, "all", Math.max(0, questionIdx));
          }
        })) : []),
        {
          tag: "Orientation Ref",
          title: "PCTc101 Pharmacy Orientation Reference Sheets",
          sub: "Calculations, Dosage Forms & Rx Parts, Drug Acts 1906–1994, Schedules C-I to C-V & Clinical Pharmacy",
          action: () => { closeModal("modal-search"); openOrientationCheatSheet(); }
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
    // 9. DASHBOARD, IBS HUB, MOCKS & EXAMMATE-INSPIRED REVISION/LECTURE RENDERERS
    // =========================================================================
    const FILTER_TYPE_OPTIONS = [
      ["all", "All Types"],
      ["mcq", "MCQ"],
      ["match", "Matching"],
      ["quick", "1–2 Word"],
      ["def", "Definitions"],
      ["short", "Short"],
      ["long", "Long"]
    ];

    function renderTypeFilterPills(containerId, activeType, onPickName) {
      const box = document.getElementById(containerId);
      if (!box) return;
      box.innerHTML = FILTER_TYPE_OPTIONS.map(([val, lbl]) => {
        const act = activeType === val;
        const cls = act
          ? "bg-dojo-500 text-white border-dojo-500"
          : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-dojo-400";
        return `<button type="button" onclick="${onPickName}('${val}')" class="filter-pill px-3 py-1.5 rounded-full border text-[11.5px] font-bold transition-colors ${cls}">${lbl}</button>`;
      }).join("");
    }

    function setRevTypeFilter(val) {
      revTypeFilter = val;
      renderRevisionFolder();
    }

    function setLecTypeFilter(val) {
      lecTypeFilter = val;
      renderDashboard();
    }

    function renderHomeScreen() {
      const kpiGrid = document.getElementById("home-kpi-grid");
      const folderGrid = document.getElementById("home-folder-grid");
      if (!kpiGrid || !folderGrid) return;

      const ibsQBank = QUESTIONS.length + REVISION_QUESTIONS.length;
      const mathQBank = typeof MATH_QUESTIONS !== "undefined" ? MATH_QUESTIONS.length : 0;
      const orgQBank = typeof ORGANIC_QUESTIONS !== "undefined" ? ORGANIC_QUESTIONS.length : 0;
      const anaQBank = typeof ANALYTICAL_QUESTIONS !== "undefined" ? ANALYTICAL_QUESTIONS.length : 0;
      const oriQBank = typeof ORIENTATION_QUESTIONS !== "undefined" ? ORIENTATION_QUESTIONS.length : 0;
      const totalQBank = ibsQBank + mathQBank + orgQBank + anaQBank + oriQBank;
      const doneLecs = LECTURES.filter(l => records.lectures[l.id]).length;
      const doneRevs = REVISION_LECTURES.filter(r => records.lectures[r.id]).length;
      const totalUnits = LECTURES.length + REVISION_LECTURES.length;
      const ibsProg = Math.round(((doneLecs + doneRevs) / Math.max(1, totalUnits)) * 100);
      const mathSolvedCnt = typeof MATH_QUESTIONS !== "undefined"
        ? MATH_QUESTIONS.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length
        : 0;
      const mathProg = mathQBank > 0 ? Math.round((mathSolvedCnt / mathQBank) * 100) : 0;
      const orgSolvedCnt = typeof ORGANIC_QUESTIONS !== "undefined"
        ? ORGANIC_QUESTIONS.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length
        : 0;
      const orgProg = orgQBank > 0 ? Math.round((orgSolvedCnt / orgQBank) * 100) : 0;
      const anaSolvedCnt = typeof ANALYTICAL_QUESTIONS !== "undefined"
        ? ANALYTICAL_QUESTIONS.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length
        : 0;
      const anaProg = anaQBank > 0 ? Math.round((anaSolvedCnt / anaQBank) * 100) : 0;
      const oriSolvedCnt = typeof ORIENTATION_QUESTIONS !== "undefined"
        ? ORIENTATION_QUESTIONS.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length
        : 0;
      const oriProg = oriQBank > 0 ? Math.round((oriSolvedCnt / oriQBank) * 100) : 0;
      const streak = computeStreak();

      const allGrades = Object.values(records.lectures).map(x => x.bestPct).filter(v => typeof v === "number");
      const avgPct = allGrades.length ? Math.round(allGrades.reduce((a, b) => a + b, 0) / allGrades.length) : null;

      const totalDecks =
        (typeof LECTURES !== "undefined" ? LECTURES.length : 0) +
        (typeof REVISION_LECTURES !== "undefined" ? REVISION_LECTURES.length : 0) +
        (typeof MATH_UNITS !== "undefined" ? MATH_UNITS.length : 0) +
        (typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS.length : 0) +
        (typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS.length : 0) +
        (typeof ORIENTATION_UNITS !== "undefined" ? ORIENTATION_UNITS.length : 0);
      const orgMockCount = typeof ORGANIC_MOCKS !== "undefined" ? ORGANIC_MOCKS.length : 6;
      const orgVideoCount = typeof ORGANIC_VIDEOS !== "undefined" ? ORGANIC_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 33;
      const anaMockCount = typeof ANALYTICAL_MOCKS !== "undefined" ? ANALYTICAL_MOCKS.length : 6;
      const anaVideoCount = typeof ANALYTICAL_VIDEOS !== "undefined" ? ANALYTICAL_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 32;
      const oriMockCount = typeof ORIENTATION_MOCKS !== "undefined" ? ORIENTATION_MOCKS.length : 6;
      const oriVideoCount = typeof ORIENTATION_VIDEOS !== "undefined" ? ORIENTATION_VIDEOS.reduce((n, g) => n + g.videos.length, 0) : 35;

      kpiGrid.innerHTML = `
        <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-indigo-500">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Question Bank</span>
            <span class="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-xs">📚</span>
          </div>
          <div class="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 tabular-nums">${totalQBank}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">Across ${totalDecks} study decks</div>
        </div>
        <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-sky-500">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Questions Solved</span>
            <span class="w-6 h-6 rounded-lg bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center text-xs">⚡</span>
          </div>
          <div class="font-display text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1.5 tabular-nums">${records.totalSolved}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${records.dailyLog[todayISO()] || 0} solved today</div>
        </div>
        <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-emerald-500">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Average Mastery</span>
            <span class="w-6 h-6 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-xs">🎯</span>
          </div>
          <div class="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1.5 tabular-nums">${avgPct !== null ? avgPct + "%" : "—"}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${avgPct !== null ? "Grade " + getLetterGrade(avgPct) : "Start practicing"}</div>
        </div>
        <div class="p-4 rounded-2xl rd-card border-t-[3px] border-t-amber-500">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Study Streak</span>
            <span class="w-6 h-6 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center text-xs">🔥</span>
          </div>
          <div class="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1.5 tabular-nums">${streak}d</div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${records.mockHistory.length} mocks completed</div>
        </div>
      `;

      folderGrid.innerHTML = `
        <button onclick="openIBS1()" class="group text-left p-6 rounded-3xl rd-card rd-card-featured rd-card-interactive border-t-[4px] border-t-indigo-500 bg-gradient-to-br from-indigo-50/75 via-white to-white flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl bg-indigo-600 text-white shadow-sm shadow-indigo-500/25 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Active</span>
            </div>
            <div>
              <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">IBS 1</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Integrated Body System 1 — Revision 1–12, all 11 lecture units &amp; 7 Mock Exams.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-dojo-600 dark:text-indigo-400 tabular-nums">${ibsProg}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-indigo-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-indigo-600" style="width:${ibsProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-indigo-100/90 dark:border-slate-800 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>${ibsQBank} Questions · 7 Mocks</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </button>

        <button onclick="openMathHub()" class="group text-left p-6 rounded-3xl rd-card rd-card-featured rd-card-interactive border-t-[4px] border-t-emerald-500 bg-gradient-to-br from-emerald-50/75 via-white to-white flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl bg-emerald-600 text-white shadow-sm shadow-emerald-500/25 flex items-center justify-center font-display font-extrabold text-lg">
                ∑
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Active</span>
            </div>
            <div>
              <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">Mathematics</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">MTH101 — Official Sheets 1–10 + Extra Practice, Revision Sheet, 4 Mocks &amp; Organic Chem Tutor videos.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-emerald-600 dark:text-emerald-400 tabular-nums">${mathProg}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-emerald-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-emerald-600" style="width:${mathProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-emerald-100/90 dark:border-slate-800 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>${mathQBank} Sheet Problems · 4 Mocks</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </button>

        <button onclick="openOrganicHub()" class="group text-left p-6 rounded-3xl rd-card rd-card-featured rd-card-interactive border-t-[4px] border-t-violet-500 bg-gradient-to-br from-violet-50/75 via-white to-white flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl bg-violet-600 text-white shadow-sm shadow-violet-500/25 flex items-center justify-center">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Active</span>
            </div>
            <div>
              <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">Organic Chemistry 1</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">PMC102 — Active Lectures 1–12, Final &amp; Oral Decks, ${orgMockCount} Full Mocks, reference sheets and ${orgVideoCount} videos.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-violet-600 dark:text-violet-400 tabular-nums">${orgProg}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-violet-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-violet-600" style="width:${orgProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-violet-100/90 dark:border-slate-800 text-xs font-bold text-violet-600 dark:text-violet-400">
              <span>${orgQBank} Questions · ${orgMockCount} Mocks</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </button>

        <button onclick="openAnalyticalHub()" class="group text-left p-6 rounded-3xl rd-card rd-card-featured rd-card-interactive border-t-[4px] border-t-cyan-500 bg-gradient-to-br from-cyan-50/75 via-white to-white flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl bg-cyan-600 text-white shadow-sm shadow-cyan-500/25 flex items-center justify-center">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6"/><path d="M10 3v7.4a2 2 0 0 1-.5 1.3L4 19a2 2 0 0 0 1.5 3.3h13A2 2 0 0 0 20 19l-5.5-7.3a2 2 0 0 1-.5-1.3V3"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Active</span>
            </div>
            <div>
              <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">Analytical Chemistry 1</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">PMCc101 — Lectures 1–12, Stoichiometry, Equilibrium, Anion &amp; Cation Schemes, ${anaMockCount} Mocks &amp; ${anaVideoCount} videos.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-cyan-600 dark:text-cyan-400 tabular-nums">${anaProg}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-cyan-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-cyan-600" style="width:${anaProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-cyan-100/90 dark:border-slate-800 text-xs font-bold text-cyan-600 dark:text-cyan-400">
              <span>${anaQBank} Questions · ${anaMockCount} Mocks</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </button>

        <button onclick="openOrientationHub()" class="group text-left p-6 rounded-3xl rd-card rd-card-featured rd-card-interactive border-t-[4px] border-t-amber-500 bg-gradient-to-br from-amber-50/75 via-white to-white flex flex-col justify-between gap-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl bg-amber-600 text-white shadow-sm shadow-amber-500/25 flex items-center justify-center">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Active</span>
            </div>
            <div>
              <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">Pharmacy Orientation</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">PCTc101 — Lectures 1–12, Dosage Forms, Prescriptions, Calculations, Ethics, Pharmacy Law, ${oriMockCount} Mocks &amp; ${oriVideoCount} videos.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">Progress</span><span class="text-amber-600 dark:text-amber-400 tabular-nums">${oriProg}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-amber-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-amber-600" style="width:${oriProg}%"></div></div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-amber-100/90 dark:border-slate-800 text-xs font-bold text-amber-600 dark:text-amber-400">
              <span>${oriQBank} Questions · ${oriMockCount} Mocks</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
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
        <button onclick="openIBSFolder('ibs-revision')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-indigo-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-600 dark:text-indigo-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-dojo-50 dark:bg-dojo-500/15 text-dojo-600 dark:text-indigo-300">${REVISION_QUESTIONS.length} Qs · Recommended</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">IBS Revision 1–12</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Slide-referenced revision banks covering all 12 lectures with instant Dojo feedback.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">${doneRev}/${REVISION_LECTURES.length} Done</span><span class="text-dojo-600 dark:text-indigo-400">${revPct}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-dojo-500" style="width:${revPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-dojo-600 dark:text-indigo-400"><span>Open Revision Dojo</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('ibs-lectures')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-violet-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${QUESTIONS.length} Qs · 11 Units</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">IBS Lectures 1–12</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Deep individual lecture banks with topic filtering and instant mark schemes.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] font-semibold"><span class="text-slate-500 dark:text-slate-400">${doneLecs}/${LECTURES.length} Done</span><span class="text-slate-700 dark:text-slate-300">${lecPct}%</span></div>
              <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-slate-800 dark:bg-slate-300" style="width:${lecPct}%"></div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"><span>Open Lecture Banks</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('mocks')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-emerald-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">7 Full Mocks</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Mock Exams 1–7</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Non-overlapping 66-question revision mocks in Dojo Mode or Timed Exam Mode.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-center">
              <div><div class="text-sm font-extrabold text-slate-900 dark:text-white">7</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Sets</div></div>
              <div><div class="text-sm font-extrabold text-slate-900 dark:text-white">${mockRuns}</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Runs</div></div>
              <div><div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">${bestMock}</div><div class="text-[10px] font-semibold text-slate-400 uppercase">Best</div></div>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400"><span>Open Mocks</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>

        <button onclick="openIBSFolder('ibs-videos')" class="group text-left p-6 rounded-3xl rd-card rd-card-interactive border-t-[3px] border-t-sky-500 flex flex-col justify-between gap-5">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <div class="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="3"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300">${IBS_VIDEOS.length} Videos · Instant Audio</span>
            </div>
            <div>
              <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">IBS Videos</h2>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Animated mechanism walkthroughs for every lecture (1–12) with instant studio neural narration &amp; notes.</p>
            </div>
          </div>
          <div class="space-y-2.5">
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span class="truncate">▶ All 11 Lectures · 69 Animated Chapters</span>
              <span class="text-[10px] font-mono text-sky-600 dark:text-sky-400 shrink-0 ml-2">HD 60fps</span>
            </div>
            <div class="flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400"><span>Open IBS Videos</span><span class="group-hover:translate-x-1 transition-transform">→</span></div>
          </div>
        </button>
      `;
    }

    function buildDeckCardHTML(item, pool, isRev, activeTypeFilter) {
      const allUnitQs = getIBSLectureQuestions(item.id, isRev);
      const offCnt = allUnitQs.filter(q => isOfficialQuestion(q)).length;
      const aiCnt = allUnitQs.length - offCnt;
      const filteredQs = activeTypeFilter && activeTypeFilter !== "all"
        ? allUnitQs.filter(q => q.type === activeTypeFilter)
        : allUnitQs;
      const rec = records.lectures[item.id];
      const solvedInDeck = allUnitQs.filter(q => records.solvedQuestions && records.solvedQuestions[q.id]).length;
      const counts = {
        mcq: allUnitQs.filter(q => q.type === "mcq").length,
        match: allUnitQs.filter(q => q.type === "match").length,
        quick: allUnitQs.filter(q => q.type === "quick").length,
        def: allUnitQs.filter(q => q.type === "def").length,
        short: allUnitQs.filter(q => q.type === "short").length,
        long: allUnitQs.filter(q => q.type === "long").length
      };
      const idArg = typeof item.id === "string" ? `'${item.id}'` : item.id;
      const modeLbl = globalStudyMode === "dojo" ? "Start Dojo →" : "Start Exam →";

      return `
        <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-dojo-50 text-dojo-600 dark:bg-dojo-500/20 dark:text-indigo-300">${escapeHtml(item.code)}</span>
                ${!isRev ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 tabular-nums">${offCnt} Official · ${aiCnt} AI Gen</span>` : `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">${offCnt} Official</span>`}
              </div>
              ${rec
                ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">Best ${rec.bestPct}% (${getLetterGrade(rec.bestPct)})</span>`
                : solvedInDeck > 0
                  ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 tabular-nums">${solvedInDeck}/${allUnitQs.length} solved</span>`
                  : `<span class="text-[11px] font-medium text-slate-400">New</span>`}
            </div>
            <div>
              <h3 class="font-display text-[15.5px] font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(item.title)}</h3>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(item.prof)}</p>
            </div>
            <div class="flex flex-wrap gap-1 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 pt-0.5">
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.mcq} MCQ</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.match} Match</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.quick} 1–2W</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.def} Def</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.short} Short</span>
              <span class="px-2 py-0.5 rounded-md bg-slate-100/90 dark:bg-slate-800/90">${counts.long} Long</span>
            </div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">${filteredQs.length} Qs${activeTypeFilter && activeTypeFilter !== "all" ? " filtered" : (solvedInDeck > 0 && rec ? ` · ${solvedInDeck} solved` : "")}</span>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="openLectureConfig(${idArg}, ${isRev})" title="Customize question types, timer & shuffle" class="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors">⚙</button>
              <button type="button" onclick="quickStartDeck(${idArg}, ${isRev})" ${filteredQs.length === 0 ? "disabled" : ""} class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 disabled:opacity-40 text-white text-xs font-bold shadow-sm transition-colors">
                ${modeLbl}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function renderRevisionFolder() {
      const grid = document.getElementById("revision-grid");
      const chip = document.getElementById("rev-total-chip");
      const q = (document.getElementById("rev-search-input")?.value || "").trim().toLowerCase();
      if (!grid) return;
      renderTypeFilterPills("rev-type-pills", revTypeFilter, "setRevTypeFilter");
      if (chip) chip.textContent = `${REVISION_QUESTIONS.length} Qs · ${REVISION_LECTURES.length} Units`;

      const list = q
        ? REVISION_LECTURES.filter(r => `${r.code} ${r.title} ${r.prof}`.toLowerCase().includes(q))
        : REVISION_LECTURES;

      grid.innerHTML = list.length
        ? list.map(r => buildDeckCardHTML(r, REVISION_QUESTIONS, true, revTypeFilter)).join("")
        : `<div class="col-span-full p-8 text-center text-sm text-slate-400 rounded-3xl rd-card">No revision units match "${escapeHtml(q)}".</div>`;
    }

    function renderDashboard() {
      const grid = document.getElementById("lecture-grid");
      const q = (document.getElementById("lec-search-input")?.value || "").trim().toLowerCase();
      if (!grid) return;
      renderTypeFilterPills("lec-type-pills", lecTypeFilter, "setLecTypeFilter");

      const done = LECTURES.filter(l => records.lectures[l.id]);
      const avg = done.length ? Math.round(done.reduce((s, l) => s + records.lectures[l.id].bestPct, 0) / done.length) : null;
      const best = done.length ? Math.max(...done.map(l => records.lectures[l.id].bestPct)) : null;

      document.getElementById("dash-completed").textContent = `${done.length} / ${LECTURES.length}`;
      document.getElementById("dash-avg").textContent = avg !== null ? `${avg}%` : "—";
      document.getElementById("dash-avg-letter").textContent = avg !== null ? `Grade ${getLetterGrade(avg)}` : "Start practicing";
      document.getElementById("dash-best").textContent = best !== null ? `${best}%` : "—";
      document.getElementById("dash-solved").textContent = String(records.totalSolved);

      const list = q
        ? LECTURES.filter(l => `${l.code} ${l.title} ${l.prof}`.toLowerCase().includes(q))
        : LECTURES;

      grid.innerHTML = list.length
        ? list.map(l => buildDeckCardHTML(l, QUESTIONS, false, lecTypeFilter)).join("")
        : `<div class="col-span-full p-8 text-center text-sm text-slate-400 rounded-3xl rd-card">No lectures match "${escapeHtml(q)}".</div>`;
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
          <div class="text-[10px] font-bold uppercase text-slate-400">Latest</div>
          <div class="font-display text-xl font-extrabold text-dojo-600 dark:text-indigo-400 tabular-nums">${latest.pct}%</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-bold uppercase text-slate-400">vs Previous</div>
          <div class="font-display text-xl font-extrabold ${delta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"} tabular-nums">${prev ? (delta >= 0 ? "+" : "") + delta + "%" : "First run"}</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-bold uppercase text-slate-400">Best Mock</div>
          <div class="font-display text-xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">${best}%</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div class="text-[10px] font-bold uppercase text-slate-400">Average</div>
          <div class="font-display text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">${avg}%</div>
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
          ${coords.length > 1 ? `<polyline fill="none" stroke="#4F46E5" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>` : ""}
          ${coords.map(c => `
            <circle cx="${c.x}" cy="${c.y}" r="5" fill="#4F46E5" stroke="#ffffff" stroke-width="2"/>
            <text x="${c.x}" y="${c.y - 10}" text-anchor="middle" font-size="10.5" fill="#4F46E5" font-weight="800">${c.pct}%</text>
            <text x="${c.x}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#94a3b8" font-weight="700">${c.lbl}</text>
          `).join("")}
        </svg>
      `;
    }

    function renderMockHub() {
      const grid = document.getElementById("mock-grid");
      const clearBtn = document.getElementById("btn-clear-mock-history");
      if (!grid) return;
      syncGlobalModeButtons();
      if (clearBtn) clearBtn.classList.toggle("hidden", !records.mockHistory.length);
      renderMockProgressChart("dash-mock-compare", "dash-mock-svg", "dash-mock-chart-card");

      const modeText = globalStudyMode === "dojo" ? "Dojo Mode" : "Exam Mode";
      const fixedCards = [1, 2, 3, 4, 5, 6].map(num => {
        const key = `mock-${num}`;
        const runs = records.mockHistory.filter(h => h.id === key);
        const best = runs.length ? Math.max(...runs.map(r => r.pct)) : null;
        return `
          <div class="p-5 rounded-3xl rd-card rd-card-interactive flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">Revision Mock ${num}</span>
                ${best !== null ? `<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">Best ${best}%</span>` : `<span class="text-[11px] text-slate-400">66 Questions</span>`}
              </div>
              <h3 class="font-display text-base font-extrabold text-slate-900 dark:text-white">Full IBS 1 Mock ${num}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Balanced 66-question set across all 11 revision units (3 MCQ, 1 Match, 1 1–2W, 1 Written per unit).</p>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${runs.length} attempt${runs.length === 1 ? "" : "s"} · ${modeText}</span>
              <button onclick="startFixedMock(${num})" class="px-4 py-2 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs font-bold shadow-sm transition-colors">Start Mock ${num} →</button>
            </div>
          </div>
        `;
      }).join("");

      const mock7Card = `
        <div class="md:col-span-2 p-6 rounded-3xl rd-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-dojo-200/80 dark:border-indigo-500/30 bg-dojo-50/40 dark:bg-dojo-500/[0.08]">
          <div class="space-y-1">
            <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-dojo-100 dark:bg-dojo-500/20 text-dojo-700 dark:text-indigo-300">Mock Exam 7 · Unlimited Shuffles</span>
            <h3 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Custom Random Revision Mock</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Pick 20, 30, or 45 shuffled questions from IBS Revision 1–12 in Dojo Mode or Exam Mode.</p>
          </div>
          <button onclick="openMockModal()" class="shrink-0 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 font-bold text-sm transition-opacity">Configure Mock 7 →</button>
        </div>
      `;

      grid.innerHTML = fixedCards + mock7Card;
    }

    // =========================================================================
    // 10. CONFIG MODALS & DOJO-FIRST EXAM BUILDERS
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

    // 1-Click ExamMate / RevisionDojo quick launch using active filter bar & Dojo Mode default!
    function quickStartDeck(lecId, isRev) {
      const meta = (isRev ? REVISION_LECTURES : LECTURES).find(x => x.id === lecId);
      if (!meta) return;
      const typeFilter = isRev ? revTypeFilter : lecTypeFilter;
      let selected = getIBSLectureQuestions(lecId, isRev).filter(q => typeFilter === "all" || q.type === typeFilter);
      if (!selected.length) {
        showToast("No questions match the selected filter.");
        return;
      }
      startExamSession({
        id: meta.id,
        title: `${meta.code}: ${meta.title}`,
        isMock: false,
        isRevision: !!isRev,
        mode: globalStudyMode,
        showTimer: globalStudyMode === "exam",
        questions: prioritizeOfficialFirst(selected).map(cloneAndShuffleQuestion),
        relaunch: () => quickStartDeck(lecId, isRev)
      });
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
      const meta = (isRev ? REVISION_LECTURES : LECTURES).find(x => x.id === lecId);
      if (!meta) return;

      const qs = getIBSLectureQuestions(lecId, isRev);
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

      selectConfigMode(selectedConfigMode || "dojo");
      openModal("modal-lecture-config");
    }

    function startConfiguredLecture() {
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

      let selected = getIBSLectureQuestions(activeConfigLec, activeConfigIsRev).filter(q => allowed.has(q.type));
      if (!selected.length) {
        showToast("No questions available for the selected types.");
        return;
      }
      const shouldShuffle = !!document.getElementById("cfg-shuffle")?.checked;
      selected = prioritizeOfficialFirst(selected, shouldShuffle);

      closeModal("modal-lecture-config");
      startExamSession({
        id: meta.id,
        title: `${meta.code}: ${meta.title}`,
        isMock: false,
        isRevision: activeConfigIsRev,
        mode: selectedConfigMode || "dojo",
        showTimer: !!document.getElementById("cfg-timer")?.checked,
        questions: selected.map(cloneAndShuffleQuestion),
        relaunch: () => startConfiguredLecture()
      });
    }

    function startAllRevisionExam() {
      const list = revTypeFilter === "all"
        ? REVISION_QUESTIONS
        : REVISION_QUESTIONS.filter(q => q.type === revTypeFilter);
      if (!list.length) { showToast("No questions match this filter."); return; }
      startExamSession({
        id: "rev-all",
        title: "Full IBS Revision 1–12 Practice",
        isMock: false,
        isRevision: true,
        mode: globalStudyMode,
        showTimer: globalStudyMode === "exam",
        questions: prioritizeOfficialFirst(list, true).map(cloneAndShuffleQuestion),
        relaunch: () => startAllRevisionExam()
      });
    }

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
        title: `Revision Mock ${mockNum} (All 12 Lectures)`,
        isMock: true,
        isRevision: true,
        mode: globalStudyMode,
        showTimer: true,
        questions: shuffle(chosen).map(cloneAndShuffleQuestion),
        relaunch: () => startFixedMock(mockNum)
      });
    }

    function selectMockLen(len) {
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
      selectMockMode(selectedMockMode || "dojo");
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
        mode: selectedMockMode || "dojo",
        showTimer: !!document.getElementById("mock-timer")?.checked,
        questions: picked,
        relaunch: () => startRandomMock()
      });
    }

    // =========================================================================
    // 11. DOJO & EXAM RUNNER (REVISIONDOJO × EXAMMATE)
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
        isMath: !!cfg.isMath,
        isOrganic: !!cfg.isOrganic,
        isAnalytical: !!cfg.isAnalytical,
        isOrientation: !!cfg.isOrientation,
        mode: cfg.mode || "dojo",
        showTimer: cfg.showTimer !== false,
        questions: cfg.questions,
        answers: {},
        flagged: new Set(),
        dojoChecked: {},
        dojoPending: {},
        mathHintsOpen: {},
        explainOpen: {},
        explainChats: {},
        explainLoading: {},
        aiGrades: {},
        overrides: {},
        trackedCloud: new Set(),
        countedSolved: new Set(),
        idx: Math.max(0, Math.min((cfg.questions?.length || 1) - 1, Number(cfg.startIdx) || 0)),
        elapsed: 0,
        submitted: false,
        relaunch: cfg.relaunch
      };
      paletteFilter = "all";

      document.getElementById("exam-header-title").textContent = currentExam.title;
      const badge = document.getElementById("exam-mode-badge");
      if (badge) {
        badge.textContent = currentExam.mode === "dojo" ? "⚡ Dojo Mode" : "⏱ Exam Mode";
        badge.className = currentExam.mode === "dojo"
          ? "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-dojo-50 text-dojo-600 dark:bg-dojo-500/20 dark:text-indigo-300"
          : "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300";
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
      if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") return currentExam.overrides[idx] !== undefined || ans === "done";
      if (q.type === "match") {
        if (!ans || typeof ans !== "object") return false;
        return q.pairs.every((_, pi) => Boolean(ans[pi]));
      }
      return typeof ans === "string" && ans.trim().length > 0;
    }

    function getLecShortLabel(lecId) {
      if (typeof ORIENTATION_UNITS !== "undefined") {
        const ori = ORIENTATION_UNITS.find(x => x.id === lecId);
        if (ori) return ori.code;
      }
      if (typeof ANALYTICAL_UNITS !== "undefined") {
        const a = ANALYTICAL_UNITS.find(x => x.id === lecId);
        if (a) return a.code;
      }
      if (typeof ORGANIC_UNITS !== "undefined") {
        const o = ORGANIC_UNITS.find(x => x.id === lecId);
        if (o) return o.code;
      }
      if (typeof MATH_UNITS !== "undefined") {
        const m = MATH_UNITS.find(x => x.id === lecId);
        if (m) return m.code;
      }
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
      long: { label: "Long Answer", cls: "bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300" },
      math: { label: "Notebook Problem", cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" },
      org: { label: "Mechanism / Structure", cls: "bg-violet-50 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300" },
      ana: { label: "Calculation / Scheme", cls: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300" },
      ori: { label: "Calculation / Case", cls: "bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300" }
    };

    function renderCurrentQuestion() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      const total = currentExam.questions.length;
      const q = currentExam.questions[idx];
      const ans = currentExam.answers[idx];
      const checkedDojo = currentExam.mode === "dojo" && !!currentExam.dojoChecked[idx];

      // Progress bar
      const answeredCnt = currentExam.questions.filter((_, i) => isQuestionAnswered(i)).length;
      const pct = Math.round(((idx + 1) / total) * 100);
      const fill = document.getElementById("exam-progress-fill");
      if (fill) fill.style.width = `${pct}%`;
      document.getElementById("palette-answered-count").textContent = `${answeredCnt} / ${total}`;

      // Meta chips
      document.getElementById("q-counter").textContent = `Q ${idx + 1} / ${total}`;
      const tm = TYPE_META[q.type] || TYPE_META.mcq;
      const typeChip = document.getElementById("q-type-chip");
      typeChip.textContent = q.type === "math"
        ? "Math Sheet"
        : (q.type === "org" || q.type === "ana" || q.type === "ori") && q.examWeight
          ? `${tm.label} · ${q.examWeight}`
          : tm.label;
      typeChip.className = `text-[11px] font-bold px-2.5 py-1 rounded-lg ${tm.cls}`;
      const sourceChip = document.getElementById("q-source-chip");
      if (sourceChip) {
        const srcMeta = getQuestionSourceMeta(q);
        sourceChip.textContent = srcMeta.label;
        sourceChip.className = `text-[11px] font-bold px-2.5 py-1 rounded-lg ${srcMeta.cls}`;
      }
      document.getElementById("q-pts-badge").textContent = `${q.pts} pt${q.pts === 1 ? "" : "s"}`;
      document.getElementById("q-lec-chip").textContent = getLecShortLabel(q.lec);

      const solvedChip = document.getElementById("q-solved-chip");
      if (solvedChip) {
        const prevStatus = records.solvedQuestions && q.id ? records.solvedQuestions[q.id] : null;
        if (prevStatus === "correct") {
          solvedChip.textContent = "✓ Solved";
          solvedChip.className = "text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
        } else if (prevStatus === "wrong") {
          solvedChip.textContent = "↺ Practiced";
          solvedChip.className = "text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300";
        } else {
          solvedChip.className = "hidden";
        }
      }

      // Flag button state
      const isFlagged = currentExam.flagged.has(idx);
      const flagBtn = document.getElementById("q-flag-btn");
      if (flagBtn) {
        flagBtn.className = isFlagged
          ? "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold transition-all min-h-[34px]"
          : "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-amber-400 text-xs font-semibold transition-all min-h-[34px]";
        document.getElementById("q-flag-text").textContent = isFlagged ? "Flagged" : "Flag";
      }

      // Report button subtle indicator if already reported
      const repBtn = document.getElementById("q-report-btn");
      if (repBtn) {
        const isRep = reportedQuestionIds.has(q.id);
        repBtn.querySelector("span").textContent = isRep ? "Reported" : "Report";
      }

      // Prompt
      const promptEl = document.getElementById("q-prompt");
      if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        promptEl.className = `math-prompt-box font-display text-[17px] sm:text-[19px] font-bold text-slate-900 dark:text-white leading-[1.6] mb-6 ${q.type === "org" || q.type === "ana" || q.type === "ori" ? "whitespace-pre-line" : ""}`;
        promptEl.innerHTML = formatMathProse(q.prompt);
      } else {
        promptEl.className = "font-display text-[17px] sm:text-[20px] font-bold text-slate-900 dark:text-white leading-[1.45] mb-6";
        promptEl.textContent = q.prompt;
      }

      // Visual-only Diagram (IBS diagrams OR Math SVG graphs like Sheet 3 Problem 4)
      const diagBox = document.getElementById("q-diagram-area");
      const diag = getQuestionDiagram(q);
      if (q.smiles || q.svgType) {
        diagBox.classList.remove("hidden");
        diagBox.innerHTML = `<div class="mb-5 p-3.5 rounded-2xl bg-violet-50/60 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/25">${renderOrganicMoleculesHTML(q.smiles, q.svgType)}</div>`;
      } else if (q.customSvg) {
        diagBox.classList.remove("hidden");
        diagBox.innerHTML = `
          <div class="mb-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
            ${q.customSvg}
          </div>
        `;
      } else if (diag) {
        diagBox.classList.remove("hidden");
        diagBox.innerHTML = `
          <div class="mb-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
            <div class="max-w-lg mx-auto">${diag.svg}</div>
            <div class="text-[11px] font-semibold text-center text-slate-500 dark:text-slate-400">${escapeHtml(diag.caption)}</div>
          </div>
        `;
      } else {
        diagBox.classList.add("hidden");
        diagBox.innerHTML = "";
      }

      // Input Area
      const inputArea = document.getElementById("q-input-area");
      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        inputArea.innerHTML = `<div class="space-y-2.5">${q.options.map((opt, oi) => {
          const picked = ans === oi;
          let cls = "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121621] hover:border-dojo-400/70 hover:bg-slate-50/70 dark:hover:bg-slate-800/40";
          let badgeCls = "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300";
          if (checkedDojo) {
            if (oi === q.answer) {
              cls = "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-500/15";
              badgeCls = "bg-emerald-600 text-white";
            } else if (picked && oi !== q.answer) {
              cls = "border-rose-500 bg-rose-50/70 dark:bg-rose-500/15";
              badgeCls = "bg-rose-600 text-white";
            }
          } else if (picked) {
            cls = "border-dojo-500 bg-dojo-50/60 dark:bg-dojo-500/15 ring-1 ring-dojo-500/30";
            badgeCls = "bg-dojo-500 text-white";
          }
          return `
            <button type="button" onclick="selectMCQ(${oi})" class="w-full text-left p-3.5 sm:p-4 rounded-2xl border-[1.5px] transition-all flex items-center gap-3.5 min-h-[54px] ${cls}">
              <span class="w-8 h-8 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${badgeCls}">${letters[oi]}</span>
              <span class="text-sm sm:text-[15px] font-medium text-slate-800 dark:text-slate-100 leading-snug">${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("")}</div>`;
      } else if (q.type === "match") {
        const map = (ans && typeof ans === "object") ? ans : {};
        inputArea.innerHTML = `<div class="space-y-3">${q.pairs.map((pair, pi) => `
          <div class="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="text-sm font-bold text-slate-900 dark:text-white sm:w-[40%]">${pi + 1}. ${escapeHtml(pair.term)}</div>
            <select onchange="updateMatchAnswer(${pi}, this.value)" class="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121621] text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:border-dojo-500">
              <option value="">— Select matching definition —</option>
              ${q.shuffledOptions.map(opt => `<option value="${escapeHtml(opt)}" ${map[pi] === opt ? "selected" : ""}>${escapeHtml(opt)}</option>`).join("")}
            </select>
          </div>
        `).join("")}</div>`;
      } else if (q.type === "math") {
        const hintOpen = !!currentExam.mathHintsOpen[idx];
        inputArea.innerHTML = `
          <div class="p-4 sm:p-5 rounded-2xl bg-slate-50/85 dark:bg-[#0E1322] border border-slate-200/80 dark:border-white/10 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-base shrink-0">📓</span>
                <div>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">Solve this problem in your notebook</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Work out the steps on paper first, then reveal the clear typeset solution below.</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                ${q.hint ? `<button type="button" onclick="toggleMathHint()" class="px-3 py-1.5 rounded-xl border ${hintOpen ? "border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200" : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-amber-400"} text-xs font-bold transition-colors">💡 ${hintOpen ? "Hide Hint" : "Hint"}</button>` : ""}
                <button type="button" onclick="openMathFormulaSheet()" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-indigo-400 text-xs font-bold transition-colors">📐 Formula Sheet</button>
              </div>
            </div>

            ${hintOpen && q.hint ? `
              <div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs sm:text-[13px] text-amber-900 dark:text-amber-200 leading-relaxed">
                <strong>Hint:</strong> ${formatMathProse(q.hint)}
              </div>
            ` : ""}

            ${!checkedDojo ? `
              <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
                <button type="button" onclick="revealMathSolution()" class="px-5 py-2.5 rounded-xl bg-dojo-500 hover:bg-dojo-600 text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-indigo-500/25 transition-all inline-flex items-center gap-2">
                  <span>Reveal Step-by-Step Solution</span>
                  <span>→</span>
                </button>
                <span class="text-[11px] text-slate-400 hidden sm:inline">or press <kbd class="kbd">Enter</kbd></span>
              </div>
            ` : ""}
          </div>
        `;
      } else if (q.type === "org") {
        const hintOpen = !!currentExam.mathHintsOpen[idx];
        inputArea.innerHTML = `
          <div class="p-4 sm:p-5 rounded-2xl bg-violet-50/75 dark:bg-violet-500/10 border border-violet-200/80 dark:border-violet-500/25 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center text-base shrink-0">📓</span>
                <div>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">Notebook Solve · PMC102</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Draw the structure / write the reaction or mechanism in your notebook, then compare with the worked answer.</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${q.hint ? `<button type="button" onclick="toggleMathHint()" class="px-3 py-1.5 rounded-xl border ${hintOpen ? "border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200" : "border-violet-200 dark:border-violet-500/30 bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-amber-400"} text-xs font-bold transition-colors">💡 ${hintOpen ? "Hide Hint" : "Hint"}</button>` : ""}
                <button type="button" onclick="openOrganicCheatSheet()" class="px-3 py-1.5 rounded-xl border border-violet-200 dark:border-violet-500/30 bg-white dark:bg-white/[0.05] text-violet-700 dark:text-violet-300 text-xs font-bold transition-colors">🧪 Cheat Sheets</button>
              </div>
            </div>
            ${hintOpen && q.hint ? `<div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs sm:text-[13px] text-amber-900 dark:text-amber-200 leading-relaxed"><strong>Hint:</strong> ${formatMathProse(q.hint)}</div>` : ""}
            ${!checkedDojo ? `<div class="pt-1 flex flex-wrap items-center justify-between gap-2"><button type="button" onclick="revealMathSolution()" class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-violet-500/25 transition-all">Reveal Structure &amp; Solution →</button><span class="text-[11px] text-slate-400 hidden sm:inline">or press <kbd class="kbd">Enter</kbd></span></div>` : ""}
          </div>
        `;
      } else if (q.type === "ana") {
        const hintOpen = !!currentExam.mathHintsOpen[idx];
        inputArea.innerHTML = `
          <div class="p-4 sm:p-5 rounded-2xl bg-cyan-50/75 dark:bg-cyan-500/10 border border-cyan-200/80 dark:border-cyan-500/25 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 flex items-center justify-center text-base shrink-0">📓</span>
                <div>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">Notebook Solve · PMCc101</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Work out the calculation, separation scheme, or justification in your notebook, then reveal the full solution.</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${q.hint ? `<button type="button" onclick="toggleMathHint()" class="px-3 py-1.5 rounded-xl border ${hintOpen ? "border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200" : "border-cyan-200 dark:border-cyan-500/30 bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-amber-400"} text-xs font-bold transition-colors">💡 ${hintOpen ? "Hide Hint" : "Hint"}</button>` : ""}
                <button type="button" onclick="openAnalyticalCheatSheet()" class="px-3 py-1.5 rounded-xl border border-cyan-200 dark:border-cyan-500/30 bg-white dark:bg-white/[0.05] text-cyan-700 dark:text-cyan-300 text-xs font-bold transition-colors">📋 Ref Sheets</button>
              </div>
            </div>
            ${hintOpen && q.hint ? `<div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs sm:text-[13px] text-amber-900 dark:text-amber-200 leading-relaxed"><strong>Hint:</strong> ${formatMathProse(q.hint)}</div>` : ""}
            ${!checkedDojo ? `<div class="pt-1 flex flex-wrap items-center justify-between gap-2"><button type="button" onclick="revealMathSolution()" class="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-cyan-500/25 transition-all">Reveal Worked Solution →</button><span class="text-[11px] text-slate-400 hidden sm:inline">or press <kbd class="kbd">Enter</kbd></span></div>` : ""}
          </div>
        `;
      } else if (q.type === "ori") {
        const hintOpen = !!currentExam.mathHintsOpen[idx];
        inputArea.innerHTML = `
          <div class="p-4 sm:p-5 rounded-2xl bg-amber-50/75 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center text-base shrink-0">📓</span>
                <div>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">Notebook Solve · PCTc101</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Work out the calculation or structured answer in your notebook, then reveal the full step-by-step model solution.</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${q.hint ? `<button type="button" onclick="toggleMathHint()" class="px-3 py-1.5 rounded-xl border ${hintOpen ? "border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200" : "border-amber-200 dark:border-amber-500/30 bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-amber-400"} text-xs font-bold transition-colors">💡 ${hintOpen ? "Hide Hint" : "Hint"}</button>` : ""}
                <button type="button" onclick="openOrientationCheatSheet()" class="px-3 py-1.5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-white dark:bg-white/[0.05] text-amber-800 dark:text-amber-300 text-xs font-bold transition-colors">📋 Ref Sheets</button>
              </div>
            </div>
            ${hintOpen && q.hint ? `<div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs sm:text-[13px] text-amber-900 dark:text-amber-200 leading-relaxed"><strong>Hint:</strong> ${formatMathProse(q.hint)}</div>` : ""}
            ${!checkedDojo ? `<div class="pt-1 flex flex-wrap items-center justify-between gap-2"><button type="button" onclick="revealMathSolution()" class="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-amber-500/25 transition-all">Reveal Worked Solution →</button><span class="text-[11px] text-slate-400 hidden sm:inline">or press <kbd class="kbd">Enter</kbd></span></div>` : ""}
          </div>
        `;
      } else if (q.type === "quick") {
        inputArea.innerHTML = `
          <div class="space-y-2">
            <input id="quick-answer-input" type="text" value="${escapeHtml(ans || "")}" oninput="updateTextAnswer(this.value)" placeholder="Type your 1–2 word answer…" autocomplete="off" class="w-full px-4 py-3.5 rounded-2xl border-[1.5px] border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-dojo-500 focus:bg-white dark:focus:bg-[#121621] transition-all" />
            <div class="text-[11px] text-slate-400">Case-insensitive · Accepts synonyms &amp; minor typos · Press <span class="kbd">Enter</span> to ${currentExam.mode === "dojo" && !checkedDojo ? "check" : "advance"}</div>
          </div>
        `;
        setTimeout(() => document.getElementById("quick-answer-input")?.focus(), 20);
      } else {
        const val = typeof ans === "string" ? ans : "";
        const words = val.trim() ? val.trim().split(/\s+/).length : 0;
        const rows = q.type === "long" ? 6 : q.type === "short" ? 4 : 3;
        const tip = q.type === "def"
          ? `<div class="mb-2.5 text-xs font-medium text-dojo-700 dark:text-indigo-300 bg-dojo-50/70 dark:bg-dojo-500/10 px-3 py-2 rounded-xl border border-dojo-200/60 dark:border-indigo-500/20">Write 1–2 concise sentences covering every point asked in the prompt.</div>`
          : "";
        inputArea.innerHTML = `
          ${tip}
          <textarea id="written-answer-input" rows="${rows}" oninput="updateTextAnswer(this.value)" placeholder="Write your answer clearly…" class="w-full p-4 rounded-2xl border-[1.5px] border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900 text-sm sm:text-[15px] font-medium text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:border-dojo-500 focus:bg-white dark:focus:bg-[#121621] transition-all">${escapeHtml(val)}</textarea>
          <div class="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
            <span><span class="kbd">Shift</span> + <span class="kbd">Enter</span> for new line</span>
            <span id="written-word-count" class="font-semibold tabular-nums">${words} word${words === 1 ? "" : "s"}</span>
          </div>
        `;
      }

      // Slide Source Footer + subtle Out-of-syllabus report link
      document.getElementById("q-source-bar").innerHTML = `
        <span class="flex items-center gap-1.5"><span>📄</span><span>${escapeHtml(getQuestionSlideLabel(q))}</span></span>
        <button type="button" onclick="openReportCurrentQuestion()" class="text-[11px] font-semibold text-slate-400 hover:text-rose-500 transition-colors">Not in syllabus? Report</button>
      `;

      // Nav & Dojo buttons
      document.getElementById("btn-prev").disabled = idx === 0;
      const isLast = idx === total - 1;
      document.getElementById("btn-next").classList.toggle("hidden", isLast);
      document.getElementById("btn-submit-inline").classList.toggle("hidden", !isLast);

      const dojoCheckBtn = document.getElementById("btn-dojo-check");
      const dojoPeekBtn = document.getElementById("btn-dojo-peek");
      const dojoExplainBtn = document.getElementById("btn-dojo-explain");
      const showDojoCheck = currentExam.mode === "dojo" && !checkedDojo && !currentExam.dojoPending[idx] && q.type !== "mcq" && q.type !== "math" && q.type !== "org" && q.type !== "ana" && q.type !== "ori";
      const showDojoPeek = currentExam.mode === "dojo" && !checkedDojo && !currentExam.dojoPending[idx] && q.type !== "math" && q.type !== "org" && q.type !== "ana" && q.type !== "ori";
      if (dojoCheckBtn) dojoCheckBtn.classList.toggle("hidden", !showDojoCheck);
      if (dojoPeekBtn) dojoPeekBtn.classList.toggle("hidden", !showDojoPeek);
      if (dojoExplainBtn) dojoExplainBtn.classList.toggle("hidden", !showDojoPeek);

      renderDojoFeedback();
      renderPalette();
      const card = document.getElementById("question-card");
      if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        renderMathInto(card);
      }
      if (q.smiles || q.svgType || q.answerSmiles) {
        hydrateSmilesSvgs(card);
      }
    }

    function trackDojoAnswerOnce(idx) {
      if (!currentExam || currentExam.trackedCloud.has(idx)) return;
      const q = currentExam.questions[idx];
      const ev = getEffectiveScore(idx);
      const isCorrect = ev.earned >= q.pts;
      currentExam.trackedCloud.add(idx);
      window.PharmaCloud?.trackQuestionAnswered(q, isCorrect);

      // Persist solved progress immediately so Dojo answers are saved locally & to Google even before clicking Finish
      if (q && q.id) {
        if (!records.solvedQuestions || typeof records.solvedQuestions !== "object") {
          records.solvedQuestions = {};
        }
        records.solvedQuestions[q.id] = isCorrect ? "correct" : "wrong";
      }
      if (!currentExam.countedSolved.has(idx)) {
        currentExam.countedSolved.add(idx);
        records.totalSolved = (Number(records.totalSolved) || 0) + 1;
        recordDailySolved(1);
        saveRecords();
        updateSidebarWidgets();
      }
    }

    function selectMCQ(optIdx) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.answers[idx] = optIdx;
      if (currentExam.mode === "dojo") {
        currentExam.dojoChecked[idx] = true;
        trackDojoAnswerOnce(idx);
      }
      renderCurrentQuestion();
    }

    function peekMarkScheme() {
      if (!currentExam || currentExam.mode !== "dojo") return;
      currentExam.dojoChecked[currentExam.idx] = true;
      renderCurrentQuestion();
    }

    function toggleMathHint() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.mathHintsOpen[idx] = !currentExam.mathHintsOpen[idx];
      renderCurrentQuestion();
    }

    function revealMathSolution() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.dojoChecked[idx] = true;
      renderCurrentQuestion();
    }

    function setMathSelfScore(score) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      const q = currentExam.questions[idx];
      currentExam.overrides[idx] = score;
      currentExam.answers[idx] = "done";
      currentExam.dojoChecked[idx] = true;

      const isCorrect = score >= q.pts;
      if (q && q.id) {
        if (!records.solvedQuestions || typeof records.solvedQuestions !== "object") {
          records.solvedQuestions = {};
        }
        records.solvedQuestions[q.id] = isCorrect ? "correct" : "wrong";
      }
      if (!currentExam.countedSolved.has(idx)) {
        currentExam.countedSolved.add(idx);
        records.totalSolved = (Number(records.totalSolved) || 0) + 1;
        recordDailySolved(1);
      }
      if (!currentExam.trackedCloud.has(idx)) {
        currentExam.trackedCloud.add(idx);
        window.PharmaCloud?.trackQuestionAnswered(q, isCorrect);
      }
      saveRecords();
      updateSidebarWidgets();
      renderCurrentQuestion();
    }

    function openExplainDirectly() {
      if (!currentExam || currentExam.mode !== "dojo") return;
      const idx = currentExam.idx;
      currentExam.dojoChecked[idx] = true;
      currentExam.explainOpen[idx] = true;
      renderCurrentQuestion();
    }

    function toggleDojoExplain() {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.explainOpen[idx] = !currentExam.explainOpen[idx];
      renderDojoFeedback();
    }

    function formatTutorMarkdown(rawText) {
      const safe = escapeHtml(rawText || "");
      const lines = safe.split(/\r?\n/);
      let html = "";
      let inList = false;
      for (const line of lines) {
        const trimmed = line.trim();
        const bullet = trimmed.match(/^[-*•]\s+(.*)$/);
        if (bullet) {
          if (!inList) { html += `<ul class="list-disc pl-4 space-y-1 my-1.5">`; inList = true; }
          const formatted = bullet[1]
            .replace(/\*\*(.+?)\*\*/g, `<strong class="font-bold text-slate-900 dark:text-white">$1</strong>`)
            .replace(/`([^`]+)`/g, `<code class="px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700/70 text-[11px] font-mono">$1</code>`);
          html += `<li>${formatted}</li>`;
        } else {
          if (inList) { html += `</ul>`; inList = false; }
          if (!trimmed) continue;
          const formatted = trimmed
            .replace(/\*\*(.+?)\*\*/g, `<strong class="font-bold text-slate-900 dark:text-white">$1</strong>`)
            .replace(/`([^`]+)`/g, `<code class="px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700/70 text-[11px] font-mono">$1</code>`);
          html += `<p class="mb-1.5 last:mb-0">${formatted}</p>`;
        }
      }
      if (inList) html += `</ul>`;
      return html || safe;
    }

    function buildReadyExplanationHTML(q, idx) {
      const answered = isQuestionAnswered(idx);
      const userAns = currentExam.answers[idx];
      const lecObj =
        (typeof ORIENTATION_UNITS !== "undefined" ? ORIENTATION_UNITS.find(x => x.id === q.lec) : null) ||
        (typeof ANALYTICAL_UNITS !== "undefined" ? ANALYTICAL_UNITS.find(x => x.id === q.lec) : null) ||
        (typeof ORGANIC_UNITS !== "undefined" ? ORGANIC_UNITS.find(x => x.id === q.lec) : null) ||
        (typeof MATH_UNITS !== "undefined" ? MATH_UNITS.find(x => x.id === q.lec) : null) ||
        REVISION_LECTURES.find(x => x.id === q.lec) ||
        LECTURES.find(x => x.id === q.lec);
      const lecTitle = lecObj ? `${lecObj.code} — ${lecObj.title}` : getLecShortLabel(q.lec);
      const blocks = [];

      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        const correctText = q.options[q.answer];
        blocks.push(`
          <div class="p-3 rounded-xl bg-emerald-50/75 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/25">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">Why ${letters[q.answer]} is Correct</div>
            <div class="font-semibold text-slate-900 dark:text-white">${letters[q.answer]}. ${escapeHtml(correctText)}</div>
            ${q.explanation ? `<p class="mt-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHtml(q.explanation)}</p>` : ""}
          </div>
        `);
        const distractors = q.options
          .map((opt, oi) => oi === q.answer ? null : `<li><span class="font-bold text-slate-700 dark:text-slate-200">${letters[oi]}.</span> ${escapeHtml(opt)}</li>`)
          .filter(Boolean)
          .join("");
        if (distractors) {
          blocks.push(`
            <div class="space-y-1">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Other Choices (Not the Answer Here)</div>
              <ul class="space-y-1 text-slate-600 dark:text-slate-300 pl-1">${distractors}</ul>
            </div>
          `);
        }
      } else if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        const stepLines = (q.steps || []).map((st, si) => `
          <div class="p-2.5 rounded-xl bg-white dark:bg-[#141827] border border-slate-200/70 dark:border-white/10">
            <div class="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">Step ${si + 1}: ${escapeHtml(st.title)}</div>
            <div class="math-step-eq text-slate-900 dark:text-white overflow-x-auto">$$${st.math}$$</div>
          </div>
        `).join("");
        blocks.push(`
          <div class="space-y-2">
            ${q.hint ? `<div class="text-xs text-slate-600 dark:text-slate-300"><strong>Key Strategy:</strong> ${formatMathProse(q.hint)}</div>` : ""}
            ${stepLines}
            ${q.type === "org" && q.answerSmiles ? `<div class="p-3 rounded-xl bg-violet-50/75 dark:bg-violet-500/10 border border-violet-200/80 dark:border-violet-500/25"><div class="text-[11px] font-extrabold uppercase text-violet-700 dark:text-violet-300 mb-2">Answer Structure(s)</div>${renderOrganicMoleculesHTML(q.answerSmiles, null)}</div>` : ""}
            <div class="p-3 rounded-xl bg-emerald-50/75 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/25 math-final-box">
              <div class="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-0.5">Final Answer</div>
              <div class="text-slate-900 dark:text-white overflow-x-auto">$$${q.finalAnswer}$$</div>
            </div>
            ${(q.type === "org" || q.type === "ana" || q.type === "ori") && q.explanation ? `<p class="text-slate-600 dark:text-slate-300 leading-relaxed"><strong>Exam Pearl:</strong> ${escapeHtml(q.explanation)}</p>` : ""}
          </div>
        `);
      } else if (q.type === "match") {
        const pairLines = (q.pairs || []).map(p => `<li class="flex items-start gap-2"><span class="text-indigo-500 font-bold">→</span><span><strong class="text-slate-900 dark:text-white">${escapeHtml(p.term ?? p[0] ?? "")}</strong>: ${escapeHtml(p.match ?? p[1] ?? "")}</span></li>`).join("");
        blocks.push(`
          <div class="space-y-2">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">Complete Matched Pairs</div>
            <ul class="space-y-1.5 text-slate-700 dark:text-slate-200">${pairLines}</ul>
            ${q.explanation ? `<p class="pt-1 text-slate-600 dark:text-slate-300 leading-relaxed"><strong>Key Concept:</strong> ${escapeHtml(q.explanation)}</p>` : ""}
          </div>
        `);
      } else {
        blocks.push(`
          <div class="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/75 dark:border-indigo-500/25 space-y-1.5">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Complete Answer Explained</div>
            <div class="text-slate-900 dark:text-white leading-relaxed font-medium">${escapeHtml(q.modelAnswer || (Array.isArray(q.accepted) ? q.accepted[0] : "") || "")}</div>
            ${q.explanation ? `<p class="text-slate-600 dark:text-slate-300 leading-relaxed pt-1 border-t border-indigo-200/50 dark:border-indigo-500/20">${escapeHtml(q.explanation)}</p>` : ""}
          </div>
        `);

        if (Array.isArray(q.rubric) && q.rubric.length) {
          const normUser = typeof userAns === "string" ? userAns.toLowerCase() : "";
          const ptsHtml = q.rubric.map((r, ri) => {
            const keys = Array.isArray(r.keys) ? r.keys : [];
            const hit = answered && normUser && keys.some(k => normUser.includes(String(k).toLowerCase()));
            const icon = answered
              ? (hit
                  ? `<span class="shrink-0 w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 inline-flex items-center justify-center text-[10px] font-extrabold mt-0.5">✓</span>`
                  : `<span class="shrink-0 w-4 h-4 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 inline-flex items-center justify-center text-[10px] font-extrabold mt-0.5">+</span>`)
              : `<span class="shrink-0 w-4 h-4 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center text-[10px] font-extrabold mt-0.5">${ri + 1}</span>`;
            const hint = answered && !hit ? `<span class="ml-1.5 text-[10.5px] font-semibold text-amber-700 dark:text-amber-300">(add this point)</span>` : "";
            return `<div class="flex items-start gap-2">${icon}<span class="text-slate-700 dark:text-slate-200">${escapeHtml(r.label)}${hint}</span></div>`;
          }).join("");
          blocks.push(`
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Exam Checklist (${q.rubric.length} Key Point${q.rubric.length === 1 ? "" : "s"})</div>
              <div class="space-y-1.5">${ptsHtml}</div>
            </div>
          `);
        }
      }

      blocks.push(`
        <div class="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200/70 dark:border-slate-800">
          <span>📚</span>
          <span><strong>Topic:</strong> ${escapeHtml(lecTitle)}</span>
          ${q.slide ? `<span>·</span><span>${escapeHtml(q.slide)}</span>` : ""}
        </div>
      `);

      return blocks.join("");
    }

    function buildQuestionTutorContext(q, idx) {
      const lecStr = String(q.lec || "");
      const courseName = lecStr.startsWith("ori-")
        ? "Course: PCTc101 Pharmacy Orientation, Legislation & Ethics (BUE)"
        : lecStr.startsWith("org-")
          ? "Course: PMC102 Organic Chemistry 1 (BUE)"
          : lecStr.startsWith("ana-")
            ? "Course: PMCc101 Pharmaceutical Analytical Chemistry 1 (BUE)"
            : lecStr.startsWith("math-")
              ? "Course: MTH101 Mathematics (BUE)"
              : "Course: IBS 1 Integrated Body System 1 (BUE)";
      const lines = [
        courseName,
        `Question Type: ${q.type}`,
        `Lecture: ${getLecShortLabel(q.lec)}`,
        q.slide ? `Slide Reference: ${q.slide}` : "",
        `Question: ${q.prompt}`
      ];
      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        lines.push("Options: " + q.options.map((o, i) => `${letters[i]}. ${o}`).join(" | "));
        lines.push(`Correct Answer: ${letters[q.answer]}. ${q.options[q.answer]}`);
        if (q.explanation) lines.push(`Explanation: ${q.explanation}`);
        if (typeof currentExam.answers[idx] === "number") {
          lines.push(`Student Selected: ${letters[currentExam.answers[idx]]}. ${q.options[currentExam.answers[idx]]}`);
        }
      } else if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        if (q.hint) lines.push(`Strategy Hint: ${q.hint}`);
        if (Array.isArray(q.steps)) {
          lines.push("Worked Steps:\n" + q.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.math}`).join("\n"));
        }
        if (q.answerSmiles) {
          const answers = typeof q.answerSmiles === "string" ? [{ smiles: q.answerSmiles, label: "" }] : q.answerSmiles;
          lines.push("Answer Structure SMILES: " + answers.map(a => `${a.label ? `${a.label}: ` : ""}${a.smiles}`).join(" | "));
        }
        if (q.finalAnswer) lines.push(`Final Answer: ${q.finalAnswer}`);
        if ((q.type === "org" || q.type === "ana" || q.type === "ori") && q.explanation) lines.push(`Exam Pearl: ${q.explanation}`);
      } else if (q.type === "match") {
        lines.push("Correct Pairs: " + (q.pairs || []).map(p => `${p.term ?? p[0] ?? ""} = ${p.match ?? p[1] ?? ""}`).join("; "));
        if (q.explanation) lines.push(`Explanation: ${q.explanation}`);
      } else {
        if (q.modelAnswer) lines.push(`Model Answer: ${q.modelAnswer}`);
        if (Array.isArray(q.rubric) && q.rubric.length) {
          lines.push("Key Points Required: " + q.rubric.map(r => r.label).join("; "));
        }
        if (q.explanation) lines.push(`Explanation: ${q.explanation}`);
        if (typeof currentExam.answers[idx] === "string" && currentExam.answers[idx].trim()) {
          lines.push(`Student's Typed Answer: ${currentExam.answers[idx].trim()}`);
        }
      }
      return lines.filter(Boolean).join("\n");
    }

    function renderExplainPanelHTML(q, idx) {
      if (!currentExam.explainOpen[idx]) return "";
      const readyHtml = buildReadyExplanationHTML(q, idx);
      const msgs = currentExam.explainChats[idx] || [];
      const isLoading = !!currentExam.explainLoading[idx];
      const answered = isQuestionAnswered(idx);

      const chatBubbles = msgs.map(m => {
        if (m.role === "user") {
          return `
            <div class="flex justify-end">
              <div class="max-w-[85%] px-3.5 py-2 rounded-2xl rounded-br-md bg-dojo-500 text-white text-xs sm:text-[13px] leading-relaxed shadow-sm">${escapeHtml(m.text)}</div>
            </div>
          `;
        }
        if (m.isError) {
          return `
            <div class="flex justify-start">
              <div class="max-w-[92%] px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs leading-relaxed space-y-2">
                <div>${escapeHtml(m.text)}</div>
                ${m.needsKeyOrBilling ? `
                  <div class="flex flex-wrap items-center gap-1.5 pt-1">
                    <input id="inline-gemini-key-input" type="password" placeholder="Paste Gemini API key (AIza…)…" class="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg border border-rose-300/70 dark:border-white/15 bg-white dark:bg-[#141827] text-slate-900 dark:text-white text-[11px] focus:outline-none" />
                    <button type="button" onclick="saveInlineGeminiKey()" class="px-2.5 py-1.5 rounded-lg bg-dojo-500 hover:bg-dojo-600 text-white text-[11px] font-bold">Save &amp; Retry</button>
                  </div>
                ` : ""}
              </div>
            </div>
          `;
        }
        return `
          <div class="flex justify-start">
            <div class="max-w-[92%] px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white dark:bg-[#161A29] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed shadow-sm">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 mb-1 flex items-center gap-1"><span>✨</span><span>Gemini Tutor</span></div>
              ${formatTutorMarkdown(m.text)}
            </div>
          </div>
        `;
      }).join("");

      const loadingBubble = isLoading ? `
        <div class="flex justify-start">
          <div class="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white dark:bg-[#161A29] border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold flex items-center gap-2">
            <span class="inline-block animate-spin">✨</span>
            <span>Gemini is explaining…</span>
          </div>
        </div>
      ` : "";

      return `
        <div id="dojo-explain-drawer" class="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-[#0E1220] border border-indigo-200/80 dark:border-indigo-500/30 space-y-4 text-xs sm:text-[13px] shadow-sm">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 inline-flex items-center justify-center text-sm">💡</span>
              <span class="font-display font-extrabold text-slate-900 dark:text-white text-sm">Ready Explanation</span>
            </div>
            <button type="button" onclick="toggleDojoExplain()" class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors">Hide ✕</button>
          </div>

          <div class="space-y-3">
            ${readyHtml}
          </div>

          <!-- Follow-up Chat with Gemini AI Tutor -->
          <div class="pt-3.5 border-t border-slate-200/80 dark:border-white/10 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100 text-xs">
                <span>✨</span>
                <span>Need more help? Talk to Gemini</span>
              </div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">Gemini API Connected</span>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button type="button" ${isLoading ? "disabled" : ""} onclick="askGeminiFollowUp('Explain this in super simple everyday words for a Year 1 Pharmacy student.')" class="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] hover:border-indigo-400 dark:hover:border-indigo-400/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 transition-colors">✨ Explain simpler</button>
              <button type="button" ${isLoading ? "disabled" : ""} onclick="askGeminiFollowUp('Give me a quick memory trick or mnemonic to remember this for my exam.')" class="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] hover:border-indigo-400 dark:hover:border-indigo-400/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 transition-colors">🧠 Memory trick</button>
              <button type="button" ${isLoading ? "disabled" : ""} onclick="askGeminiFollowUp('Give me a real clinical or pharmacy example so this sticks.')" class="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] hover:border-indigo-400 dark:hover:border-indigo-400/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 transition-colors">💊 Clinical example</button>
              ${answered ? `<button type="button" ${isLoading ? "disabled" : ""} onclick="askGeminiFollowUp('Look at my answer and tell me kindly what I got right and what I should add to get full marks.')" class="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.05] hover:border-indigo-400 dark:hover:border-indigo-400/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 transition-colors">📝 Review my answer</button>` : ""}
            </div>

            ${(msgs.length || isLoading) ? `<div id="explain-chat-thread" class="space-y-2.5 max-h-72 overflow-y-auto pr-1">${chatBubbles}${loadingBubble}</div>` : ""}

            <form onsubmit="submitExplainChatForm(event)" class="flex items-center gap-2">
              <input id="explain-chat-input" type="text" autocomplete="off" ${isLoading ? "disabled" : ""} placeholder="Ask Gemini a follow-up question…" class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#141827] text-xs sm:text-[13px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-dojo-500 disabled:opacity-60" />
              <button type="submit" ${isLoading ? "disabled" : ""} class="shrink-0 px-4 py-2.5 rounded-xl bg-dojo-500 hover:bg-dojo-600 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-colors">Ask Gemini →</button>
            </form>
          </div>
        </div>
      `;
    }

    function submitExplainChatForm(event) {
      if (event) event.preventDefault();
      const inp = document.getElementById("explain-chat-input");
      const text = (inp?.value || "").trim();
      if (!text) return;
      if (inp) inp.value = "";
      askGeminiFollowUp(text);
    }

    function saveInlineGeminiKey() {
      const inp = document.getElementById("inline-gemini-key-input");
      const val = (inp?.value || "").trim();
      if (!val) {
        showToast("Please paste a valid Gemini API key first.");
        return;
      }
      try { localStorage.setItem(AI_KEY_STORAGE, val); } catch (e) {}
      showToast("Gemini API key saved! Retrying your question…");
      if (!currentExam) return;
      const idx = currentExam.idx;
      const chat = currentExam.explainChats[idx] || [];
      const lastUser = [...chat].reverse().find(m => m.role === "user");
      // Remove trailing error + duplicate user prompt so retry stays clean
      currentExam.explainChats[idx] = chat.filter(m => !m.isError);
      if (lastUser) {
        const lastIdx = currentExam.explainChats[idx].lastIndexOf(lastUser);
        if (lastIdx >= 0) currentExam.explainChats[idx].splice(lastIdx, 1);
        askGeminiFollowUp(lastUser.text);
      } else {
        renderDojoFeedback();
      }
    }

    async function askGeminiFollowUp(promptText) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      const q = currentExam.questions[idx];
      const msg = String(promptText || "").trim();
      if (!msg || currentExam.explainLoading[idx]) return;

      if (!currentExam.explainChats[idx]) currentExam.explainChats[idx] = [];
      const priorHistory = currentExam.explainChats[idx]
        .filter(m => !m.isError)
        .map(m => ({ role: m.role, text: m.text }));

      currentExam.explainChats[idx].push({ role: "user", text: msg });
      currentExam.explainLoading[idx] = true;
      renderDojoFeedback();
      const thread = document.getElementById("explain-chat-thread");
      if (thread) thread.scrollTop = thread.scrollHeight;

      try {
        if (!window.PharmaCloud?.askGeminiTutor) {
          throw new Error("Gemini API client is still loading — please try again in a second.");
        }
        const res = await window.PharmaCloud.askGeminiTutor({
          questionContext: buildQuestionTutorContext(q, idx),
          history: priorHistory,
          userMessage: msg
        });
        if (!currentExam) return;
        if (res.ok && res.text) {
          currentExam.explainChats[idx].push({ role: "model", text: res.text });
        } else {
          currentExam.explainChats[idx].push({ role: "model", isError: true, needsKeyOrBilling: !!res.needsKeyOrBilling, text: res.error || "Could not get a reply from Gemini right now." });
        }
      } catch (err) {
        if (!currentExam) return;
        currentExam.explainChats[idx].push({ role: "model", isError: true, text: err?.message || "Could not reach Gemini right now." });
      } finally {
        if (currentExam) {
          currentExam.explainLoading[idx] = false;
          if (currentExam.idx === idx) {
            renderDojoFeedback();
            const t2 = document.getElementById("explain-chat-thread");
            if (t2) t2.scrollTop = t2.scrollHeight;
          }
        }
      }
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
      currentExam.questions.forEach((q, i) => {
        const done = isQuestionAnswered(i);
        const flagged = currentExam.flagged.has(i);
        if (paletteFilter === "unanswered" && done) return;
        if (paletteFilter === "flagged" && !flagged) return;

        const isCur = i === currentExam.idx;
        let cls = "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700";
        if (currentExam.mode === "dojo" && currentExam.dojoChecked[i] && done) {
          const sc = getEffectiveScore(i);
          if (sc.earned >= q.pts) cls = "bg-emerald-500 text-white border-emerald-500";
          else if (sc.earned > 0) cls = "bg-amber-500 text-white border-amber-500";
          else cls = "bg-rose-500 text-white border-rose-500";
        } else if (done) {
          cls = "bg-dojo-500 text-white border-dojo-500";
        }
        if (isCur) cls += " ring-2 ring-slate-900 dark:ring-white ring-offset-1 dark:ring-offset-[#121621]";
        items.push(`
          <button type="button" onclick="jumpToQuestion(${i})" class="relative h-8 rounded-lg border text-xs font-bold transition-all tabular-nums ${cls} ${flagged ? "pal-flagged-dot" : ""}">${i + 1}</button>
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
        showToast("Enter or select an answer first, or tap Mark Scheme.");
        return;
      }

      if (q.type === "mcq" || q.type === "match") {
        currentExam.dojoChecked[idx] = true;
        trackDojoAnswerOnce(idx);
        renderCurrentQuestion();
        return;
      }

      if (q.type === "quick") {
        const ev = evaluateSingleQuestion(q, currentExam.answers[idx]);
        if (ev.earned >= q.pts || !hasGeminiBackend()) {
          currentExam.dojoChecked[idx] = true;
          trackDojoAnswerOnce(idx);
          renderCurrentQuestion();
          return;
        }
      }

      if (!hasGeminiBackend()) {
        currentExam.dojoChecked[idx] = true;
        trackDojoAnswerOnce(idx);
        renderCurrentQuestion();
        return;
      }

      currentExam.dojoPending[idx] = true;
      currentExam.dojoChecked[idx] = true;
      renderCurrentQuestion();

      try {
        await gradeIndicesWithGemini([idx]);
      } catch (e) {}
      if (currentExam) {
        currentExam.dojoPending[idx] = false;
        trackDojoAnswerOnce(idx);
        renderCurrentQuestion();
      }
    }

    function setDojoManualScore(score) {
      if (!currentExam) return;
      const idx = currentExam.idx;
      currentExam.overrides[idx] = score;
      renderDojoFeedback();
      renderPalette();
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
            <span>Checking your answer against the lecture mark scheme…</span>
          </div>
        `;
        return;
      }

      const answered = isQuestionAnswered(idx);
      const ev = getEffectiveScore(idx);
      const isWritten = q.type === "def" || q.type === "short" || q.type === "long";
      const aiObj = currentExam.aiGrades[idx];
      const hasOverride = currentExam.overrides[idx] !== undefined;

      const isExplainOpen = !!currentExam.explainOpen[idx];
      const explainBtnHtml = `<button type="button" onclick="toggleDojoExplain()" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border ${isExplainOpen ? "border-indigo-400 bg-indigo-600 text-white" : "border-indigo-300/80 dark:border-indigo-400/40 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-500/30"} text-[11px] font-bold transition-colors">${isExplainOpen ? "✕ Hide Explain" : "💡 Explain & Ask Gemini"}</button>`;
      const explainPanelHtml = renderExplainPanelHTML(q, idx);

      // Dedicated worked solutions for Math, Organic, Analytical and Orientation notebook problems
      if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        const pickedScore = currentExam.overrides[idx];
        const halfPts = Number((q.pts / 2).toFixed(1));
        const stepsHtml = (q.steps || []).map((st, si) => `
          <div class="p-3.5 rounded-2xl bg-white/90 dark:bg-[#141827] border border-slate-200/80 dark:border-white/[0.08] space-y-1">
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded-md bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-[10.5px] font-extrabold inline-flex items-center justify-center shrink-0">${si + 1}</span>
              <span class="text-xs font-bold text-slate-700 dark:text-slate-200">${escapeHtml(st.title)}</span>
            </div>
            <div class="math-step-eq text-slate-900 dark:text-white pl-1 overflow-x-auto">$$${st.math}$$</div>
          </div>
        `).join("");

        box.innerHTML = `
          <div class="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 dark:bg-[#101528] border border-indigo-200/80 dark:border-indigo-500/30 space-y-3.5 text-xs sm:text-[13px]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="font-display font-extrabold text-dojo-700 dark:text-indigo-200 text-sm">📘 ${q.type === "org" ? "Organic Structure & Mechanism Solution" : q.type === "ana" ? "Analytical Worked Solution & Scheme" : q.type === "ori" ? "Orientation Calculation & Model Solution" : "Step-by-Step Worked Solution"}</span>
                ${pickedScore !== undefined
                  ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${pickedScore >= q.pts ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : pickedScore > 0 ? "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200" : "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300"}">${pickedScore} / ${q.pts} pts</span>`
                  : ""}
              </div>
              ${explainBtnHtml}
            </div>

            <div class="space-y-2.5">${stepsHtml}</div>

            ${q.type === "org" && q.answerSmiles ? `<div class="p-4 rounded-2xl bg-violet-50/80 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/30"><div class="text-[10.5px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300 mb-2">✓ Answer Structure(s)</div>${renderOrganicMoleculesHTML(q.answerSmiles, null)}</div>` : ""}

            <div class="math-final-box p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-500/15 border-2 border-emerald-300/90 dark:border-emerald-500/40">
              <div class="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">✓ Final Answer</div>
              <div class="text-slate-900 dark:text-white overflow-x-auto">$$${q.finalAnswer}$$</div>
            </div>

            ${(q.type === "org" || q.type === "ana" || q.type === "ori") && q.explanation ? `<div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/25 text-amber-900 dark:text-amber-200 leading-relaxed"><strong>Exam Pearl:</strong> ${escapeHtml(q.explanation)}</div>` : ""}

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-indigo-200/60 dark:border-indigo-500/20">
              <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">How did your notebook solution compare?</span>
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" onclick="setMathSelfScore(0)" class="px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all ${pickedScore === 0 ? "bg-rose-600 text-white shadow-sm" : "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-500/30"}">Missed (0)</button>
                <button type="button" onclick="setMathSelfScore(${halfPts})" class="px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all ${pickedScore === halfPts ? "bg-amber-600 text-white shadow-sm" : "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 hover:bg-amber-200 dark:hover:bg-amber-500/30"}">Partial (${halfPts})</button>
                <button type="button" onclick="setMathSelfScore(${q.pts})" class="px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all ${pickedScore === q.pts ? "bg-emerald-600 text-white shadow-sm" : "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-500/30"}">Got It (${q.pts}) ✓</button>
              </div>
            </div>
          </div>
          ${explainPanelHtml}
        `;
        renderMathInto(box);
        hydrateSmilesSvgs(box);
        return;
      }

      // ExamMate-style Mark Scheme reveal (when peeking without answering yet OR written self-check)
      if (!answered) {
        let keyHtml = "";
        if (q.type === "mcq") {
          const letters = ["A", "B", "C", "D"];
          keyHtml = `<div><strong>Answer:</strong> ${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>`;
          if (q.explanation) keyHtml += `<div class="mt-1 opacity-90"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>`;
          if (q.answerSmiles) keyHtml += `<div class="mt-2">${renderOrganicMoleculesHTML(q.answerSmiles, null, "Answer Structure", true)}</div>`;
        } else if (q.type === "match") {
          keyHtml = `<div><strong>Mark Scheme:</strong> ${escapeHtml(q.explanation)}</div>`;
        } else {
          const ma = q.modelAnswer || (Array.isArray(q.accepted) ? q.accepted[0] : "") || "";
          keyHtml = `<div><strong>Model Answer:</strong> ${escapeHtml(ma)}</div>`;
          if (q.explanation) keyHtml += `<div class="mt-1 opacity-90"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>`;
          if (Array.isArray(q.rubric) && q.rubric.length) {
            keyHtml += `<div class="mt-2 space-y-1"><div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Key Points Required</div>${q.rubric.map(r => `<div class="flex items-start gap-1.5"><span>•</span><span>${escapeHtml(r.label)}</span></div>`).join("")}</div>`;
          }
        }
        box.innerHTML = `
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-extrabold text-dojo-600 dark:text-indigo-300">📘 Mark Scheme</div>
              ${explainBtnHtml}
            </div>
            ${keyHtml}
          </div>
          ${explainPanelHtml}
        `;
        if (q.answerSmiles) hydrateSmilesSvgs(box);
        return;
      }

      if (isWritten && !aiObj && !hasOverride) {
        const rubricList = Array.isArray(q.rubric) && q.rubric.length
          ? `<div class="pt-1 space-y-0.5 text-slate-600 dark:text-slate-300">${q.rubric.map(r => `<div>• ${escapeHtml(r.label)}</div>`).join("")}</div>`
          : "";
        box.innerHTML = `
          <div class="p-4 rounded-2xl bg-dojo-50/60 dark:bg-dojo-500/10 border border-dojo-200/80 dark:border-indigo-500/30 space-y-2.5 text-xs sm:text-[13px]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-extrabold text-dojo-700 dark:text-indigo-200">📘 Mark Scheme · Rubric Estimate: ${ev.earned} / ${q.pts}</span>
              ${explainBtnHtml}
            </div>
            <div class="text-slate-800 dark:text-slate-100 leading-relaxed"><strong>Model Answer:</strong> ${escapeHtml(q.modelAnswer)}</div>
            ${rubricList}
            <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-dojo-200/60 dark:border-indigo-500/20">
              <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">Self-Check:</span>
              <button type="button" onclick="setDojoManualScore(0)" class="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold text-[11px]">Missed (0)</button>
              <button type="button" onclick="setDojoManualScore(${Number((q.pts / 2).toFixed(1))})" class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 font-bold text-[11px]">Partial (${Number((q.pts / 2).toFixed(1))})</button>
              <button type="button" onclick="setDojoManualScore(${q.pts})" class="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">Got It (${q.pts})</button>
            </div>
          </div>
          ${explainPanelHtml}
        `;
        return;
      }

      const ok = ev.earned >= q.pts;
      const partial = ev.earned > 0 && ev.earned < q.pts;
      const cls = ok
        ? "bg-emerald-50/80 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/35 text-emerald-900 dark:text-emerald-200"
        : partial
          ? "bg-amber-50/80 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/35 text-amber-900 dark:text-amber-200"
          : "bg-rose-50/80 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/35 text-rose-900 dark:text-rose-200";
      const header = ok ? `✓ Correct (${ev.earned}/${q.pts})` : partial ? `◐ Partial Credit (${ev.earned}/${q.pts})` : `✕ Incorrect (${ev.earned}/${q.pts})`;

      let detail = "";
      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        detail = `<div><strong>Correct:</strong> ${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>`;
        if (q.explanation) detail += `<div class="opacity-90"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>`;
        if (q.answerSmiles) detail += `<div class="mt-2">${renderOrganicMoleculesHTML(q.answerSmiles, null, "Answer Structure", true)}</div>`;
      } else if (q.type === "match") {
        detail = `<div><strong>Key:</strong> ${escapeHtml(q.explanation)}</div>`;
      } else {
        const ma = q.modelAnswer || (Array.isArray(q.accepted) ? q.accepted[0] : "") || "";
        detail = `<div><strong>Model Answer:</strong> ${escapeHtml(ma)}</div>`;
        if (q.explanation) detail += `<div class="opacity-90"><strong>Exam Pearl:</strong> ${escapeHtml(keepPearl(q.explanation))}</div>`;
        if (aiObj && aiObj.feedback) {
          detail += `<div class="font-semibold">✨ <strong>AI Feedback:</strong> ${escapeHtml(aiObj.feedback)}</div>`;
        }
      }

      box.innerHTML = `
        <div class="p-4 rounded-2xl border space-y-1.5 text-xs sm:text-[13px] ${cls}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold">${header}</div>
            ${explainBtnHtml}
          </div>
          ${detail}
        </div>
        ${explainPanelHtml}
      `;
      if (isExplainOpen) renderMathInto(box);
      if (q.answerSmiles) hydrateSmilesSvgs(box);
    }

    function confirmExitExam() {
      const goBack = currentExam && currentExam.isOrientation
        ? () => openOrientationHub()
        : currentExam && currentExam.isAnalytical
          ? () => openAnalyticalHub()
          : currentExam && currentExam.isOrganic
            ? () => openOrganicHub()
            : currentExam && currentExam.isMath
              ? () => openMathHub()
              : () => openIBS1();
      navigateWithGuard(goBack);
    }

    function requestSubmitExam() {
      if (!currentExam) return;
      const unanswered = currentExam.questions.filter((_, i) => !isQuestionAnswered(i)).length;
      if (unanswered > 0) {
        showConfirm(
          "Finish & Grade Session?",
          `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Finish and view your summary now?`,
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
      if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
        return { earned: 0, max: q.pts };
      }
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
      const configured = String(window.PHARMADOJO_GEMINI_PROXY_URL || "").trim();
      if (configured) return configured;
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
        : "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";
      const headers = proxyUrl
        ? { "Content-Type": "application/json" }
        : { "Content-Type": "application/json", "x-goog-api-key": key };

      const delays = [1000, 2000, 4000];
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          const resp = await fetch(url, {
            method: "POST",
            headers,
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
    // 13. SUBMIT, PERSIST, ANALYTICS & INCORRECT-FIRST RESULTS REPORT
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
      saveRecords({ immediate: true });
      updateSidebarWidgets();
    }

    function submitExam() {
      if (!currentExam) return;
      stopTimer();
      currentExam.submitted = true;
      reviewFilter = "all";

      const sum = computeExamSummary();
      let newlyCounted = 0;
      if (!records.solvedQuestions || typeof records.solvedQuestions !== "object") {
        records.solvedQuestions = {};
      }
      currentExam.questions.forEach((q, i) => {
        if (!isQuestionAnswered(i)) return;
        const ok = getEffectiveScore(i).earned >= q.pts;
        if (q && q.id) {
          records.solvedQuestions[q.id] = ok ? "correct" : "wrong";
        }
        if (!currentExam.countedSolved.has(i)) {
          currentExam.countedSolved.add(i);
          newlyCounted++;
        }
      });
      if (newlyCounted > 0) {
        records.totalSolved += newlyCounted;
        recordDailySolved(newlyCounted);
      }

      // Push anonymous session analytics for untracked questions (no double-counting with Dojo Mode!)
      let untrackedAns = 0, untrackedCorrect = 0;
      currentExam.questions.forEach((q, i) => {
        if (isQuestionAnswered(i) && !currentExam.trackedCloud.has(i)) {
          untrackedAns++;
          const ok = getEffectiveScore(i).earned >= q.pts;
          if (ok) untrackedCorrect++;
          currentExam.trackedCloud.add(i);
        }
      });
      window.PharmaCloud?.trackSessionCompleted({
        isMock: currentExam.isMock,
        pct: sum.pct,
        batchAnswered: untrackedAns,
        batchCorrect: untrackedCorrect
      });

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

      saveRecords({ immediate: true });
      updateSidebarWidgets();
      switchView("results");
      renderResults();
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

    function setReviewFilter(filter) {
      reviewFilter = filter;
      document.querySelectorAll(".filter-tab").forEach(b => {
        const act = b.getAttribute("data-filter") === filter;
        b.classList.toggle("bg-dojo-500", act);
        b.classList.toggle("text-white", act);
        b.classList.toggle("border-dojo-500", act);
        b.classList.toggle("bg-white", !act);
        b.classList.toggle("dark:bg-[#121621]", !act);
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

      const circle = document.getElementById("res-ring-circle");
      const circ = 2 * Math.PI * 62;
      if (circle) {
        circle.style.strokeDashoffset = String(circ * (1 - sum.pct / 100));
        circle.style.stroke = sum.pct >= 80 ? "#10b981" : sum.pct >= 60 ? "#4F46E5" : "#e11d48";
      }
      document.getElementById("res-pct").textContent = `${sum.pct}%`;
      document.getElementById("res-letter").textContent = letter;
      document.getElementById("res-title").textContent = currentExam.title;
      const backHubBtn = document.getElementById("res-back-hub-btn");
      if (backHubBtn) {
        if (currentExam.isOrientation) {
          backHubBtn.textContent = "← Orientation Hub";
          backHubBtn.onclick = () => openOrientationHub();
        } else if (currentExam.isAnalytical) {
          backHubBtn.textContent = "← Analytical Hub";
          backHubBtn.onclick = () => openAnalyticalHub();
        } else if (currentExam.isOrganic) {
          backHubBtn.textContent = "← Organic Hub";
          backHubBtn.onclick = () => openOrganicHub();
        } else if (currentExam.isMath) {
          backHubBtn.textContent = "← Math Hub";
          backHubBtn.onclick = () => openMathHub();
        } else {
          backHubBtn.textContent = "← IBS 1 Hub";
          backHubBtn.onclick = () => openIBS1();
        }
      }

      const flaggedCnt = currentExam.flagged.size;
      const missedCnt = currentExam.questions.filter((q, i) => getEffectiveScore(i).earned < q.pts).length;
      document.getElementById("res-meta").innerHTML = `
        <span><strong>Score:</strong> ${sum.earned} / ${sum.max} pts</span>
        <span><strong>Questions:</strong> ${currentExam.questions.length}</span>
        <span><strong>Time:</strong> ${formatTime(currentExam.elapsed)}</span>
        <span><strong>Missed / Partial:</strong> ${missedCnt}</span>
      `;

      const bd = document.getElementById("res-breakdown");
      const order = ["mcq", "match", "quick", "def", "short", "long", "math", "org", "ana", "ori"];
      bd.innerHTML = order.filter(t => sum.byType[t]).map(t => {
        const d = sum.byType[t];
        const p = d.max > 0 ? Math.round((d.earned / d.max) * 100) : 0;
        return `
          <div class="p-3.5 rounded-2xl rd-card">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${TYPE_META[t].label}</div>
            <div class="font-display text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">${p}%</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">${Number(d.earned.toFixed(1))} / ${d.max} pts</div>
          </div>
        `;
      }).join("");

      const missedTab = document.getElementById("tab-missed-filter");
      const flagTab = document.getElementById("tab-flagged-filter");
      if (missedTab) missedTab.textContent = `Incorrect / Partial (${missedCnt})`;
      if (flagTab) flagTab.textContent = `Flagged (${flaggedCnt})`;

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
        box.innerHTML = `<div class="p-8 text-center text-sm text-slate-400 rounded-3xl rd-card">No questions match this filter.</div>`;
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
          ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">✓ Correct (${sc.earned}/${q.pts})</span>`
          : isPartial
            ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">◐ Partial (${sc.earned}/${q.pts})</span>`
            : `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300">✕ Incorrect (${sc.earned}/${q.pts})</span>`;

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
        } else if (q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") {
          const stepsHtml = (q.steps || []).map((st, si) => `
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <div class="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">Step ${si + 1}: ${escapeHtml(st.title)}</div>
              <div class="math-step-eq text-slate-900 dark:text-white overflow-x-auto">$$${st.math}$$</div>
            </div>
          `).join("");
          const halfPts = Number((q.pts / 2).toFixed(1));
          bodyHtml = `
            <div class="space-y-2 text-xs">
              ${stepsHtml}
              ${q.type === "org" && q.answerSmiles ? `<div class="p-3 rounded-xl bg-violet-50/80 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/30"><div class="text-[10px] font-extrabold uppercase text-violet-700 dark:text-violet-300 mb-1">✓ Answer Structure(s)</div>${renderOrganicMoleculesHTML(q.answerSmiles, null)}</div>` : ""}
              <div class="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/35 math-final-box">
                <div class="text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300 mb-0.5">Final Answer</div>
                <div class="text-slate-900 dark:text-white overflow-x-auto">$$${q.finalAnswer}$$</div>
              </div>
              ${(q.type === "org" || q.type === "ana" || q.type === "ori") && q.explanation ? `<div class="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-amber-900 dark:text-amber-200"><strong>Exam Pearl:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
              <div class="flex flex-wrap items-center gap-1.5 text-[11px] pt-1 no-print">
                <span class="font-bold text-slate-400">Self-Grade:</span>
                ${[0, halfPts, q.pts].map(v => `<button type="button" onclick="overrideReviewScore(${idx}, ${v})" class="px-2.5 py-1 rounded-lg border font-bold ${sc.earned === v ? "bg-dojo-500 text-white border-dojo-500" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${v}</button>`).join("")}
              </div>
            </div>
          `;
        } else {
          const aiObj = currentExam.aiGrades[idx];
          const steps = [];
          for (let s = 0; s <= q.pts; s += (q.pts <= 1 ? 1 : 0.5)) steps.push(Number(s.toFixed(1)));
          bodyHtml = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div class="text-[10px] font-bold uppercase text-slate-400 mb-1">Your Answer</div>
                <div class="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">${escapeHtml(ans || "(No answer given)")}</div>
              </div>
              <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                <div class="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1">Model Answer</div>
                <div class="text-slate-800 dark:text-slate-100">${escapeHtml(q.modelAnswer || (Array.isArray(q.accepted) ? q.accepted[0] : "") || "")}</div>
              </div>
            </div>
            ${aiObj && aiObj.feedback ? `<div class="p-3 rounded-xl bg-dojo-50 dark:bg-dojo-500/15 border border-dojo-200 dark:border-indigo-500/30 text-xs text-dojo-800 dark:text-indigo-200">✨ <strong>AI Feedback:</strong> ${escapeHtml(aiObj.feedback)}</div>` : ""}
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1 no-print">
              <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span class="font-bold text-slate-400">Self-Grade:</span>
                ${steps.map(v => `<button type="button" onclick="overrideReviewScore(${idx}, ${v})" class="px-2 py-1 rounded-lg border font-bold ${sc.earned === v ? "bg-dojo-500 text-white border-dojo-500" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${v}</button>`).join("")}
              </div>
              ${hasGeminiBackend() ? `<button type="button" onclick="gradeSingleQuestionWithAI(${idx})" class="px-3 py-1.5 rounded-xl bg-dojo-50 dark:bg-dojo-500/20 text-dojo-700 dark:text-indigo-300 font-bold text-[11px] hover:bg-dojo-100">✨ Grade with AI</button>` : ""}
            </div>
          `;
        }

        const diag = getQuestionDiagram(q);
        const srcMeta = getQuestionSourceMeta(q);
        return `
          <div class="review-card p-5 rounded-3xl bg-white dark:bg-[#121621] border ${borderCls} shadow-sm space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 tabular-nums">Q ${idx + 1}</span>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${TYPE_META[q.type].cls}">${TYPE_META[q.type].label}</span>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${srcMeta.cls}">${srcMeta.label}</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(getLecShortLabel(q.lec))}</span>
                ${flagged ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">Flagged</span>` : ""}
              </div>
              <div class="flex items-center gap-2">
                <button type="button" onclick="openReportByIndex(${idx})" class="no-print text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-rose-300 hover:text-rose-600 transition-colors">⚑ Report</button>
                ${statusBadge}
              </div>
            </div>
            <div class="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug ${q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori" ? "math-prompt-box whitespace-pre-line" : ""}">${q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori" ? formatMathProse(q.prompt) : escapeHtml(q.prompt)}</div>
            ${q.smiles || q.svgType ? `<div class="p-3 rounded-xl bg-violet-50/60 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/25">${renderOrganicMoleculesHTML(q.smiles, q.svgType)}</div>` : q.customSvg ? `<div class="max-w-md mx-auto p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${q.customSvg}</div>` : (diag ? `<div class="max-w-md mx-auto p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${diag.svg}</div>` : "")}
            ${bodyHtml}
            <div class="text-[11px] font-medium text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">📄 ${escapeHtml(getQuestionSlideLabel(q))}</div>
          </div>
        `;
      }).join("");
      if (currentExam.isMath || currentExam.isOrganic || currentExam.isAnalytical || currentExam.isOrientation) renderMathInto(box);
      if (currentExam.isOrganic) hydrateSmilesSvgs(box);
    }

    // =========================================================================
    // 14. STUDENT QUESTION REPORTING (SENT LIVE TO ADMIN DASHBOARD)
    // =========================================================================
    let activeReportTarget = null;
    let selectedReportReason = "Out of syllabus / Not required";

    function selectReportReason(btn) {
      selectedReportReason = btn.getAttribute("data-reason") || "Out of syllabus / Not required";
      document.querySelectorAll(".report-reason-btn").forEach(b => {
        const act = b === btn;
        b.classList.toggle("border-rose-500", act);
        b.classList.toggle("bg-rose-50", act);
        b.classList.toggle("dark:bg-rose-500/15", act);
        b.classList.toggle("text-rose-700", act);
        b.classList.toggle("dark:text-rose-200", act);
        b.classList.toggle("border-slate-200", !act);
        b.classList.toggle("dark:border-slate-700", !act);
        b.classList.toggle("text-slate-700", !act);
        b.classList.toggle("dark:text-slate-300", !act);
      });
    }

    function openReportModalForQuestion(q) {
      if (!q) return;
      activeReportTarget = q;
      const prev = document.getElementById("report-q-preview");
      if (prev) {
        prev.textContent = `[${q.id} · ${getLecShortLabel(q.lec)}] ${q.prompt}`;
      }
      const noteEl = document.getElementById("report-note-input");
      if (noteEl) noteEl.value = "";
      const errEl = document.getElementById("report-error-msg");
      if (errEl) { errEl.classList.add("hidden"); errEl.textContent = ""; }
      const firstReasonBtn = document.querySelector(".report-reason-btn");
      if (firstReasonBtn) selectReportReason(firstReasonBtn);
      const submitBtn = document.getElementById("btn-submit-report");
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send Report"; }
      openModal("modal-report");
    }

    function openReportCurrentQuestion() {
      if (!currentExam) return;
      openReportModalForQuestion(currentExam.questions[currentExam.idx]);
    }

    function openReportByIndex(idx) {
      if (!currentExam || !currentExam.questions[idx]) return;
      openReportModalForQuestion(currentExam.questions[idx]);
    }

    async function submitActiveReport() {
      if (!activeReportTarget) return;
      const btn = document.getElementById("btn-submit-report");
      const note = (document.getElementById("report-note-input")?.value || "").trim();
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }

      const q = activeReportTarget;
      const isRev = String(q.lec || "").startsWith("rev-");
      const isMathQ = String(q.lec || "").startsWith("math-");
      const isOrganicQ = String(q.lec || "").startsWith("org-");
      const isAnalyticalQ = String(q.lec || "").startsWith("ana-");
      const isOrientationQ = String(q.lec || "").startsWith("ori-");
      const payload = {
        questionId: q.id,
        bank: isOrientationQ ? "orientation" : (isAnalyticalQ ? "analytical" : (isOrganicQ ? "organic" : (isMathQ ? "math" : (isRev ? "revision" : "lectures")))),
        lec: String(q.lec || ""),
        lecLabel: getLecShortLabel(q.lec),
        qType: q.type,
        promptSnapshot: q.prompt,
        slideSource: getQuestionSlideLabel(q),
        reason: selectedReportReason,
        note
      };

      const res = window.PharmaCloud
        ? await window.PharmaCloud.submitQuestionReport(payload)
        : { ok: true, mode: "local" };

      if (res && res.ok) {
        reportedQuestionIds.add(q.id);
        saveReportedIds();
        closeModal("modal-report");
        if (activeView === "exam") renderCurrentQuestion();
        showToast("✓ Report sent — thank you for helping improve PharmaDojo!");
      } else {
        if (btn) { btn.disabled = false; btn.textContent = "Send Report"; }
        const errEl = document.getElementById("report-error-msg");
        if (errEl) {
          errEl.textContent = "Could not send report right now. Please check your connection and try again.";
          errEl.classList.remove("hidden");
        }
        showToast("Could not send report right now. Please try again.");
      }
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
            streak: Number(parsed.streak) || 0,
            solvedQuestions: parsed.solvedQuestions && typeof parsed.solvedQuestions === "object" ? parsed.solvedQuestions : {},
            clientUpdatedAt: Date.now()
          };
          saveRecords({ immediate: true });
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
        saveRecords({ immediate: true });
        renderMockHub();
        renderHomeScreen();
        showToast("Mock history cleared.");
      });
    }

    function confirmResetProgress() {
      showConfirm("Reset All Grades?", "Clear all saved lecture grades, streaks, solved questions, and mock scores?", () => {
        records = { lectures: {}, mockHistory: [], totalSolved: 0, bestPct: null, dailyLog: {}, streak: 0, solvedQuestions: {}, clientUpdatedAt: Date.now() };
        saveRecords({ immediate: true });
        renderHomeScreen();
        renderIBSHub();
        renderDashboard();
        renderRevisionFolder();
        renderMockHub();
        renderMathHub();
        renderMathSheets();
        renderMathRevision();
        renderMathMocks();
        updateSidebarWidgets();
        showToast("All grades reset.");
      });
    }


    // =========================================================================
    // 16. KEYBOARD SHORTCUTS, TOUCH SWIPE & BOOTSTRAP
    // =========================================================================
    function handleGlobalKeydown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
        return;
      }

      // Pause shortcuts when any native <dialog> is open
      if (document.querySelector("dialog[open]")) return;

      if (activeView !== "exam" || !currentExam || currentExam.submitted) return;

      const tag = (e.target && e.target.tagName) || "";
      const inEditable = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.target && (e.target.id === "explain-chat-input" || e.target.id === "inline-gemini-key-input")) return;

      if (e.key === "Enter" && !e.shiftKey) {
        if (tag === "SELECT") return;
        e.preventDefault();
        const idx = currentExam.idx;
        const q = currentExam.questions[idx];
        if ((q.type === "math" || q.type === "org" || q.type === "ana" || q.type === "ori") && currentExam.mode === "dojo" && !currentExam.dojoChecked[idx]) {
          revealMathSolution();
          return;
        }
        if (currentExam.mode === "dojo" && !currentExam.dojoChecked[idx] && isQuestionAnswered(idx) && q.type !== "mcq") {
          checkCurrentDojoAnswer();
          return;
        }
        if (idx < currentExam.questions.length - 1) navQuestion(1);
        else requestSubmitExam();
        return;
      }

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
        initDialogLightDismissFallback();
        convertTFToMatching(QUESTIONS);
        convertTFToMatching(REVISION_QUESTIONS);
        snapshotBaseQuestionBanks();

        if (Object.keys(activeOverridesMap).length) {
          window.applyAdminQuestionOverrides(activeOverridesMap);
        } else {
          renderHomeScreen();
          renderIBSHub();
          renderDashboard();
          renderRevisionFolder();
          renderMockHub();
          renderIBSVideosFolder();
          updateSidebarWidgets();
        }
        syncGlobalModeButtons();
        attachTouchSwipe();

        if (window.PharmaCloud?.getCurrentUser) {
          const u = window.PharmaCloud.getCurrentUser();
          if (u) {
            window.onPharmaAuthStateChanged({
              user: { uid: u.uid, displayName: u.displayName || "", email: u.email || "", photoURL: u.photoURL || "" },
              syncState: window.PharmaCloud.getSyncState?.() || "synced"
            });
          }
        }

        document.addEventListener("keydown", handleGlobalKeydown);
        switchView("home");
      } catch (err) {
        console.error("PharmaDojo boot error:", err);
      }
    };
