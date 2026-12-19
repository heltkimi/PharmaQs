// PharmaDojo IBS 1 — Lecture 1: Cell Biology, Membrane Transport, Homeostasis & Body Fluids
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec1",
    code: "Lecture 1",
    title: "Cell Biology, Transport, Homeostasis & Body Fluids",
    prof: "Assoc. Prof. Eman Ramadan",
    prevUrl: null, prevLabel: null,
    nextUrl: "lecture-2.html", nextLabel: "Lecture 2",
    chapters: [
      {
        id: 1,
        shortTitle: "Levels of Organization",
        title: "Levels of Biological Organization & Cell Types",
        narration: [
          "Welcome to Lecture 1 of Integrated Body System 1. Living bodies are organized from the chemical level up to cells, tissues, organs, and complete organ systems.",
          "The cell is the basic structural and functional unit of life, and all living cells fall into two groups: prokaryotic cells like bacteria, and eukaryotic cells like human, plant, and fungal cells.",
          "Similar cells group together into four primary tissue types: epithelial for lining and exchange, connective for support, muscle for contraction, and nervous tissue for impulse transmission.",
          "Two or more tissues combine to form an organ such as the stomach, and cooperating organs form an organ system such as the digestive system."
        ],
        notes: [
          "Hierarchy: Chemical → Cellular → Tissue → Organ → Organ System.",
          "4 primary tissues: Epithelial, Connective, Muscle, and Nervous.",
          "Prokaryotic = bacteria & archaea; Eukaryotic = animals, plants, fungi, protists.",
          "Cell organelles: non-membranous (ribosomes, centrioles, cilia, cytoskeleton) vs membranous (ER, Golgi, mitochondria, lysosomes)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Chemical  →  Cellular  →  Tissue  →  Organ  →  Organ System", "#1e3a5f");
          const step = PD.stepOf(p, 4);
          const stages = [
            { lbl: "Chemical", sub: "DNA, Proteins,\nLipids, Carbs", col: "#38bdf8" },
            { lbl: "Cellular", sub: "Unit of life\n(Pro vs Euk)", col: "#6366f1" },
            { lbl: "Tissue", sub: "Epithelial, Muscle,\nNerve, Connective", col: "#a855f7" },
            { lbl: "Organ", sub: "2+ tissues\ne.g. Stomach", col: "#f43f5e" },
            { lbl: "System", sub: "2+ organs\ne.g. Digestive", col: "#10b981" }
          ];
          stages.forEach((s, i) => {
            const x = 68 + i * 234;
            const y = 215;
            const active = (step === 0 && i <= 1) || (step === 1 && i === 1) || (step === 2 && i === 2) || (step === 3 && i >= 3);
            PD.roundRect(c, x, y, 204, 198, 20, active ? "rgba(30,41,59,0.95)" : "rgba(15,23,42,0.72)", active ? s.col : "rgba(148,163,184,0.22)", active ? 3 : 1.5);
            // Icon glyph
            const cx = x + 102, cy = y + 66;
            const bob = Math.sin(t * 2.4 + i) * 3;
            if (i === 0) {
              PD.circle(c, cx - 18, cy + bob, 9, s.col);
              PD.circle(c, cx + 18, cy - bob, 9, "#7dd3fc");
              c.strokeStyle = "#cbd5e1"; c.lineWidth = 2.5;
              c.beginPath(); c.moveTo(cx - 10, cy + bob); c.lineTo(cx + 10, cy - bob); c.stroke();
            } else if (i === 1) {
              PD.circle(c, cx, cy, 28, "rgba(99,102,241,0.25)", s.col, 3);
              PD.circle(c, cx - 4, cy - 3, 10, "#a5b4fc");
            } else if (i === 2) {
              for (let r = -1; r <= 1; r++) for (let q = -1; q <= 1; q++) PD.roundRect(c, cx + q * 19 - 7, cy + r * 16 - 6, 14, 12, 4, "rgba(168,85,247,0.35)", s.col, 1.5);
            } else if (i === 3) {
              PD.ellipse(c, cx, cy + bob * 0.5, 28, 20, "rgba(244,63,94,0.28)", s.col, 3, -0.35);
            } else {
              PD.circle(c, cx - 14, cy - 10, 12, "rgba(16,185,129,0.35)", s.col, 2);
              PD.circle(c, cx + 16, cy - 6, 10, "rgba(16,185,129,0.35)", s.col, 2);
              PD.circle(c, cx, cy + 16, 12, "rgba(16,185,129,0.35)", s.col, 2);
            }
            c.textAlign = "center";
            c.fillStyle = s.col; c.font = "800 17px Inter, sans-serif"; c.fillText(s.lbl, cx, y + 126);
            c.fillStyle = "#cbd5e1"; c.font = "500 13px Inter, sans-serif";
            s.sub.split("\n").forEach((ln, li) => c.fillText(ln, cx, y + 152 + li * 20));
            if (i < 4) PD.arrow(c, x + 206, y + 99, x + 232, y + 99, "#64748b", 3, 9);
          });
          c.textAlign = "left";
          PD.card(c, 68, 458, 560, 118, "Prokaryotic vs Eukaryotic Cells", [
            "• Prokaryotic: Bacteria & Archaea (no membrane-bound nucleus)",
            "• Eukaryotic: Animals, Plants, Fungi & Protists (true nucleus + organelles)"
          ], "#38bdf8", step === 1);
          PD.card(c, 656, 458, 556, 118, "4 Major Tissue Types (Exam Favorite)", [
            "• Muscle (contract)  •  Nervous (transmit impulses)",
            "• Connective (support)  •  Epithelial (line surfaces & exchange)"
          ], "#a855f7", step === 2);
        }
      },
      {
        id: 2,
        shortTitle: "Plasma Membrane",
        title: "Phospholipid Bilayer, Proteins & Glycocalyx",
        narration: [
          "The plasma membrane surrounds every cell as a selectively permeable barrier built from lipids, proteins, and carbohydrates.",
          "Its core is a phospholipid bilayer: polar, hydrophilic phosphate heads face water on both sides, while nonpolar, hydrophobic fatty acid tails tuck inward away from water.",
          "Cholesterol stabilizes both leaflets, while integral proteins span the bilayer to act as channels, enzymes, and receptors, and peripheral proteins anchor the cytoskeleton.",
          "On the outer surface, carbohydrate chains attached to lipids and proteins form the glycocalyx, or sugar coat, giving each cell its identity such as the ABO blood group antigens."
        ],
        notes: [
          "Phospholipid: hydrophilic polar phosphate head + 2 hydrophobic fatty acid tails.",
          "Cholesterol resides on both sides to stabilize membrane fluidity.",
          "Integral proteins = channels, pores, enzymes, receptors; Peripheral = cytoskeletal anchoring.",
          "Glycocalyx = outer sugar coat (glycolipids + glycoproteins) → cell recognition & ABO blood type."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Hydrophilic Heads  •  Hydrophobic Tails  •  Integral Proteins  •  Outer Glycocalyx", "#1e295b");
          const step = PD.stepOf(p, 4);
          // Background extracellular / intracellular labels
          PD.badge(c, 180, 198, "EXTRACELLULAR (Water)", "#38bdf8", "rgba(56,189,248,0.12)");
          PD.badge(c, 180, 520, "INTRACELLULAR (Cytosol)", "#a78bfa", "rgba(167,139,250,0.12)");

          const my = 355;
          // Draw phospholipid bilayer with subtle fluid wave
          for (let x = 90; x <= 1190; x += 26) {
            if ((x > 365 && x < 445) || (x > 735 && x < 815)) continue;
            const wy = Math.sin(t * 2 + x * 0.02) * 3;
            c.strokeStyle = "#cbd5e1"; c.lineWidth = 2.4;
            c.beginPath();
            c.moveTo(x - 4, my - 38 + wy); c.lineTo(x - 6, my - 4 + wy);
            c.moveTo(x + 4, my - 38 + wy); c.lineTo(x + 6, my - 4 + wy);
            c.moveTo(x - 4, my + 38 + wy); c.lineTo(x - 6, my + 4 + wy);
            c.moveTo(x + 4, my + 38 + wy); c.lineTo(x + 6, my + 4 + wy);
            c.stroke();
            PD.circle(c, x, my - 46 + wy, 9.5, step === 1 ? "#38bdf8" : "#0ea5e9", "#e0f2fe", 1.5);
            PD.circle(c, x, my + 46 + wy, 9.5, step === 1 ? "#38bdf8" : "#0ea5e9", "#e0f2fe", 1.5);
          }

          // Integral Channel Protein
          PD.roundRect(c, 370, my - 66, 70, 132, 18, "rgba(99,102,241,0.35)", step === 2 ? "#a5b4fc" : "#6366f1", 3);
          PD.roundRect(c, 392, my - 66, 26, 132, 6, "#090f1e", null);
          const py = my - 56 + ((t * 58) % 112);
          PD.circle(c, 405, py, 6, "#34d399");

          // Integral Receptor Protein + Glycocalyx sugar chains
          PD.roundRect(c, 742, my - 66, 66, 132, 20, "rgba(16,185,129,0.32)", step === 2 ? "#6ee7b7" : "#10b981", 3);
          // Sugar chains (Glycocalyx)
          const sugarNodes = [[775, my - 92], [758, my - 114], [792, my - 112], [775, my - 134], [560, my - 72], [575, my - 95], [545, my - 96], [960, my - 72], [976, my - 94]];
          c.strokeStyle = "#f59e0b"; c.lineWidth = 2.5;
          [[775,my-66,775,my-92],[775,my-92,758,my-114],[775,my-92,792,my-112],[775,my-112,775,my-134],[560,my-52,560,my-72],[560,my-72,575,my-95],[560,my-72,545,my-96],[960,my-52,960,my-72],[960,my-72,976,my-94]].forEach(([a,b,d,e]) => {
            c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke();
          });
          sugarNodes.forEach(([sx, sy], i) => {
            PD.circle(c, sx, sy + Math.sin(t * 3 + i) * 2, 7.5, step === 3 ? "#fbbf24" : "#f59e0b", "#fef3c7", 1.5);
          });

          // Cholesterol wedges
          [220, 620, 1020].forEach(cx => {
            PD.roundRect(c, cx - 5, my - 34, 10, 26, 3, "#f43f5e", "#fda4af", 1);
            PD.roundRect(c, cx - 5, my + 8, 10, 26, 3, "#f43f5e", "#fda4af", 1);
          });

          // Peripheral protein anchoring underneath
          PD.roundRect(c, 890, my + 58, 120, 28, 12, "rgba(244,63,94,0.28)", "#fb7185", 2);

          // Callouts
          PD.card(c, 80, 540, 270, 92, "Phospholipid Bilayer", ["Heads = hydrophilic (polar)", "Tails = hydrophobic (nonpolar)"], "#38bdf8", step === 1);
          PD.card(c, 376, 540, 270, 92, "Integral & Channel", ["Span bilayer · move ions", "Cholesterol stabilizes fluidity"], "#818cf8", step === 2);
          PD.card(c, 672, 540, 250, 92, "Peripheral Protein", ["Inner anchor for cytoskeleton", "Relays intracellular signals"], "#fb7185", step === 2);
          PD.card(c, 948, 540, 252, 92, "Glycocalyx (Outer)", ["Carbohydrate cell fingerprint", "ABO blood group & recognition"], "#fbbf24", step === 3);
        }
      },
      {
        id: 3,
        shortTitle: "Passive Transport",
        title: "Simple Diffusion, Osmosis & Facilitated Diffusion",
        narration: [
          "Passive transport moves substances down their concentration gradient from high to low concentration, without spending any cellular ATP.",
          "In simple diffusion, small uncharged molecules such as oxygen, carbon dioxide, and lipid-soluble steroids slip directly through the phospholipid bilayer.",
          "Osmosis is the diffusion of water across a selectively permeable membrane, moving from low solute concentration to high solute concentration.",
          "In facilitated diffusion, polar or charged molecules like glucose and ions cross down their gradient using specific channel proteins or shape-changing carrier proteins."
        ],
        notes: [
          "Passive transport requires ZERO ATP (always high → low concentration).",
          "Simple diffusion: small uncharged (O₂, CO₂, H₂O) & lipid-soluble molecules (steroids).",
          "Osmosis: water moves from high water (low solute) → low water (high solute).",
          "Facilitated diffusion: open channel pores OR conformational-change carrier proteins."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Zero ATP  •  Crowded (HIGH)  →  Sparse (LOW)  •  Watch the Labeled Molecules & Ions", "#0f3d4c");
          const step = PD.stepOf(p, 3);
          const drawIon = (x, y, r, fill, stroke, txt, txtCol = "#090f1e") => {
            PD.circle(c, x, y, r, fill, stroke, 1.5);
            c.save();
            c.textAlign = "center"; c.textBaseline = "middle";
            c.fillStyle = txtCol; c.font = `900 ${r >= 12 ? 9.5 : 8}px Inter, sans-serif`;
            c.fillText(txt, x, y + 0.5);
            c.restore();
          };
          const cols = [
            { x: 64,  title: "1. Simple Diffusion",    sub: "Small uncharged O₂, CO₂, Steroids\nSlip directly between lipid tails", col: "#38bdf8", act: step === 0 },
            { x: 462, title: "2. Osmosis (Water)",     sub: "H₂O moves from LOW solute (top)\ntoward HIGH solute Na⁺ (bottom)",     col: "#2dd4bf", act: step === 1 },
            { x: 860, title: "3. Facilitated Diffusion", sub: "Charged Na⁺/K⁺ & Glucose blocked by\nlipids → MUST use Channel Protein", col: "#a78bfa", act: step === 2 }
          ];
          cols.forEach((panel, idx) => {
            PD.roundRect(c, panel.x, 178, 356, 404, 22, "rgba(15,23,42,0.86)", panel.act ? panel.col : "rgba(148,163,184,0.22)", panel.act ? 2.8 : 1.5);
            c.textAlign = "center";
            c.fillStyle = panel.col; c.font = "800 17.5px Inter, sans-serif"; c.fillText(panel.title, panel.x + 178, 212);
            c.fillStyle = "#cbd5e1"; c.font = "500 12.5px Inter, sans-serif";
            panel.sub.split("\n").forEach((ln, li) => c.fillText(ln, panel.x + 178, 542 + li * 18));

            const my = 382;
            if (idx < 2) {
              PD.membrane(c, panel.x + 28, panel.x + 328, my);
            } else {
              PD.membrane(c, panel.x + 28, panel.x + 140, my);
              PD.membrane(c, panel.x + 216, panel.x + 328, my);
              PD.roundRect(c, panel.x + 146, my - 38, 64, 76, 14, "rgba(167,139,250,0.3)", "#a78bfa", 2.6);
              PD.roundRect(c, panel.x + 165, my - 38, 26, 76, 5, "#070b14", null);
            }

            if (idx === 0) {
              // PANEL 1: Crowded O2 at top -> sparse O2 at bottom
              PD.badge(c, panel.x + 178, 240, "HIGH [O₂] · Crowded Outside", "#38bdf8", "rgba(56,189,248,0.16)");
              const topPts = [[70,272],[112,268],[156,276],[202,268],[246,274],[290,270],[92,306],[140,312],[188,304],[234,312],[276,306]];
              topPts.forEach(([dx, y], i) => drawIon(panel.x + dx, y + Math.sin(t * 2.5 + i) * 3, 12, "#38bdf8", "#e0f2fe", "O₂"));
              // Crossing O2 molecules
              for (let i = 0; i < 3; i++) {
                const frac = (t * 0.42 + i * 0.33) % 1;
                drawIon(panel.x + 115 + i * 62, 326 + frac * 116, 12, "#7dd3fc", "#ffffff", "O₂");
              }
              PD.arrow(c, panel.x + 314, 325, panel.x + 314, 442, "#38bdf8", 3, 9);
              // Sparse bottom
              [[110,468],[236,464]].forEach(([dx, y], i) => drawIon(panel.x + dx, y + Math.sin(t * 2 + i) * 2, 12, "#38bdf8", "#e0f2fe", "O₂"));
              PD.badge(c, panel.x + 178, 506, "LOW [O₂] · Sparse Inside", "#94a3b8", "rgba(15,23,42,0.85)");
            } else if (idx === 1) {
              // PANEL 2: Osmosis — LOW solute (1 Na+, many H2O) top -> HIGH solute (6 Na+, fewer H2O) bottom
              PD.badge(c, panel.x + 178, 240, "LOW Solute · HIGH Water (H₂O)", "#2dd4bf", "rgba(45,212,191,0.16)");
              // 1 lone orange solute on top
              drawIon(panel.x + 286, 290, 14, "#f59e0b", "#fef3c7", "Na⁺");
              // Many cyan H2O on top
              [[68,274],[104,268],[144,278],[184,270],[224,276],[86,310],[126,314],[168,308],[212,314],[248,308]].forEach(([dx, y], i) => {
                drawIon(panel.x + dx, y + Math.sin(t * 2.8 + i) * 2.5, 10, "#2dd4bf", "#ccfbf1", "H₂O");
              });
              // Crossing H2O downward
              for (let i = 0; i < 3; i++) {
                const frac = (t * 0.44 + i * 0.33) % 1;
                drawIon(panel.x + 110 + i * 66, 330 + frac * 112, 10, "#5eead4", "#ffffff", "H₂O");
              }
              PD.arrow(c, panel.x + 316, 326, panel.x + 316, 440, "#2dd4bf", 3, 9);
              // Crowded big Na+ solutes on bottom (salty side!)
              [[74,458],[122,474],[168,452],[214,474],[262,456],[296,476]].forEach(([dx, y], i) => {
                drawIon(panel.x + dx, y + Math.sin(t * 2 + i) * 2, 14, "#f59e0b", "#fef3c7", "Na⁺");
              });
              PD.badge(c, panel.x + 178, 506, "HIGH Solute (6 Na⁺) · Draws H₂O In!", "#fcd34d", "rgba(245,158,11,0.18)");
            } else {
              // PANEL 3: Facilitated Diffusion — crowded Na+/Glu top, blocked by lipids, flows through channel
              PD.badge(c, panel.x + 178, 240, "HIGH [Na⁺ / Glucose] · Crowded", "#c4b5fd", "rgba(167,139,250,0.18)");
              [[76,274],[118,268],[162,276],[206,270],[250,276],[290,272],[136,310],[178,306],[224,310]].forEach(([dx, y], i) => {
                drawIon(panel.x + dx, y + Math.sin(t * 2.5 + i) * 2.5, 12, i % 2 ? "#a78bfa" : "#f43f5e", "#f5f3ff", i % 2 ? "Glu" : "Na⁺", "#fff");
              });
              // Bouncing ion off lipid bilayer (showing why it needs a channel!)
              const bounceY = 336 - Math.abs(Math.sin(t * 3.5)) * 22;
              drawIon(panel.x + 76, bounceY, 12, "#f43f5e", "#fecdd3", "Na⁺", "#fff");
              c.fillStyle = "#fb7185"; c.font = "900 13px Inter, sans-serif"; c.fillText("✕ Blocked", panel.x + 76, 355);
              // Streaming through channel
              for (let i = 0; i < 3; i++) {
                const frac = (t * 0.45 + i * 0.33) % 1;
                drawIon(panel.x + 178, 326 + frac * 124, 11.5, i % 2 ? "#a78bfa" : "#f43f5e", "#ffffff", i % 2 ? "Glu" : "Na⁺", "#fff");
              }
              PD.arrow(c, panel.x + 258, 336, panel.x + 258, 434, "#a78bfa", 3, 9);
              // Sparse bottom
              [[116,468],[242,464]].forEach(([dx, y], i) => drawIon(panel.x + dx, y, 12, i ? "#a78bfa" : "#f43f5e", "#f5f3ff", i ? "Glu" : "Na⁺", "#fff"));
              PD.badge(c, panel.x + 178, 506, "LOW [Na⁺ / Glucose] · Sparse", "#94a3b8", "rgba(15,23,42,0.85)");
            }
          });
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Active & Bulk Transport",
        title: "Na⁺/K⁺ ATPase Pump, Endocytosis & Exocytosis",
        narration: [
          "Unlike passive transport, active transport spends ATP energy to pump substances against their concentration gradient.",
          "The classic example is the sodium-potassium pump, which hydrolyzes one ATP molecule to pump three sodium ions out of the cell and two potassium ions into the cell.",
          "For large particles, bulk transport uses membrane vesicles: endocytosis brings material inside through phagocytosis for solids, pinocytosis for fluids, or receptor-mediated endocytosis for specific molecules.",
          "In exocytosis, transport vesicles fuse with the plasma membrane to release contents outside, such as digestive enzymes, insulin, and dopamine."
        ],
        notes: [
          "Na⁺/K⁺-ATPase: 1 ATP → 3 Na⁺ OUT, 2 K⁺ IN (moves against gradients).",
          "Endocytosis (IN): Phagocytosis (solids), Pinocytosis (fluids), Receptor-mediated (specific hormones).",
          "Exocytosis (OUT): vesicles fuse with membrane → insulin, pancreatic enzymes, dopamine.",
          "Bulk transport ALWAYS requires cellular ATP energy."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "ATP-Driven Pumping (3 Na⁺ Out / 2 K⁺ In)  •  Vesicular Bulk Transport", "#3b1d5e");
          const step = PD.stepOf(p, 4);
          // Left Panel: Na+/K+ Pump
          PD.roundRect(c, 64, 185, 560, 392, 22, "rgba(15,23,42,0.84)", step <= 1 ? "#f59e0b" : "rgba(148,163,184,0.22)", step <= 1 ? 2.5 : 1.4);
          c.textAlign = "center";
          c.fillStyle = "#fcd34d"; c.font = "800 18px Inter, sans-serif"; c.fillText("Na⁺ / K⁺-ATPase Pump (Active)", 344, 222);
          PD.membrane(c, 98, 590, 380, 295, 395);
          PD.roundRect(c, 296, 326, 96, 108, 24, "rgba(245,158,11,0.28)", "#f59e0b", 3);
          c.fillStyle = "#fef3c7"; c.font = "800 13px Inter, sans-serif"; c.fillText("ATP→ADP", 344, 384);
          // 3 Na+ moving UP (out)
          for (let i = 0; i < 3; i++) {
            const frac = (t * 0.5 + i * 0.33) % 1;
            const x = 316 + (i - 1) * 18;
            const y = 468 - frac * 195;
            PD.circle(c, x, y, 12, "#f43f5e", "#fecdd3", 1.5);
            c.fillStyle = "#fff"; c.font = "800 9.5px Inter, sans-serif"; c.fillText("Na⁺", x, y + 3.5);
          }
          PD.arrow(c, 250, 460, 250, 285, "#fb7185", 3.5);
          c.fillStyle = "#fda4af"; c.font = "800 14px Inter, sans-serif"; c.fillText("3 Na⁺ OUT", 192, 295);

          // 2 K+ moving DOWN (in)
          for (let i = 0; i < 2; i++) {
            const frac = (t * 0.5 + i * 0.5) % 1;
            const x = 368 + i * 18;
            const y = 278 + frac * 195;
            PD.circle(c, x, y, 12, "#10b981", "#a7f3d0", 1.5);
            c.fillStyle = "#fff"; c.font = "800 9.5px Inter, sans-serif"; c.fillText("K⁺", x, y + 3.5);
          }
          PD.arrow(c, 438, 285, 438, 460, "#34d399", 3.5);
          c.fillStyle = "#6ee7b7"; c.font = "800 14px Inter, sans-serif"; c.fillText("2 K⁺ IN", 495, 462);
          c.fillStyle = "#94a3b8"; c.font = "600 13px Inter, sans-serif"; c.fillText("ECF (Outside): High Na⁺  •  ICF (Inside): High K⁺", 344, 540);

          // Right Panel: Endo vs Exo
          PD.roundRect(c, 656, 185, 560, 392, 22, "rgba(15,23,42,0.84)", step >= 2 ? "#38bdf8" : "rgba(148,163,184,0.22)", step >= 2 ? 2.5 : 1.4);
          c.fillStyle = "#7dd3fc"; c.font = "800 18px Inter, sans-serif"; c.fillText("Bulk Vesicular Transport (ATP)", 936, 222);
          PD.membrane(c, 688, 1184, 342, 785, 865);
          // Endocytosis (left side of panel)
          const endoY = 266 + ((t * 48) % 165);
          PD.circle(c, 825, endoY, 22, "rgba(56,189,248,0.28)", "#38bdf8", 2.5);
          PD.circle(c, 825, endoY, 6, "#bae6fd");
          PD.arrow(c, 745, 290, 745, 415, "#38bdf8", 3);
          c.fillStyle = "#bae6fd"; c.font = "800 14px Inter, sans-serif"; c.fillText("Endocytosis", 825, 470);
          c.fillStyle = "#94a3b8"; c.font = "500 12px Inter, sans-serif";
          c.fillText("• Phagocytosis (solid)", 825, 495);
          c.fillText("• Pinocytosis (fluid)", 825, 515);
          c.fillText("• Receptor-mediated", 825, 535);

          // Exocytosis (right side of panel)
          const exoY = 425 - ((t * 48) % 165);
          PD.circle(c, 1045, exoY, 22, "rgba(16,185,129,0.28)", "#10b981", 2.5);
          PD.circle(c, 1045, exoY - 4, 4, "#a7f3d0");
          PD.circle(c, 1052, exoY + 4, 4, "#a7f3d0");
          PD.arrow(c, 1125, 415, 1125, 290, "#34d399", 3);
          c.fillStyle = "#6ee7b7"; c.font = "800 14px Inter, sans-serif"; c.fillText("Exocytosis", 1045, 470);
          c.fillStyle = "#94a3b8"; c.font = "500 12px Inter, sans-serif";
          c.fillText("• Insulin secretion", 1045, 495);
          c.fillText("• Pancreatic enzymes", 1045, 515);
          c.fillText("• Dopamine release", 1045, 535);
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Organelles & Secretion",
        title: "Endomembrane Pathway, Mitochondria & Cytoskeleton",
        narration: [
          "Inside the cytoplasm, membranous organelles work like a coordinated factory for synthesis, packaging, energy, and recycling.",
          "Rough endoplasmic reticulum carries polyribosomes that synthesize secretory proteins, while smooth ER handles lipid metabolism, steroid hormones, calcium storage, and drug detoxification.",
          "The Golgi apparatus acts as the cell post office: it modifies proteins by glycosylation and phosphorylation, labels them with destination signals, and packages them into vesicles or lysosomes.",
          "Mitochondria power the cell with ATP, lysosomes digest debris with hydrolytic enzymes, and the cytoskeleton of microtubules, microfilaments, and intermediate filaments maintains shape and transport."
        ],
        notes: [
          "rER = secretory protein synthesis; sER = lipid/steroid synthesis, Ca²⁺ storage & drug detox.",
          "Golgi = 'post office' (modify, glycosylate, phosphorylate, sort & package).",
          "Lysosomes = hydrolytic enzymes (autophagosome, heterophagosome, residual bodies).",
          "Cytoskeleton: Microtubules (tubulin), Microfilaments (actin), Intermediate (keratin/desmin)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "rER → Transport Vesicle → Golgi 'Post Office' → Secretion / Lysosome", "#1a2f52");
          const step = PD.stepOf(p, 4);
          const boxes = [
            { x: 70, y: 225, w: 215, h: 165, title: "Nucleus & rER", lines: ["• Polyribosomes", "• Secretory proteins", "• Initial folding"], col: "#6366f1", act: step === 0 || step === 1 },
            { x: 350, y: 225, w: 215, h: 165, title: "Smooth ER (sER)", lines: ["• Drug detox", "• Lipid & steroid", "• Ca²⁺ pump/storage"], col: "#38bdf8", act: step === 1 },
            { x: 630, y: 225, w: 225, h: 165, title: "Golgi Complex", lines: ["• Glycosylation", "• Phosphorylation", "• Sort & tag signal"], col: "#f59e0b", act: step === 2 },
            { x: 925, y: 195, w: 280, h: 100, title: "Secretory Vesicle", lines: ["• Exocytosis of hormones & enzymes"], col: "#10b981", act: step >= 2 },
            { x: 925, y: 315, w: 280, h: 100, title: "Lysosome", lines: ["• Hydrolytic digestion (macrophages)"], col: "#f43f5e", act: step === 3 }
          ];
          boxes.forEach(b => PD.card(c, b.x, b.y, b.w, b.h, b.title, b.lines, b.col, b.act));

          PD.arrow(c, 286, 308, 348, 308, "#818cf8", 3);
          PD.arrow(c, 566, 308, 628, 308, "#38bdf8", 3);
          PD.arrow(c, 856, 275, 922, 245, "#10b981", 3);
          PD.arrow(c, 856, 338, 922, 365, "#f43f5e", 3);

          // Moving cargo dot along pipeline
          const frac = (t * 0.45) % 1;
          const vx = 285 + frac * 570;
          PD.pulseDot(c, vx, 308, 6.5, "#fde047", t);

          PD.card(c, 70, 452, 540, 122, "Mitochondria — Powerhouse", [
            "• Membranous organelle generating cellular ATP",
            "• Abundant in metabolically active cells (hepatocytes, muscle)"
          ], "#fb7185", step === 3);
          PD.card(c, 640, 452, 565, 122, "Cytoskeleton (3 Protein Filaments)", [
            "• Microtubules (tubulin): shape & vesicle transport",
            "• Microfilaments (actin): contraction & cleavage",
            "• Intermediate: Keratin (epithelium), Desmin (muscle)"
          ], "#2dd4bf", step === 3);
        }
      },
      {
        id: 6,
        shortTitle: "Homeostasis & Fluids",
        title: "Feedback Loops & ICF vs ECF Body Fluid Compartments",
        narration: [
          "Homeostasis keeps our internal environment stable, such as body temperature near 37 degrees Celsius and blood pH between 7.3 and 7.4.",
          "Most systems use negative feedback to oppose change, like insulin lowering blood glucose, while positive feedback amplifies a stimulus, as oxytocin intensifies labor contractions.",
          "Total body water is roughly seventy percent of body weight: fifty-five percent sits inside cells as intracellular fluid, and forty-five percent sits outside cells as extracellular fluid.",
          "Remember the dominant ions: extracellular fluid is rich in sodium and chloride, while intracellular fluid is rich in potassium, proteins, and phosphate, maintained by the sodium-potassium pump."
        ],
        notes: [
          "Negative feedback OPPOSES change (glucose, BP, temp); Positive ENHANCES it (oxytocin in childbirth).",
          "Feed-forward anticipates change (smell of food → salivation).",
          "Body water ≈ 70% BW → ICF 55% | ECF 45% (80% Interstitial + 20% Plasma).",
          "ECF main ions: Na⁺ & Cl⁻  |  ICF main ions: K⁺, proteins & HPO₄²⁻."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Negative vs Positive Feedback  •  Total Water ≈ 70% BW (55% ICF  |  45% ECF)", "#0e3a5c");
          const step = PD.stepOf(p, 4);

          // Left: Feedback loop
          PD.roundRect(c, 64, 185, 560, 392, 22, "rgba(15,23,42,0.84)", step <= 1 ? "#38bdf8" : "rgba(148,163,184,0.22)", step <= 1 ? 2.5 : 1.4);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 18px Inter, sans-serif"; c.fillText("Homeostatic Control Loops", 344, 220);

          PD.roundRect(c, 96, 250, 496, 138, 16, "rgba(16,185,129,0.12)", step === 0 || step === 1 ? "#10b981" : "#334155", 2);
          c.fillStyle = "#6ee7b7"; c.font = "800 15px Inter, sans-serif"; c.fillText("Negative Feedback (Opposes Change — Most Common)", 344, 278);
          PD.badge(c, 180, 326, "↑ Blood Glucose", "#fb7185", "rgba(244,63,94,0.18)");
          PD.arrow(c, 258, 326, 294, 326, "#cbd5e1", 2.5, 8);
          PD.badge(c, 344, 326, "Insulin", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 394, 326, 430, 326, "#cbd5e1", 2.5, 8);
          PD.badge(c, 502, 326, "↓ Returns Normal", "#34d399", "rgba(16,185,129,0.18)");
          c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("Also: Body Temp (37°C), Blood Pressure, Blood Osmolarity", 344, 368);

          PD.roundRect(c, 96, 412, 496, 138, 16, "rgba(245,158,11,0.12)", step === 1 ? "#f59e0b" : "#334155", 2);
          c.fillStyle = "#fcd34d"; c.font = "800 15px Inter, sans-serif"; c.fillText("Positive Feedback (Amplifies Stimulus)", 344, 440);
          PD.badge(c, 195, 488, "Contractions", "#f59e0b", "rgba(245,158,11,0.18)");
          PD.arrow(c, 270, 488, 305, 488, "#fcd34d", 2.5, 8);
          PD.badge(c, 360, 488, "Oxytocin", "#a855f7", "rgba(168,85,247,0.18)");
          PD.arrow(c, 415, 488, 452, 488, "#fcd34d", 2.5, 8);
          PD.badge(c, 514, 488, "Stronger!", "#fb7185", "rgba(244,63,94,0.18)");
          c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("Examples: Childbirth, Breastfeeding  |  Feed-forward: Smell of food", 344, 530);

          // Right: Body Fluid Bar & Ions
          PD.roundRect(c, 656, 185, 560, 392, 22, "rgba(15,23,42,0.84)", step >= 2 ? "#a855f7" : "rgba(148,163,184,0.22)", step >= 2 ? 2.5 : 1.4);
          c.fillStyle = "#d8b4fe"; c.font = "800 18px Inter, sans-serif"; c.fillText("Body Fluid Compartments (~70% BW)", 936, 220);

          // Proportional split bar
          const bx = 696, by = 250, bw = 480, bh = 58;
          const icfW = bw * 0.55;
          PD.roundRect(c, bx, by, icfW - 3, bh, 12, "rgba(99,102,241,0.45)", "#818cf8", 2);
          PD.roundRect(c, bx + icfW + 3, by, bw - icfW - 3, bh, 12, "rgba(14,165,233,0.45)", "#38bdf8", 2);
          c.fillStyle = "#ffffff"; c.font = "800 15px Inter, sans-serif";
          c.fillText("ICF — 55%", bx + icfW / 2, by + 26);
          c.font = "600 12px Inter, sans-serif"; c.fillText("Inside Cells", bx + icfW / 2, by + 46);
          c.font = "800 15px Inter, sans-serif";
          c.fillText("ECF — 45%", bx + icfW + (bw - icfW) / 2, by + 26);
          c.font = "600 12px Inter, sans-serif"; c.fillText("80% Interstitial · 20% Plasma", bx + icfW + (bw - icfW) / 2, by + 46);

          // Ion cards
          PD.card(c, 696, 336, 228, 210, "ICF (Inside)", [
            "Main Cation:",
            "  • K⁺ (Potassium)",
            "Main Anions:",
            "  • Proteins",
            "  • Phosphate (HPO₄²⁻)"
          ], "#818cf8", step === 3);
          PD.card(c, 948, 336, 228, 210, "ECF (Outside)", [
            "Main Cation:",
            "  • Na⁺ (Sodium)",
            "Main Anion:",
            "  • Cl⁻ (Chloride)",
            "Barriers: Mem & Vessel"
          ], "#38bdf8", step === 3);
          c.textAlign = "left";
        }
      }
    ]
  };
})();
