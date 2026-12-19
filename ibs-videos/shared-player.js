// PharmaDojo IBS 1 — Shared 60fps Mechanism Video Player & Drawing Library
(function () {
  const VIRTUAL_W = 1280;
  const VIRTUAL_H = 720;

  // =========================================================================
  // 1. REUSABLE CANVAS DRAWING HELPERS (exposed as window.PD)
  // =========================================================================
  const PD = {
    W: VIRTUAL_W,
    H: VIRTUAL_H,

    roundRect(c, x, y, w, h, r, fill, stroke, lw = 2) {
      c.beginPath();
      if (typeof c.roundRect === "function") {
        c.roundRect(x, y, w, h, r);
      } else {
        const rad = Math.min(r, w / 2, h / 2);
        c.moveTo(x + rad, y);
        c.arcTo(x + w, y, x + w, y + h, rad);
        c.arcTo(x + w, y + h, x, y + h, rad);
        c.arcTo(x, y + h, x, y, rad);
        c.arcTo(x, y, x + w, y, rad);
        c.closePath();
      }
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
    },

    arrow(c, x1, y1, x2, y2, color = "#38bdf8", lw = 3.5, head = 11) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      c.save();
      c.strokeStyle = color;
      c.fillStyle = color;
      c.lineWidth = lw;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      c.beginPath();
      c.moveTo(x2, y2);
      c.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
      c.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
      c.closePath();
      c.fill();
      c.restore();
    },

    doubleArrow(c, x1, y1, x2, y2, color = "#94a3b8", lw = 2.5) {
      this.arrow(c, x1, y1, x2, y2, color, lw, 9);
      this.arrow(c, x2, y2, x1, y1, color, lw, 9);
    },

    circle(c, x, y, r, fill, stroke, lw = 2) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
    },

    ellipse(c, x, y, rx, ry, fill, stroke, lw = 2, rot = 0) {
      c.beginPath();
      c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
    },

    bg(c, accentHex = "#1e3a8a") {
      const g = c.createRadialGradient(640, 290, 40, 640, 360, 760);
      g.addColorStop(0, accentHex);
      g.addColorStop(0.55, "#0f172a");
      g.addColorStop(1, "#070b14");
      c.fillStyle = g;
      c.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);

      c.strokeStyle = "rgba(148, 163, 184, 0.045)";
      c.lineWidth = 1;
      for (let x = 0; x <= VIRTUAL_W; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, VIRTUAL_H); c.stroke(); }
      for (let y = 0; y <= VIRTUAL_H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(VIRTUAL_W, y); c.stroke(); }
    },

    header(c, ch, subtitle, accentHex = "#172554") {
      this.bg(c, accentHex);
      c.textAlign = "center";
      c.fillStyle = "#f8fafc";
      c.font = "800 31px Inter, -apple-system, sans-serif";
      c.fillText(`${ch.id}. ${ch.title}`, VIRTUAL_W / 2, 102);

      c.fillStyle = "#94a3b8";
      c.font = "600 16px Inter, -apple-system, sans-serif";
      c.fillText(subtitle, VIRTUAL_W / 2, 132);
      c.textAlign = "left";
    },

    badge(c, x, y, text, color = "#38bdf8", bg = "rgba(56,189,248,0.16)", align = "center") {
      c.save();
      c.font = "800 13px Inter, sans-serif";
      const w = Math.max(46, c.measureText(text).width + 20);
      const bx = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
      this.roundRect(c, bx, y - 13, w, 26, 13, bg, color, 1.4);
      c.fillStyle = color;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(text, bx + w / 2, y + 0.5);
      c.restore();
    },

    card(c, x, y, w, h, title, lines, color = "#38bdf8", active = false) {
      this.roundRect(
        c, x, y, w, h, 16,
        active ? "rgba(30, 41, 59, 0.94)" : "rgba(15, 23, 42, 0.78)",
        active ? color : "rgba(148, 163, 184, 0.25)",
        active ? 2.5 : 1.4
      );
      c.save();
      c.textAlign = "left";
      c.textBaseline = "alphabetic";
      c.fillStyle = color;
      c.font = "800 15.5px Inter, sans-serif";
      c.fillText(title, x + 18, y + 30);
      c.fillStyle = active ? "#f1f5f9" : "#cbd5e1";
      c.font = "500 13.5px Inter, sans-serif";
      (lines || []).forEach((ln, i) => {
        c.fillText(ln, x + 18, y + 56 + i * 22);
      });
      c.restore();
    },

    stepList(c, x, y, w, steps, activeIdx, color = "#38bdf8", gap = 68) {
      steps.forEach((lbl, i) => {
        const act = i === activeIdx;
        const done = i < activeIdx;
        this.roundRect(
          c, x, y + i * gap, w, 54, 14,
          act ? "rgba(56, 189, 248, 0.2)" : done ? "rgba(16, 185, 129, 0.08)" : "rgba(15, 23, 42, 0.75)",
          act ? color : done ? "rgba(52, 211, 153, 0.45)" : "rgba(148, 163, 184, 0.22)",
          act ? 2.4 : 1.3
        );
        c.save();
        c.textAlign = "left";
        c.textBaseline = "alphabetic";
        c.fillStyle = act ? "#ffffff" : done ? "#a7f3d0" : "#94a3b8";
        c.font = `${act ? "800" : "600"} 14px Inter, sans-serif`;
        c.fillText(lbl, x + 18, y + i * gap + 32);
        c.restore();
      });
    },

    membrane(c, x1, x2, y, gapStart = null, gapEnd = null) {
      const step = 18;
      for (let x = x1; x <= x2; x += step) {
        if (gapStart !== null && x > gapStart && x < gapEnd) continue;
        // Top phospholipid
        c.strokeStyle = "#94a3b8";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x - 3, y - 16); c.lineTo(x - 3, y - 2);
        c.moveTo(x + 3, y - 16); c.lineTo(x + 3, y - 2);
        c.moveTo(x - 3, y + 16); c.lineTo(x - 3, y + 2);
        c.moveTo(x + 3, y + 16); c.lineTo(x + 3, y + 2);
        c.stroke();
        this.circle(c, x, y - 20, 6, "#38bdf8", "#bae6fd", 1.2);
        this.circle(c, x, y + 20, 6, "#38bdf8", "#bae6fd", 1.2);
      }
    },

    pulseDot(c, x, y, r, color, t) {
      const s = 1 + Math.sin(t * 5) * 0.25;
      c.save();
      c.fillStyle = color;
      c.globalAlpha = 0.22;
      c.beginPath(); c.arc(x, y, r * 1.9 * s, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      c.restore();
    },

    wrapText(c, text, x, y, maxW, lh) {
      const words = String(text).split(/\s+/);
      let line = "";
      let cy = y;
      for (let i = 0; i < words.length; i++) {
        const test = line ? line + " " + words[i] : words[i];
        if (c.measureText(test).width > maxW && line) {
          c.fillText(line, x, cy);
          line = words[i];
          cy += lh;
        } else {
          line = test;
        }
      }
      if (line) c.fillText(line, x, cy);
    },

    stepOf(p, n) {
      return Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    }
  };

  window.PD = PD;

  // =========================================================================
  // 2. VIDEO PLAYER STATE & TIMELINE (initialized on DOMContentLoaded)
  // =========================================================================
  let config = null;
  let CHAPTERS = [];
  let audioManifest = {};

  let TOTAL_DURATION = 0;
  function recomputeDurations() {
    let cursor = 0;
    CHAPTERS.forEach((ch, idx) => {
      const m = audioManifest[String(idx)];
      if (m && Array.isArray(m.durations) && m.durations.length === ch.narration.length) {
        ch.sentenceDurations = m.durations.map(d => Math.max(2.5, Number(d) + 0.35));
        ch.audioFiles = m.files || [];
      } else {
        ch.sentenceDurations = ch.narration.map(line => {
          const words = String(line || "").split(/\s+/).filter(Boolean).length;
          return Math.max(4.6, Number((words / 2.25 + 0.85).toFixed(2)));
        });
        ch.audioFiles = [];
      }
      ch.start = Number(cursor.toFixed(2));
      ch.duration = Number(ch.sentenceDurations.reduce((a, b) => a + b, 0).toFixed(2));
      cursor += ch.duration;
      ch.end = Number(cursor.toFixed(2));
    });
    TOTAL_DURATION = Number(cursor.toFixed(2));
  }

  const state = {
    playing: false,
    currentTime: 0,
    speed: 1,
    voiceEnabled: true,
    captionsEnabled: true,
    ambienceEnabled: false,
    scoreVolume: 0.28,
    activeChIdx: 0,
    activeSIdx: -1,
    lastFrameTs: 0,
    scrubbing: false,
    waitingForSpeech: false,
    breathTimer: 0,
    speakingNow: false,
    recording: false,
    mediaRecorder: null,
    recChunks: []
  };

  let canvas = null;
  let ctx = null;
  let activeAudio = null;
  let audioCtx = null;
  let ambienceGain = null;
  let ambienceNodes = [];

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("translate-y-24", "opacity-0");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("translate-y-24", "opacity-0"), 2400);
  }

  function getChapterAt(t) {
    const clamped = Math.max(0, Math.min(TOTAL_DURATION - 0.001, t));
    for (let i = 0; i < CHAPTERS.length; i++) {
      const ch = CHAPTERS[i];
      if (clamped >= ch.start && clamped < ch.end) {
        const localT = clamped - ch.start;
        return { idx: i, ch, localT, progress: Math.max(0, Math.min(1, localT / Math.max(0.1, ch.duration))) };
      }
    }
    const last = CHAPTERS[CHAPTERS.length - 1];
    return { idx: CHAPTERS.length - 1, ch: last, localT: last.duration, progress: 1 };
  }

  function getSentenceInChapter(ch, localT) {
    let acc = 0;
    for (let i = 0; i < ch.sentenceDurations.length; i++) {
      const d = ch.sentenceDurations[i];
      if (localT < acc + d) return { sIdx: i, text: ch.narration[i] };
      acc += d;
    }
    return { sIdx: ch.narration.length - 1, text: ch.narration[ch.narration.length - 1] };
  }

  function getSentenceBounds(chIdx, sIdx) {
    const ch = CHAPTERS[chIdx];
    let acc = ch.start;
    for (let i = 0; i < sIdx; i++) acc += ch.sentenceDurations[i] || 5;
    const dur = ch.sentenceDurations[sIdx] || 5;
    return { start: acc, dur, end: acc + dur };
  }

  // =========================================================================
  // 3. SOFT AMBIENT CHORD BED & CHAPTER CHIME
  // =========================================================================
  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      ambienceGain = audioCtx.createGain();
      ambienceGain.gain.value = 0;
      ambienceGain.connect(audioCtx.destination);

      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      filter.connect(ambienceGain);

      [130.81, 164.81, 196.0, 246.94].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        g.gain.value = i === 0 ? 0.14 : 0.06;
        osc.connect(g);
        g.connect(filter);
        osc.start();
        ambienceNodes.push(osc);
      });
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function setAmbience(on) {
    if (!state.ambienceEnabled && on) return;
    if (!audioCtx || !ambienceGain) return;
    const target = on ? (state.speakingNow ? state.scoreVolume * 0.12 : state.scoreVolume * 0.35) : 0;
    ambienceGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.25);
  }

  function playChime() {
    if (!state.ambienceEnabled) return;
    const ctxA = ensureAudioCtx();
    if (!ctxA) return;
    const now = ctxA.currentTime;
    [523.25, 659.25].forEach((f, idx) => {
      const o = ctxA.createOscillator();
      const g = ctxA.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.001, now + idx * 0.08);
      g.gain.exponentialRampToValueAtTime(0.04 * state.scoreVolume, now + idx * 0.08 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.55);
      o.connect(g);
      g.connect(ctxA.destination);
      o.start(now + idx * 0.08);
      o.stop(now + idx * 0.08 + 0.6);
    });
  }

  // =========================================================================
  // 4. INSTANT STUDIO NEURAL MP3 PLAYBACK (+ BROWSER TTS FALLBACK)
  // =========================================================================
  function cancelSpeech() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.src = ""; } catch (e) {}
      activeAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    state.waitingForSpeech = false;
    state.speakingNow = false;
    state.breathTimer = 0;
  }

  function speakLine(chIdx, sIdx, text) {
    cancelSpeech();
    if (!state.voiceEnabled || !state.playing) return;

    const ch = CHAPTERS[chIdx];
    const file = ch && ch.audioFiles && ch.audioFiles[sIdx];
    if (file) {
      const a = new Audio(file);
      a.playbackRate = state.speed;
      activeAudio = a;
      state.waitingForSpeech = true;
      state.speakingNow = true;
      setAmbience(true);

      a.onended = () => {
        if (activeAudio !== a) return;
        state.waitingForSpeech = false;
        state.speakingNow = false;
        state.breathTimer = 0.25;
        setAmbience(state.playing);
      };
      a.onerror = () => {
        if (activeAudio !== a) return;
        state.waitingForSpeech = false;
        state.speakingNow = false;
        fallbackBrowserTTS(text);
      };
      a.play().catch(() => {
        if (activeAudio !== a) return;
        state.waitingForSpeech = false;
        state.speakingNow = false;
      });
      return;
    }

    fallbackBrowserTTS(text);
  }

  function fallbackBrowserTTS(text) {
    if (!("speechSynthesis" in window) || !state.voiceEnabled || !state.playing) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = state.speed;
      state.waitingForSpeech = true;
      state.speakingNow = true;
      u.onend = () => {
        state.waitingForSpeech = false;
        state.speakingNow = false;
        state.breathTimer = 0.25;
      };
      u.onerror = () => {
        state.waitingForSpeech = false;
        state.speakingNow = false;
      };
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // =========================================================================
  // 5. UI SYNC & CONTROLS
  // =========================================================================
  function buildPlaylist() {
    const box = document.getElementById("chapter-list");
    if (!box) return;
    box.innerHTML = CHAPTERS.map((ch, i) => `
      <button type="button" class="ch-item" data-ch="${i}" onclick="window.PDPlayer.jumpToChapter(${i})">
        <span class="w-7 h-7 rounded-lg bg-slate-800 text-sky-300 font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
        <span class="flex-1 min-w-0">
          <span class="block text-xs font-bold text-slate-100 leading-snug truncate">${ch.shortTitle}</span>
          <span class="block text-[10.5px] font-mono text-slate-400 mt-0.5">${fmtTime(ch.start)} · ${fmtTime(ch.duration)}</span>
        </span>
      </button>
    `).join("");
  }

  function updateChapterUI(chIdx) {
    const ch = CHAPTERS[chIdx];
    if (!ch) return;
    document.getElementById("overlay-chapter-pill").textContent = `CH ${chIdx + 1} / ${CHAPTERS.length}`;
    document.getElementById("overlay-title-pill").textContent = ch.shortTitle;
    document.getElementById("playlist-progress").textContent = `${chIdx + 1} / ${CHAPTERS.length}`;
    document.getElementById("notes-badge").textContent = `Chapter ${chIdx + 1} Notes`;
    document.getElementById("notes-title").textContent = ch.title;
    document.getElementById("time-chapter-name").textContent = `${chIdx + 1}. ${ch.title}`;
    const ul = document.getElementById("notes-bullets");
    if (ul) {
      ul.innerHTML = (ch.notes || []).map(n => `
        <li class="p-3 rounded-xl bg-slate-900/70 border border-white/[0.06] flex items-start gap-2">
          <span class="text-sky-400 font-bold mt-0.5">•</span>
          <span>${n}</span>
        </li>
      `).join("");
    }
    document.querySelectorAll(".ch-item").forEach((el, i) => {
      el.classList.toggle("active", i === chIdx);
    });
  }

  function updateTimelineUI() {
    const slider = document.getElementById("timeline-slider");
    if (slider && !state.scrubbing) {
      slider.value = String(Math.round((state.currentTime / Math.max(1, TOTAL_DURATION)) * 1000));
    }
    document.getElementById("time-current").textContent = fmtTime(state.currentTime);
    document.getElementById("time-total").textContent = fmtTime(TOTAL_DURATION);
    const pill = document.getElementById("total-duration-pill");
    if (pill) pill.textContent = fmtTime(TOTAL_DURATION);
  }

  function syncCaptionsAndVoice(forceSpeak) {
    const info = getChapterAt(state.currentTime);
    const seg = getSentenceInChapter(info.ch, info.localT);

    if (info.idx !== state.activeChIdx) {
      state.activeChIdx = info.idx;
      state.activeSIdx = -1;
      updateChapterUI(info.idx);
      if (state.playing) playChime();
    }

    if (seg.sIdx !== state.activeSIdx || forceSpeak) {
      state.activeSIdx = seg.sIdx;
      const subEl = document.getElementById("subtitle-text");
      if (subEl) subEl.textContent = seg.text;
      if (state.playing && state.voiceEnabled) {
        speakLine(info.idx, seg.sIdx, seg.text);
      }
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }

  function renderFrame(animSec) {
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.setTransform(canvas.width / VIRTUAL_W, 0, 0, canvas.height / VIRTUAL_H, 0, 0);
    const info = getChapterAt(state.currentTime);
    const drawFn = info.ch.draw;
    if (typeof drawFn === "function") {
      try {
        drawFn(ctx, animSec, info.progress, info.ch);
      } catch (e) {
        PD.header(ctx, info.ch, config.subtitle || "");
      }
    }
    ctx.restore();
  }

  function animateLoop(ts) {
    const animSec = ts / 1000;
    if (state.playing && !state.scrubbing) {
      const dt = Math.min(0.1, Math.max(0, (ts - (state.lastFrameTs || ts)) / 1000));
      state.lastFrameTs = ts;

      const info = getChapterAt(state.currentTime);
      const seg = getSentenceInChapter(info.ch, info.localT);
      const bounds = getSentenceBounds(info.idx, seg.sIdx);

      if (state.voiceEnabled && info.ch.audioFiles && info.ch.audioFiles.length) {
        if (state.waitingForSpeech) {
          if (activeAudio && Number.isFinite(activeAudio.duration) && activeAudio.duration > 0) {
            const frac = Math.min(0.99, activeAudio.currentTime / activeAudio.duration);
            state.currentTime = bounds.start + frac * Math.max(0.1, bounds.dur - 0.3);
          } else {
            state.currentTime = Math.min(bounds.end - 0.1, state.currentTime + dt * state.speed);
          }
        } else if (state.breathTimer > 0) {
          state.breathTimer -= dt;
          state.currentTime = Math.min(bounds.end - 0.02, state.currentTime + dt * 0.25);
        } else {
          state.currentTime = bounds.end + 0.01;
        }
      } else {
        state.currentTime += dt * state.speed;
      }

      if (state.currentTime >= TOTAL_DURATION) {
        state.currentTime = TOTAL_DURATION;
        state.playing = false;
        cancelSpeech();
        setAmbience(false);
        const overlay = document.getElementById("center-play-overlay");
        if (overlay) overlay.classList.remove("opacity-0", "pointer-events-none");
        document.getElementById("play-icon").textContent = "↻";
        document.getElementById("play-label").textContent = "Replay";
        document.getElementById("center-play-caption").textContent = `${config.code} complete! Click or press Space to replay.`;
        updateTimelineUI();
      } else {
        syncCaptionsAndVoice(false);
        updateTimelineUI();
      }
    } else {
      state.lastFrameTs = ts;
    }

    renderFrame(animSec);
    requestAnimationFrame(animateLoop);
  }

  function setPlayingUI(playing) {
    const overlay = document.getElementById("center-play-overlay");
    if (overlay) overlay.classList.toggle("opacity-0", playing);
    if (overlay) overlay.classList.toggle("pointer-events-none", playing);
    document.getElementById("play-icon").textContent = playing ? "⏸" : "▶";
    document.getElementById("play-label").textContent = playing ? "Pause" : "Play";
  }

  function togglePlay() {
    if (state.currentTime >= TOTAL_DURATION - 0.05) {
      state.currentTime = 0;
      state.activeChIdx = 0;
      state.activeSIdx = -1;
      updateChapterUI(0);
    }
    state.playing = !state.playing;
    setPlayingUI(state.playing);
    if (state.playing) {
      if (state.ambienceEnabled) ensureAudioCtx();
      setAmbience(true);
      syncCaptionsAndVoice(true);
    } else {
      cancelSpeech();
      setAmbience(false);
    }
  }

  function jumpToChapter(idx) {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    state.currentTime = CHAPTERS[clamped].start + 0.02;
    state.activeChIdx = clamped;
    state.activeSIdx = -1;
    updateChapterUI(clamped);
    updateTimelineUI();
    syncCaptionsAndVoice(state.playing);
  }

  function prevChapter() { jumpToChapter(state.activeChIdx - 1); }
  function nextChapter() { jumpToChapter(state.activeChIdx + 1); }

  function restartVideo() {
    state.currentTime = 0;
    state.activeChIdx = 0;
    state.activeSIdx = -1;
    updateChapterUI(0);
    updateTimelineUI();
    if (state.playing) syncCaptionsAndVoice(true);
    else {
      cancelSpeech();
      document.getElementById("subtitle-text").textContent = CHAPTERS[0].narration[0];
    }
  }

  function handleScrubInput(val) {
    state.scrubbing = true;
    state.currentTime = (Number(val) / 1000) * TOTAL_DURATION;
    updateTimelineUI();
    const info = getChapterAt(state.currentTime);
    if (info.idx !== state.activeChIdx) {
      state.activeChIdx = info.idx;
      updateChapterUI(info.idx);
    }
    const seg = getSentenceInChapter(info.ch, info.localT);
    document.getElementById("subtitle-text").textContent = seg.text;
  }

  function handleScrubCommit(val) {
    state.currentTime = (Number(val) / 1000) * TOTAL_DURATION;
    state.scrubbing = false;
    state.activeSIdx = -1;
    syncCaptionsAndVoice(state.playing);
  }

  function toggleVoice() {
    state.voiceEnabled = !state.voiceEnabled;
    document.getElementById("voice-icon").textContent = state.voiceEnabled ? "🔊" : "🔇";
    document.getElementById("voice-label").textContent = state.voiceEnabled ? "Voice On" : "Muted";
    if (!state.voiceEnabled) cancelSpeech();
    else if (state.playing) syncCaptionsAndVoice(true);
    showToast(state.voiceEnabled ? "Studio neural narration on" : "Narration muted");
  }

  function toggleCaptions() {
    state.captionsEnabled = !state.captionsEnabled;
    document.getElementById("subtitle-bar").classList.toggle("opacity-0", !state.captionsEnabled);
    showToast(state.captionsEnabled ? "Captions shown" : "Captions hidden");
  }

  function toggleAmbience() {
    state.ambienceEnabled = !state.ambienceEnabled;
    document.getElementById("sfx-label").textContent = state.ambienceEnabled ? "Score On" : "Score Off";
    if (state.ambienceEnabled) {
      ensureAudioCtx();
      if (state.playing) setAmbience(true);
      showToast("Soft ambient score on");
    } else {
      setAmbience(false);
      showToast("Ambient score off");
    }
  }

  function setSpeed(spd) {
    state.speed = spd;
    if (activeAudio) activeAudio.playbackRate = spd;
    showToast(`Speed ${spd}×`);
  }

  function toggleFullscreen() {
    const el = document.getElementById("player-shell");
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function toggleRecordWebM() {
    if (!canvas || typeof MediaRecorder === "undefined") {
      showToast("Recording not supported in this browser");
      return;
    }
    if (state.recording) {
      state.mediaRecorder?.stop();
      return;
    }
    try {
      const stream = canvas.captureStream(30);
      const mr = new MediaRecorder(stream, { mimeType: "video/webm" });
      state.recChunks = [];
      mr.ondataavailable = e => { if (e.data.size > 0) state.recChunks.push(e.data); };
      mr.onstop = () => {
        state.recording = false;
        document.getElementById("rec-label").textContent = "Record .webm";
        const blob = new Blob(state.recChunks, { type: "video/webm" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${config.id}-pharmadojo.webm`;
        a.click();
        showToast("Saved .webm video!");
      };
      mr.start();
      state.mediaRecorder = mr;
      state.recording = true;
      document.getElementById("rec-label").textContent = "Stop Rec";
      if (!state.playing) togglePlay();
      showToast("Recording started…");
    } catch (e) {
      showToast("Could not start recording");
    }
  }

  window.PDPlayer = {
    togglePlay, jumpToChapter, prevChapter, nextChapter, restartVideo,
    handleScrubInput, handleScrubCommit, toggleVoice, toggleCaptions,
    toggleAmbience, setSpeed, toggleFullscreen, toggleRecordWebM,
    switchSource: null,
    pickYouTube: null
  };

  function setupYouTubeExplainers() {
    const list = (window.PHARMADOJO_YOUTUBE_CATALOG && config && window.PHARMADOJO_YOUTUBE_CATALOG[config.id]) || [];
    if (!list.length) return;
    const shell = document.getElementById("player-shell");
    const stage = document.getElementById("stage-wrapper");
    if (!shell || !stage) return;

    let activeYtIdx = 0;

    // Insert clean 2-tab bar directly above the 16:9 stage
    const bar = document.createElement("div");
    bar.id = "video-source-tabs";
    bar.className = "flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#0a0f1d] border-b border-white/[0.08]";
    bar.innerHTML = `
      <div class="flex items-center gap-1.5">
        <button id="src-tab-slide" type="button" onclick="window.PDPlayer.switchSource('slide')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 transition-colors">⚡ BUE Slide Walkthrough</button>
        <button id="src-tab-yt" type="button" onclick="window.PDPlayer.switchSource('youtube')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 transition-colors">▶ YouTube Explainers (${list.length})</button>
      </div>
      <span class="text-[11px] text-slate-400 hidden sm:inline">Switch between our exact BUE slide animation &amp; curated YouTube animations</span>
    `;
    shell.insertBefore(bar, stage);

    // Insert YouTube panel (hidden by default) right after stage
    const ytWrap = document.createElement("div");
    ytWrap.id = "yt-stage-wrapper";
    ytWrap.className = "hidden bg-[#060912]";
    ytWrap.innerHTML = `
      <div class="relative w-full aspect-video bg-black">
        <iframe id="yt-embed-frame" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Curated YouTube Mechanism Video"></iframe>
      </div>
      <div class="p-3.5 sm:p-4 bg-[#0c1120] border-t border-white/[0.08] space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <div id="yt-active-title" class="text-xs sm:text-sm font-extrabold text-white truncate"></div>
            <div id="yt-active-channel" class="text-[11px] text-slate-400"></div>
          </div>
          <a id="yt-direct-link" href="#" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/35 text-rose-200 text-xs font-bold shrink-0 transition-colors">Open on YouTube ↗</a>
        </div>
        <div id="yt-picker-pills" class="flex flex-wrap gap-1.5"></div>
      </div>
    `;
    stage.insertAdjacentElement("afterend", ytWrap);

    const controlsEl = ytWrap.nextElementSibling;

    function pickYouTube(idx) {
      activeYtIdx = Math.max(0, Math.min(list.length - 1, idx));
      const item = list[activeYtIdx];
      const frame = document.getElementById("yt-embed-frame");
      if (frame) frame.src = `https://www.youtube-nocookie.com/embed/${item.id}?rel=0`;
      const tEl = document.getElementById("yt-active-title");
      const cEl = document.getElementById("yt-active-channel");
      const lEl = document.getElementById("yt-direct-link");
      if (tEl) tEl.textContent = item.title;
      if (cEl) cEl.textContent = `${item.channel} · Verified Curated Explainer`;
      if (lEl) lEl.href = `https://www.youtube.com/watch?v=${item.id}`;
      const pills = document.getElementById("yt-picker-pills");
      if (pills) {
        pills.innerHTML = list.map((v, i) => `
          <button type="button" onclick="window.PDPlayer.pickYouTube(${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            i === activeYtIdx
              ? "bg-rose-500 text-white border-rose-400"
              : "bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border-white/10"
          }">▶ ${v.channel}: ${v.title}</button>
        `).join("");
      }
    }

    function switchSource(mode) {
      const isYt = mode === "youtube";
      const tSlide = document.getElementById("src-tab-slide");
      const tYt = document.getElementById("src-tab-yt");
      if (isYt) {
        if (state.playing) togglePlay();
        stage.classList.add("hidden");
        if (controlsEl) controlsEl.classList.add("hidden");
        ytWrap.classList.remove("hidden");
        pickYouTube(activeYtIdx);
        tSlide.className = "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 transition-colors";
        tYt.className = "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-500 text-white transition-colors";
      } else {
        const frame = document.getElementById("yt-embed-frame");
        if (frame) frame.src = "about:blank";
        ytWrap.classList.add("hidden");
        stage.classList.remove("hidden");
        if (controlsEl) controlsEl.classList.remove("hidden");
        tSlide.className = "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 transition-colors";
        tYt.className = "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 transition-colors";
        resizeCanvas();
      }
    }

    window.PDPlayer.switchSource = switchSource;
    window.PDPlayer.pickYouTube = pickYouTube;

    // Support direct ?tab=youtube hash/query launch
    if (window.location.search.includes("tab=youtube")) {
      switchSource("youtube");
    }
  }

  window.addEventListener("keydown", e => {
    const tag = e.target?.tagName || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prevChapter(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); nextChapter(); }
    else if (e.key.toLowerCase() === "m") toggleVoice();
    else if (e.key.toLowerCase() === "c") toggleCaptions();
    else if (e.key.toLowerCase() === "a") toggleAmbience();
    else if (e.key.toLowerCase() === "f") toggleFullscreen();
  });

  window.addEventListener("DOMContentLoaded", () => {
    config = window.LECTURE_VIDEO_CONFIG;
    if (!config || !Array.isArray(config.chapters) || !config.chapters.length) return;
    CHAPTERS = config.chapters;
    const manifestAll = window.PHARMADOJO_AUDIO_MANIFEST || {};
    audioManifest = manifestAll[config.id] || {};
    recomputeDurations();

    // Hydrate header & title labels
    document.title = `${config.code}: ${config.title} — PharmaDojo IBS 1`;
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText("hdr-title", `${config.code}: ${config.title}`);
    setText("hdr-sub", `${config.prof} • ${CHAPTERS.length} Animated Chapters`);
    setText("playlist-title", `${config.code} Chapters`);
    setText("center-play-caption", `Click or press Space to play ${config.code} video`);
    setText("subtitle-text", `Press Play to start ${config.code} with instant Studio Neural Narration.`);

    // Prev / Next Lecture links
    const navBox = document.getElementById("lec-video-nav");
    if (navBox && (config.prevUrl || config.nextUrl)) {
      navBox.innerHTML = `
        ${config.prevUrl ? `<a href="${config.prevUrl}" class="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-xs font-bold text-slate-200 transition-colors">← ${config.prevLabel}</a>` : ""}
        ${config.nextUrl ? `<a href="${config.nextUrl}" class="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-xs font-bold text-sky-200 transition-colors">${config.nextLabel} →</a>` : ""}
      `;
    }

    canvas = document.getElementById("video-canvas");
    ctx = canvas.getContext("2d");
    setupYouTubeExplainers();
    buildPlaylist();
    updateChapterUI(0);
    updateTimelineUI();
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(animateLoop);
  });
})();
