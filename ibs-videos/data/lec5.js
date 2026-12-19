// PharmaDojo IBS 1 — Lectures 5 & 6: Pathophysiology of Cancer & Tumour Biology
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec5",
    code: "Lectures 5 & 6",
    title: "Pathophysiology of Cancer & Tumour Biology",
    prof: "Assoc. Prof. Eman Ramadan & Dr. Yasmeen M. Attia",
    prevUrl: "lecture-4.html", prevLabel: "Lecture 4",
    nextUrl: "lecture-7.html", nextLabel: "Lecture 7",
    chapters: [
      {
        id: 1,
        shortTitle: "Somatic vs Germline",
        title: "Clonal Expansion, Germline & Somatic Mutations",
        narration: [
          "Welcome to Lectures 5 and 6 on the Pathophysiology of Cancer. Cancer is a genetic disease at the somatic cell level, arising when mutations accumulate and escape repair.",
          "Germline mutations occur in egg or sperm cells, are inherited by every cell in the offspring, and cause family cancer syndromes.",
          "Somatic mutations happen in non-germline tissues such as breast or lung during life; they are not inherited and account for sporadic cancers.",
          "Tumors grow by clonal expansion: one mutated ancestral cell divides repeatedly, invading neighboring tissues and spreading to distant sites."
        ],
        notes: [
          "Cancer = genetic disease at the somatic-cell level (uncontrolled clonal expansion).",
          "Germline = egg/sperm → inherited → all offspring cells affected.",
          "Somatic = non-germline tissues → NOT inherited (sporadic cancer).",
          "4 target gene classes: Proto-oncogenes, Tumor suppressors, Apoptosis genes, DNA repair genes."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Germline (Inherited) vs Somatic (Sporadic)  •  Clonal Tumor Expansion", "#451930");
          const step = PD.stepOf(p, 4);
          PD.card(c, 64, 190, 560, 178, "Germline Mutation (Inherited)", [
            "• Present in egg or sperm cell",
            "• Passed to ALL cells in the offspring",
            "• Causes hereditary cancer family syndromes",
            "• Heritable across generations"
          ], "#a78bfa", step === 1);
          PD.card(c, 656, 190, 560, 178, "Somatic Mutation (Sporadic)", [
            "• Occurs in non-germline tissue (e.g. breast, lung)",
            "• Triggered by environment / replication errors",
            "• Affects only tumor cells & descendants",
            "• NOT inherited by offspring"
          ], "#38bdf8", step === 2);

          // Clonal expansion animation
          PD.roundRect(c, 64, 396, 1152, 182, 22, "rgba(15,23,42,0.86)", step === 3 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#fda4af"; c.font = "800 17px Inter, sans-serif"; c.fillText("Clonal Expansion (Single Cell → Malignant Tumor)", 640, 430);
          PD.circle(c, 180, 504, 20, "#34d399", "#a7f3d0", 2);
          PD.arrow(c, 212, 504, 310, 504, "#fbbf24", 3);
          PD.badge(c, 261, 474, "Hit 1", "#fcd34d", "rgba(245,158,11,0.2)");
          PD.circle(c, 360, 504, 22, "#f59e0b", "#fde68a", 2);
          PD.arrow(c, 394, 504, 492, 504, "#fb7185", 3);
          PD.badge(c, 443, 474, "Hits 2+", "#fda4af", "rgba(244,63,94,0.2)");
          for (let i = 0; i < 6; i++) PD.circle(c, 540 + (i % 3) * 28, 490 + Math.floor(i / 3) * 28, 13, "#f43f5e", "#fecdd3", 1.5);
          PD.arrow(c, 640, 504, 740, 504, "#fb7185", 3);
          for (let i = 0; i < 14; i++) {
            const ang = i * 0.45 + t * 0.25;
            const rad = 14 + (i % 4) * 11;
            PD.circle(c, 840 + Math.cos(ang) * rad, 504 + Math.sin(ang) * rad, 11, "#e11d48", "#fda4af", 1);
          }
          c.textAlign = "left";
          c.fillStyle = "#e2e8f0"; c.font = "600 13.5px Inter, sans-serif";
          c.fillText("• Uncontrolled growth", 945, 480);
          c.fillText("• Detaches & invades tissue", 945, 506);
          c.fillText("• Spreads to distant sites", 945, 532);
        }
      },
      {
        id: 2,
        shortTitle: "Ras Signaling Cascade",
        title: "Normal Ras vs Constantly Active Ras Oncogene",
        narration: [
          "Normal cell division starts when a growth factor binds a surface receptor and turns on cytoplasmic second messenger proteins.",
          "The normal Ras protein relays that stimulatory signal from the receptor toward the nucleus to switch on cell cycling—only when growth factors are present.",
          "Ras was the first human oncogene ever discovered, originally found in bladder cancer cells.",
          "When Ras mutates, it gets jammed permanently ON, firing continuous growth signals even with zero growth factors present—seen in roughly one quarter of all human tumors."
        ],
        notes: [
          "Normal Ras = small GTPase relay protein (active ONLY when growth factor binds).",
          "First human oncogene discovered (in bladder cancer cells).",
          "Mutant Ras = jammed ALWAYS ON → proliferates WITHOUT growth factors.",
          "Hyperactive Ras appears in ~25% (1/4) of all human tumors."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Growth Factor → Receptor → Ras Relay → Nucleus  (Normal vs Mutant Ras)", "#2a1b54");
          const step = PD.stepOf(p, 4);
          // Top: Normal Ras
          PD.roundRect(c, 64, 190, 1152, 178, 22, "rgba(15,23,42,0.86)", step <= 1 ? "#34d399" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#6ee7b7"; c.font = "800 17px Inter, sans-serif"; c.fillText("NORMAL CELL — Controlled Growth Signal", 94, 228);
          PD.badge(c, 195, 296, "Growth Factor", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 272, 296, 336, 296, "#38bdf8", 3);
          PD.badge(c, 424, 296, "Receptor", "#818cf8", "rgba(129,140,248,0.18)");
          PD.arrow(c, 488, 296, 558, 296, "#34d399", 3);
          PD.badge(c, 646, 296, "Ras (ON/OFF)", "#34d399", "rgba(16,185,129,0.2)");
          PD.arrow(c, 728, 296, 804, 296, "#34d399", 3);
          PD.badge(c, 920, 296, "Nucleus (Controlled)", "#a7f3d0", "rgba(16,185,129,0.15)");
          c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("No growth factor → Ras turns OFF → cell rests normally.", 94, 344);

          // Bottom: Mutant Ras Oncogene
          PD.roundRect(c, 64, 396, 1152, 180, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#fda4af"; c.font = "800 17px Inter, sans-serif"; c.fillText("CANCER CELL — Mutant Ras (~25% of Human Tumors)", 94, 434);
          PD.badge(c, 195, 502, "NO Growth Factor", "#64748b", "rgba(100,116,139,0.18)");
          c.fillStyle = "#fb7185"; c.font = "800 22px Inter, sans-serif"; c.fillText("✕", 308, 510);
          PD.badge(c, 424, 502, "Receptor Idle", "#64748b", "rgba(100,116,139,0.16)");
          PD.pulseDot(c, 646, 502, 24, "#f43f5e", t);
          c.textAlign = "center";
          c.fillStyle = "#fff"; c.font = "900 13px Inter, sans-serif"; c.fillText("RAS ON", 646, 506);
          PD.arrow(c, 682, 502, 796, 502, "#fb7185", 4);
          PD.badge(c, 960, 502, "NON-STOP PROLIFERATION", "#fda4af", "rgba(244,63,94,0.22)");
          c.textAlign = "left";
          c.fillStyle = "#cbd5e1"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("First human oncogene discovered in bladder cancer cells.", 94, 550);
        }
      },
      {
        id: 3,
        shortTitle: "Rb & p53 Brakes",
        title: "Tumor Suppressor Genes: Master Brakes Rb & p53",
        narration: [
          "Tumor suppressor genes code for protective proteins that restrain the cell cycle, interfere with Ras, or trigger apoptosis in damaged cells.",
          "The Rb gene produces the master brake protein of the cell cycle; without Rb, the cell stays stuck in the ON mode and divides non-stop, as seen in retinoblastoma and up to seventy percent of osteosarcomas.",
          "The p53 gene is the most common genetic cause of human cancer, mutated in half of all tumor types and seventy-five percent of colorectal cancers.",
          "When DNA damage occurs, p53 pauses the cell cycle for repair—or triggers apoptosis—so genetic mistakes are never passed to daughter cells."
        ],
        notes: [
          "Tumor suppressors must be INACTIVATED to promote cancer.",
          "Rb = 'Master Brake' of cell cycle (retinoblastoma, ~70% osteosarcomas).",
          "p53 = most common mutated gene (50% of all cancers, 75% colorectal).",
          "p53 pauses cycle for repair OR triggers apoptosis."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Cell-Cycle Brakes:  Rb (Master Brake)  &  p53 (Pause or Apoptosis)", "#3a1b42");
          const step = PD.stepOf(p, 4);
          // Rb Card
          PD.roundRect(c, 64, 194, 560, 380, 22, "rgba(15,23,42,0.86)", step === 1 ? "#38bdf8" : "rgba(148,163,184,0.22)", step === 1 ? 3 : 1.5);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "900 30px Inter, sans-serif"; c.fillText("Rb Gene", 344, 248);
          PD.badge(c, 344, 286, "MASTER BRAKE OF CELL CYCLE", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.card(c, 98, 326, 492, 100, "Normal Rb", ["Holds the cell cycle OFF until ready to divide"], "#34d399", step === 1);
          PD.card(c, 98, 444, 492, 100, "Mutated / Lost Rb", ["Stuck in ON mode → non-stop division", "Retinoblastoma · 70% Osteosarcoma"], "#fb7185", step === 1);

          // p53 Card
          PD.roundRect(c, 656, 194, 560, 380, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#fbbf24" : "rgba(148,163,184,0.22)", step >= 2 ? 3 : 1.5);
          c.fillStyle = "#fcd34d"; c.font = "900 30px Inter, sans-serif"; c.fillText("p53 Gene", 936, 248);
          PD.badge(c, 936, 286, "50% OF ALL CANCERS  •  75% COLORECTAL", "#fbbf24", "rgba(245,158,11,0.18)");
          PD.badge(c, 936, 356, "DNA Damage Detected!", "#fb7185", "rgba(244,63,94,0.2)");
          PD.arrow(c, 886, 376, 800, 428, "#38bdf8", 3);
          PD.arrow(c, 986, 376, 1070, 428, "#34d399", 3);
          PD.card(c, 690, 434, 232, 110, "Pause & Repair", ["Stops cycle to fix", "genetic errors first"], "#38bdf8", step === 3);
          PD.card(c, 948, 434, 232, 110, "Apoptosis", ["Eliminates cell if", "damage is unfixable"], "#34d399", step === 3);
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Proto-Oncogenes (MYC)",
        title: "Proto-Oncogenes vs Oncogenes & MYC Activation",
        narration: [
          "Proto-oncogenes are normal genes present in every healthy cell that stimulate division at three levels: growth receptors, second messengers like Ras, and transcription factors like MYC.",
          "In healthy cells, MYC transcription factors turn on only when growth factors signal the surface.",
          "When carcinogens damage DNA and overactivate a proto-oncogene, it transforms into a cancer-causing oncogene—jammed permanently ON.",
          "Overstimulated oncogenes produce excess cyclins that overwhelm tumor suppressor brakes, pushing the cell into relentless proliferation."
        ],
        notes: [
          "Proto-oncogenes = normal growth-promoting genes (~70 oncogenes known).",
          "3 levels: (1) Receptors, (2) 2nd messengers (Ras), (3) Transcription factors (MYC).",
          "Proto-oncogene + overactivation/carcinogen → ONCOGENE.",
          "Excess cyclins overwhelm suppressor brakes → loss of growth balance."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Normal Regulated Growth (Proto-Oncogene)  →  Jammed ON (Oncogene)", "#2f244f");
          const step = PD.stepOf(p, 4);
          const levels = [
            { x: 64,  title: "Level 1: Receptors", sub: "Bind growth-stimulating\nhormones & factors", col: "#38bdf8" },
            { x: 462, title: "Level 2: 2nd Messengers", sub: "e.g. Ras protein relays\nsignal to nucleus", col: "#a78bfa" },
            { x: 860, title: "Level 3: Transcription", sub: "e.g. MYC turns on\ncell-cycle genes", col: "#f59e0b" }
          ];
          levels.forEach((lv, i) => {
            PD.card(c, lv.x, 198, 356, 134, lv.title, lv.sub.split("\n"), lv.col, step <= 1);
            if (i < 2) PD.arrow(c, lv.x + 360, 265, lv.x + 394, 265, lv.col, 3.5);
          });
          // Balance scale: Gas vs Brakes
          PD.roundRect(c, 64, 372, 1152, 204, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#f8fafc"; c.font = "800 18px Inter, sans-serif"; c.fillText("Growth Balance: Proto-Oncogene → Oncogene", 640, 408);
          const tilt = step >= 2 ? -0.14 : Math.sin(t * 1.5) * 0.02;
          c.save();
          c.translate(640, 492);
          c.rotate(tilt);
          c.strokeStyle = "#cbd5e1"; c.lineWidth = 6;
          c.beginPath(); c.moveTo(-280, 0); c.lineTo(280, 0); c.stroke();
          PD.roundRect(c, -310, -54, 195, 50, 12, "rgba(244,63,94,0.3)", "#fb7185", 2);
          c.fillStyle = "#fecdd3"; c.font = "800 14px Inter, sans-serif"; c.fillText(step >= 2 ? "ONCOGENE + Cyclins" : "Proto-Oncogene", -212, -24);
          PD.roundRect(c, 115, -54, 195, 50, 12, "rgba(16,185,129,0.25)", "#34d399", 2);
          c.fillStyle = "#a7f3d0"; c.fillText("Tumor Suppressors", 212, -24);
          c.restore();
          PD.circle(c, 640, 504, 10, "#fbbf24");
          c.fillStyle = "#94a3b8"; c.font = "600 13px Inter, sans-serif"; c.fillText("~70 oncogenes known — normal genes that turn harmful when overactivated!", 640, 556);
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Autonomy & Anaplasia",
        title: "Adhesion, Contact Inhibition, Autonomy & Anaplasia",
        narration: [
          "Normal cells stay anchored to matching neighbors using cell adhesion molecules, and stop dividing when crowded—a safeguard called contact inhibition.",
          "If a normal cell detaches from its tissue matrix, it triggers apoptosis so it cannot drift and survive elsewhere.",
          "Cancer cells display autonomy: they lose inhibitory receptors, make their own growth factors, ignore contact inhibition, pile up in layers, and lose adhesion so they can metastasize.",
          "Many also show anaplasia—loss of differentiation—losing normal function and even producing ectopic hormones like ADH or parathyroid hormone in lung cancers."
        ],
        notes: [
          "Contact inhibition = normal cells stop dividing when crowded.",
          "Cell adhesion loss → normal cells die (apoptosis); cancer cells detach & spread.",
          "Autonomy = independence from external growth control signals.",
          "Anaplasia = loss of differentiation (aggressive; ectopic ADH / PTH in lung cancer)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Normal Monolayer (Contact Inhibition) vs Disorderly Cancer Autonomy & Anaplasia", "#1b334f");
          const step = PD.stepOf(p, 4);
          // Left: Normal cells in tidy single layer
          PD.roundRect(c, 64, 192, 560, 380, 22, "rgba(15,23,42,0.85)", step <= 1 ? "#34d399" : "rgba(148,163,184,0.22)", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#6ee7b7"; c.font = "800 18px Inter, sans-serif"; c.fillText("Normal Tissue (Tidy & Anchored)", 344, 232);
          PD.roundRect(c, 98, 412, 492, 12, 6, "#475569");
          for (let i = 0; i < 6; i++) {
            PD.roundRect(c, 108 + i * 80, 336, 72, 72, 14, "rgba(16,185,129,0.28)", "#34d399", 2.2);
            PD.circle(c, 144 + i * 80, 372, 14, "#a7f3d0");
          }
          c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif";
          c.fillText("✓ Contact inhibition stops crowding", 344, 466);
          c.fillText("✓ Adhesion molecules anchor to matrix", 344, 494);
          c.fillText("✓ Detached cell → Apoptosis", 344, 522);

          // Right: Cancer cells piling up + detaching
          PD.roundRect(c, 656, 192, 560, 380, 22, "rgba(15,23,42,0.85)", step >= 2 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#fda4af"; c.font = "800 18px Inter, sans-serif"; c.fillText("Cancer (Autonomy & Anaplasia)", 936, 232);
          PD.roundRect(c, 690, 412, 492, 12, 6, "#475569");
          const pile = [[710,342,60,64],[776,348,66,58],[848,338,58,68],[916,350,70,56],[994,344,54,62],[750,282,62,56],[822,272,72,62],[908,284,58,56],[835,238,54,40]];
          pile.forEach(([x,y,w,h], i) => {
            PD.roundRect(c, x, y, w, h, 14, "rgba(244,63,94,0.34)", "#fb7185", 2);
            PD.circle(c, x + w * 0.5, y + h * 0.5, 10, "#fecdd3");
          });
          // Detached escaping cell
          const escX = 1068 + ((t * 36) % 72);
          PD.circle(c, escX, 290, 16, "#e11d48", "#fda4af", 2);
          c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif";
          c.fillText("✕ Ignores growth inhibitors & piles up", 936, 466);
          c.fillText("✕ Loses adhesion → Invades / spreads", 936, 494);
          c.fillText("✕ Anaplasia (ectopic ADH/PTH in lung)", 936, 522);
          c.textAlign = "left";
        }
      },
      {
        id: 6,
        shortTitle: "Telomere Cell Clock",
        title: "Loss of the Cell Clock: Telomeres & Telomerase",
        narration: [
          "Normal cells count their divisions using telomeres—protective caps on chromosome ends that shorten slightly with every cell division.",
          "When telomeres reach a critically short threshold, functioning Rb and p53 proteins stop the cell cycle so the cell enters senescence.",
          "If a cell bypasses this stop without Rb and p53, chromosomes fuse and break chaotically, destroying the cell.",
          "Cancer cells defeat this clock by secreting telomerase, an enzyme that rebuilds telomere ends—granting cellular immortality and time to accumulate more dangerous mutations."
        ],
        notes: [
          "Telomeres = end caps of chromosomes that shorten with every division.",
          "Short telomeres + working Rb & p53 → cell stops dividing (senescence).",
          "Telomerase = enzyme replacing telomere ends → CANCER CELL IMMORTALITY.",
          "Continuous division allows accumulation of further immune-evading mutations."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Normal Shortening (Senescence) vs Cancer Telomerase (Immortality)", "#332054");
          const step = PD.stepOf(p, 4);
          // Top: Normal shortening
          PD.roundRect(c, 64, 195, 1152, 175, 22, "rgba(15,23,42,0.86)", step <= 1 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("NORMAL CELL — Telomere Countdown Clock", 96, 232);
          [0, 1, 2, 3].forEach(i => {
            const bx = 130 + i * 260;
            const capW = Math.max(8, 52 - i * 15);
            PD.roundRect(c, bx, 282, capW, 30, 8, "#fbbf24");
            PD.roundRect(c, bx + capW + 2, 282, 110, 30, 8, "#38bdf8");
            PD.roundRect(c, bx + capW + 114, 282, capW, 30, 8, "#fbbf24");
            c.textAlign = "center";
            c.fillStyle = "#94a3b8"; c.font = "600 12px Inter, sans-serif";
            c.fillText(i < 3 ? `Division ${i * 15 + 1}` : "Short → STOP (Rb/p53)", bx + capW + 56, 336);
            if (i < 3) PD.arrow(c, bx + capW * 2 + 124, 297, bx + 252, 297, "#64748b", 2.5, 8);
          });
          c.textAlign = "left";

          // Bottom: Cancer Telomerase
          PD.roundRect(c, 64, 398, 1152, 178, 22, "rgba(15,23,42,0.86)", step >= 3 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#fda4af"; c.font = "800 17px Inter, sans-serif"; c.fillText("CANCER CELL — Telomerase Rebuilds Caps (IMMORTAL!)", 96, 434);
          const grow = 36 + Math.sin(t * 2.5) * 14;
          PD.roundRect(c, 160, 482, grow, 34, 8, "#34d399", "#a7f3d0", 2);
          PD.roundRect(c, 160 + grow + 2, 482, 220, 34, 8, "#f43f5e");
          PD.roundRect(c, 384 + grow, 482, grow, 34, 8, "#34d399", "#a7f3d0", 2);
          PD.badge(c, 640, 499, "Telomerase Enzyme", "#6ee7b7", "rgba(16,185,129,0.22)");
          PD.arrow(c, 742, 499, 822, 499, "#34d399", 3.5);
          PD.badge(c, 1005, 499, "Divides Forever (∞ Immortality)", "#fda4af", "rgba(244,63,94,0.22)");
          c.fillStyle = "#cbd5e1"; c.font = "500 13px Inter, sans-serif"; c.fillText("No clock = unlimited divisions + time to accumulate extra immune-evading mutations.", 96, 550);
        }
      }
    ]
  };
})();
