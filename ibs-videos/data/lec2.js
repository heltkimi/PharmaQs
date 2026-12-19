// PharmaDojo IBS 1 — Lecture 2: Cell Injury, Cell Death & Adaptations
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec2",
    code: "Lecture 2",
    title: "Cell Injury, Cell Death & Adaptations",
    prof: "Assoc. Prof. Eman Ramadan",
    prevUrl: "lecture-1.html", prevLabel: "Lecture 1",
    nextUrl: "lecture-3.html", nextLabel: "Lecture 3",
    chapters: [
      {
        id: 1,
        shortTitle: "ATP Depletion Cascade",
        title: "Loss of Energy (ATP Depletion) & Pump Failure",
        narration: [
          "Welcome to Lecture 2 on Cell Injury, Adaptations, and Cell Death. One of the most common mechanisms of hypoxic and chemical injury is ATP depletion.",
          "When oxygen drops during ischemia, mitochondria stop producing ATP. Notice that cardiac muscle tolerates only about twenty minutes of ischemia, compared to two hours for skeletal muscle.",
          "Without ATP, the sodium-potassium pump fails: sodium and calcium flood into the cell while potassium leaks out, drawing water inward and causing acute cell swelling.",
          "At the same time, the cell switches to anaerobic glycolysis, accumulating lactic acid and inorganic phosphates that drop intracellular pH and disrupt enzyme function."
        ],
        notes: [
          "Ischemia tolerance: Cardiac muscle ≈ 20 min  |  Skeletal muscle ≈ 2 hours.",
          "ATP depletion → Na⁺/K⁺ pump fails → ↑ intracellular Na⁺ & Ca²⁺, ↓ K⁺ → swelling.",
          "Switch to anaerobic metabolism → ↑ lactic acid & inorganic phosphate → ↓ intracellular pH.",
          "Function is lost BEFORE biochemical or morphological signs appear."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Hypoxia / Ischemia  →  ↓ ATP  →  Pump Failure & Lactic Acidosis", "#4a1932");
          const step = PD.stepOf(p, 4);
          const steps = [
            "1. Hypoxia / Ischemia hits mitochondria",
            "2. ATP drops → Na⁺/K⁺ & Na⁺/Ca²⁺ pumps fail",
            "3. Na⁺, Ca²⁺ & H₂O rush IN → Cell swells",
            "4. Anaerobic shift → Lactic acid → ↓ pH"
          ];
          PD.stepList(c, 66, 210, 445, steps, step, "#fb7185", 76);

          // Animated swelling cell on right
          const cx = 875, cy = 370;
          const swell = step >= 2 ? 1 + 0.14 * Math.sin(t * 2.5) + 0.12 : 1;
          PD.roundRect(c, 558, 190, 650, 390, 24, "rgba(15,23,42,0.8)", "rgba(244,63,94,0.3)", 1.5);
          PD.circle(c, cx, cy, 108 * swell, step >= 3 ? "rgba(244,63,94,0.2)" : "rgba(99,102,241,0.18)", step >= 2 ? "#fb7185" : "#818cf8", 4);
          PD.circle(c, cx, cy - 8, 36, "rgba(148,163,184,0.25)", "#cbd5e1", 2);
          c.textAlign = "center";
          c.fillStyle = "#f8fafc"; c.font = "800 14px Inter, sans-serif"; c.fillText("Nucleus", cx, cy - 3);
          if (step >= 1) {
            // Failed pump badge + Na+/Ca2+/H2O rushing IN while K+ leaks OUT
            PD.badge(c, cx - 125, cy - 88, "Na⁺/K⁺ Pump ✕ (No ATP)", "#fcd34d", "rgba(245,158,11,0.2)");
            const ions = [["Na⁺ IN","#fb7185"],["H₂O IN","#38bdf8"],["Ca²⁺ IN","#f59e0b"],["K⁺ OUT","#34d399"]];
            ions.forEach(([lbl, col], i) => {
              const ang = i * 1.57 + 0.4;
              const isOut = i === 3;
              const d = isOut ? 92 + ((t * 36) % 62) : 162 - ((t * 40) % 62);
              PD.badge(c, cx + Math.cos(ang) * d, cy + Math.sin(ang) * d, lbl, col, "rgba(15,23,42,0.88)");
            });
          }
          if (step >= 3) {
            PD.badge(c, cx, cy + 56, "↑ Lactic Acid  →  ↓ pH", "#fcd34d", "rgba(245,158,11,0.22)");
          }
          PD.badge(c, 875, 222, "Cardiac: 20 min max  |  Skeletal: 2 hrs", "#fda4af", "rgba(244,63,94,0.16)");
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "Ca²⁺ & 4 Enzymes",
        title: "Loss of Calcium Homeostasis & Destructive Enzymes",
        narration: [
          "Normally, cytosolic free calcium is ten thousand times lower than extracellular calcium or calcium stored inside mitochondria and the endoplasmic reticulum.",
          "During ischemia or toxin exposure, calcium floods into the cytosol from both outside the cell and internal stores.",
          "This calcium surge activates four destructive enzyme families inside the cell.",
          "Phospholipases destroy membrane phospholipids, proteases break down structural proteins, ATPases burn remaining ATP, and endonucleases fragment nuclear DNA."
        ],
        notes: [
          "Normal cytosolic Ca²⁺ is 10,000× lower than ECF & ER/mitochondria stores.",
          "Phospholipases → degrade membrane phospholipids.",
          "Proteases → break down cytoskeletal & cellular proteins.",
          "ATPases → deplete ATP further  |  Endonucleases → damage nuclear DNA."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Cytosolic Ca²⁺ Surge (10,000× Gradient Lost) → 4 Destructive Enzymes", "#3d1e4d");
          const step = PD.stepOf(p, 4);
          // Central pulsing Ca2+ hub
          const cx = 640, cy = 265;
          PD.pulseDot(c, cx, cy, 42, "#f59e0b", t);
          c.textAlign = "center";
          c.fillStyle = "#0f172a"; c.font = "900 26px Inter, sans-serif"; c.fillText("↑ Ca²⁺", cx, cy + 9);
          c.fillStyle = "#fcd34d"; c.font = "700 13px Inter, sans-serif"; c.fillText("Floods in from ECF + ER + Mitochondria", cx, cy + 68);

          const enzymes = [
            { x: 64,  title: "1. Phospholipases", target: "Membrane Lipids", effect: "Plasma & organelle\nmembrane breakdown", col: "#fb7185" },
            { x: 364, title: "2. Proteases", target: "Cell Proteins", effect: "Cytoskeleton &\nstructural collapse", col: "#38bdf8" },
            { x: 664, title: "3. ATPases", target: "Remaining ATP", effect: "Deepens energy\ndepletion crisis", col: "#fbbf24" },
            { x: 964, title: "4. Endonucleases", target: "Nuclear DNA", effect: "Chromatin & DNA\nfragmentation", col: "#a78bfa" }
          ];
          enzymes.forEach((e, i) => {
            const act = step >= i || step === 3;
            PD.arrow(c, cx + (i - 1.5) * 40, cy + 82, e.x + 126, 386, e.col, 3);
            PD.roundRect(c, e.x, 390, 252, 185, 20, act ? "rgba(30,41,59,0.92)" : "rgba(15,23,42,0.7)", act ? e.col : "rgba(148,163,184,0.22)", act ? 2.8 : 1.4);
            c.fillStyle = e.col; c.font = "800 17px Inter, sans-serif"; c.fillText(e.title, e.x + 126, 428);
            PD.badge(c, e.x + 126, 464, e.target, e.col, "rgba(15,23,42,0.85)");
            c.fillStyle = "#cbd5e1"; c.font = "500 13.5px Inter, sans-serif";
            e.effect.split("\n").forEach((ln, li) => c.fillText(ln, e.x + 126, 514 + li * 22));
          });
          c.textAlign = "left";
        }
      },
      {
        id: 3,
        shortTitle: "ROS & Free Radicals",
        title: "Reactive Oxygen Species & Antioxidant Defense",
        narration: [
          "Free radicals are unstable chemical species carrying a single unpaired electron in their outer orbital, making them aggressively reactive with nearby molecules.",
          "Key reactive oxygen species include superoxide anion, hydrogen peroxide, and the highly toxic hydroxyl radical, commonly generated by radiation and toxic chemicals.",
          "When unchecked, reactive oxygen species damage cell membranes, denature proteins, and cause DNA mutations.",
          "Cells neutralize free radicals through five defenses: spontaneous decay, superoxide dismutase, glutathione, catalase, and antioxidant vitamins E, A, C, and beta-carotene."
        ],
        notes: [
          "Free radical = molecule with a single unpaired electron in outer orbital.",
          "Key ROS: Superoxide (O₂•⁻), Hydrogen peroxide (H₂O₂), Hydroxyl radical (•OH).",
          "5 Neutralizers: Spontaneous decay, SOD, Glutathione (GSH), Catalase, Vitamins E, A, C & β-carotene."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Unpaired Electron Instability  •  ROS Attack vs 5 Antioxidant Defenses", "#1d3557");
          const step = PD.stepOf(p, 4);
          // Unstable Radical Orb on Left
          PD.roundRect(c, 64, 195, 500, 380, 22, "rgba(15,23,42,0.84)", step <= 2 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.2);
          const ox = 314, oy = 350;
          PD.circle(c, ox, oy, 76, "rgba(244,63,94,0.12)", "#fb7185", 2);
          PD.circle(c, ox, oy, 30, "#f43f5e", "#fecdd3", 2);
          c.textAlign = "center";
          c.fillStyle = "#fff"; c.font = "800 15px Inter, sans-serif"; c.fillText("ROS", ox, oy + 5);
          // Orbiting unpaired electron
          const ang = t * 3.2;
          PD.pulseDot(c, ox + Math.cos(ang) * 76, oy + Math.sin(ang) * 76, 8, "#fde047", t);
          c.fillStyle = "#fda4af"; c.font = "800 16px Inter, sans-serif"; c.fillText("Single Unpaired Electron", ox, 232);
          c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif";
          c.fillText("O₂•⁻ (Superoxide)  •  H₂O₂  •  •OH (Hydroxyl)", ox, 476);
          PD.badge(c, ox, 526, "Damages Lipids · Proteins · DNA", "#fb7185", "rgba(244,63,94,0.18)");

          // Shield arrow
          PD.arrow(c, 568, 385, 626, 385, "#34d399", 4);

          // 5 Neutralizers on Right
          PD.roundRect(c, 634, 195, 582, 380, 22, "rgba(15,23,42,0.84)", step >= 3 ? "#34d399" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#6ee7b7"; c.font = "800 18px Inter, sans-serif"; c.fillText("5 Ways Cells Neutralize Free Radicals", 925, 232);
          const defs = [
            ["1. Spontaneous Decay", "Unstable radicals decay on their own"],
            ["2. Superoxide Dismutase (SOD)", "Converts O₂•⁻ → H₂O₂"],
            ["3. Glutathione (GSH)", "Cellular redox scavenger"],
            ["4. Catalase", "Breaks down H₂O₂ → H₂O + O₂"],
            ["5. Antioxidant Vitamins", "Vitamins E, A, C & β-carotene"]
          ];
          c.textAlign = "left";
          defs.forEach(([ttl, sub], i) => {
            const y = 258 + i * 60;
            PD.roundRect(c, 662, y, 526, 48, 12, step === 3 ? "rgba(16,185,129,0.14)" : "rgba(30,41,59,0.65)", "rgba(52,211,153,0.35)", 1.4);
            c.fillStyle = "#6ee7b7"; c.font = "800 13.5px Inter, sans-serif"; c.fillText(ttl, 680, y + 21);
            c.fillStyle = "#cbd5e1"; c.font = "500 12px Inter, sans-serif"; c.fillText(sub, 680, y + 39);
          });
        }
      },
      {
        id: 4,
        shortTitle: "Cellular Adaptations",
        title: "Atrophy, Hypertrophy & Hyperplasia (Reversible)",
        narration: [
          "When injury is mild or brief, cells adapt reversibly to reach a new steady state compatible with survival.",
          "Atrophy is a decrease in cell size and function, seen in skeletal muscle during prolonged bed rest, denervation, malnutrition, or loss of hormonal stimulation.",
          "Hypertrophy is an increase in cell size due to increased workload, crucial in non-dividing cells like cardiac and skeletal muscle.",
          "Hyperplasia is an increase in cell number through mitosis, occurring only in dividing cells such as liver regeneration, endometrial growth, or benign prostatic hyperplasia."
        ],
        notes: [
          "Atrophy = ↓ cell SIZE (disuse, denervation, low blood flow, malnutrition, ↓ hormones).",
          "Hypertrophy = ↑ cell SIZE (non-dividing cells: skeletal & cardiac muscle, LV hypertrophy).",
          "Hyperplasia = ↑ cell NUMBER via mitosis (liver regeneration, BPH, endometrial hyperplasia).",
          "All three are adaptive responses to mild/reversible stress."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Normal Cell vs Atrophy (↓ Size) vs Hypertrophy (↑ Size) vs Hyperplasia (↑ Number)", "#16384c");
          const step = PD.stepOf(p, 4);
          const drawCluster = (cx, cy, count, r, col) => {
            if (count === 4) {
              [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy]) => {
                PD.roundRect(c, cx + dx * (r + 5) - r, cy + dy * (r + 5) - r, r * 2, r * 2, 10, col + "33", col, 2.2);
                PD.circle(c, cx + dx * (r + 5), cy + dy * (r + 5), Math.max(4, r * 0.34), col);
              });
            } else {
              for (let i = 0; i < count; i++) {
                const colI = (i % 4) - 1.5, rowI = Math.floor(i / 4) - 0.5;
                PD.roundRect(c, cx + colI * 34 - 14, cy + rowI * 34 - 14, 28, 28, 7, col + "33", col, 2);
                PD.circle(c, cx + colI * 34, cy + rowI * 34, 5, col);
              }
            }
          };
          const panels = [
            { x: 64,  title: "Normal",      col: "#94a3b8", r: 24, n: 4, sub: "Baseline cell\nsize & count", act: step === 0 },
            { x: 356, title: "Atrophy",     col: "#38bdf8", r: 15, n: 4, sub: "↓ Cell SIZE\nDisuse · Denervation", act: step === 1 },
            { x: 648, title: "Hypertrophy", col: "#f59e0b", r: 34, n: 4, sub: "↑ Cell SIZE\nHeart & Skeletal muscle", act: step === 2 },
            { x: 940, title: "Hyperplasia", col: "#10b981", r: 14, n: 8, sub: "↑ Cell NUMBER\nMitotic cells (Liver, BPH)", act: step === 3 }
          ];
          panels.forEach(p0 => {
            PD.roundRect(c, p0.x, 195, 276, 378, 22, "rgba(15,23,42,0.82)", p0.act ? p0.col : "rgba(148,163,184,0.22)", p0.act ? 3 : 1.4);
            c.textAlign = "center";
            c.fillStyle = p0.col; c.font = "800 18px Inter, sans-serif"; c.fillText(p0.title, p0.x + 138, 234);
            const pulse = p0.act ? Math.sin(t * 3) * 1.5 : 0;
            drawCluster(p0.x + 138, 365, p0.n, p0.r + pulse, p0.col);
            c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif";
            p0.sub.split("\n").forEach((ln, li) => c.fillText(ln, p0.x + 138, 502 + li * 22));
          });
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Metaplasia → Dysplasia",
        title: "Chronic Irritation: Metaplasia & Dysplasia",
        narration: [
          "Metaplasia is the replacement of one mature cell type with another better suited to withstand chronic irritation or inflammation.",
          "The classic exam example is cigarette smoke irritating the airway: normal ciliated columnar epithelium is replaced by stratified squamous epithelium.",
          "While tougher, stratified squamous cells lose cilia and mucus secretion, stripping away the airway's protective cleaning system.",
          "If irritation continues, dysplasia develops—disordered cell size, shape, and differentiation. Dysplasia is not yet cancer, and may be reversible, but it carries real malignant risk."
        ],
        notes: [
          "Metaplasia = replacement of one cell type with another (smoker airway: ciliated columnar → stratified squamous).",
          "Loss of cilia & mucus reduces airway defense against dirt and microbes.",
          "Dysplasia = abnormal cell size, shape & appearance (airway, cervix w/ HPV).",
          "Dysplasia is NOT cancer yet, possibly reversible, but premalignant."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Airway Remodeling Under Chronic Irritation (e.g. Cigarette Smoke)", "#422719");
          const step = PD.stepOf(p, 4);
          // Stage 1: Normal Ciliated Columnar
          PD.roundRect(c, 64, 210, 344, 320, 20, "rgba(15,23,42,0.84)", step === 0 ? "#10b981" : "rgba(148,163,184,0.22)", step === 0 ? 3 : 1.5);
          c.textAlign = "center";
          c.fillStyle = "#6ee7b7"; c.font = "800 17px Inter, sans-serif"; c.fillText("1. Normal Columnar", 236, 248);
          for (let i = 0; i < 6; i++) {
            const x = 104 + i * 46;
            PD.roundRect(c, x, 310, 38, 128, 6, "rgba(16,185,129,0.28)", "#34d399", 1.8);
            PD.circle(c, x + 19, 410, 7, "#a7f3d0");
            // Swaying cilia
            const sw = Math.sin(t * 4 + i * 0.8) * 5;
            c.strokeStyle = "#6ee7b7"; c.lineWidth = 2;
            [10, 19, 28].forEach(dx => { c.beginPath(); c.moveTo(x + dx, 310); c.lineTo(x + dx + sw, 288); c.stroke(); });
          }
          c.fillStyle = "#cbd5e1"; c.font = "600 13px Inter, sans-serif"; c.fillText("Cilia + Mucus Protection ✓", 236, 488);

          PD.arrow(c, 412, 370, 464, 370, "#f59e0b", 3.5);
          PD.badge(c, 438, 336, "Smoke", "#f59e0b", "rgba(245,158,11,0.2)");

          // Stage 2: Metaplasia (Stratified Squamous)
          PD.roundRect(c, 468, 210, 344, 320, 20, "rgba(15,23,42,0.84)", step === 1 || step === 2 ? "#f59e0b" : "rgba(148,163,184,0.22)", step === 1 || step === 2 ? 3 : 1.5);
          c.fillStyle = "#fcd34d"; c.font = "800 17px Inter, sans-serif"; c.fillText("2. Metaplasia (Squamous)", 640, 248);
          for (let r = 0; r < 4; r++) {
            for (let q = 0; q < 5; q++) {
              PD.roundRect(c, 502 + q * 56, 335 + r * 26, 48, 22, 6, "rgba(245,158,11,0.25)", "#f59e0b", 1.5);
            }
          }
          c.fillStyle = "#cbd5e1"; c.font = "600 13px Inter, sans-serif"; c.fillText("Tougher, BUT NO cilia / mucus", 640, 488);

          PD.arrow(c, 816, 370, 868, 370, "#fb7185", 3.5);

          // Stage 3: Dysplasia
          PD.roundRect(c, 872, 210, 344, 320, 20, "rgba(15,23,42,0.84)", step === 3 ? "#fb7185" : "rgba(148,163,184,0.22)", step === 3 ? 3 : 1.5);
          c.fillStyle = "#fda4af"; c.font = "800 17px Inter, sans-serif"; c.fillText("3. Dysplasia (Disordered)", 1044, 248);
          const chaos = [[915,318,44,44],[972,300,52,66],[1040,322,38,52],[1094,305,62,72],[935,382,66,44],[1016,386,48,46],[1080,392,70,40]];
          chaos.forEach(([x,y,w,h], i) => {
            PD.roundRect(c, x, y, w, h, i % 2 ? 18 : 6, "rgba(244,63,94,0.32)", "#fb7185", 2);
            PD.circle(c, x + w * 0.5, y + h * 0.5, Math.min(w,h) * 0.25, "#fecdd3");
          });
          c.fillStyle = "#cbd5e1"; c.font = "600 13px Inter, sans-serif"; c.fillText("Abnormal size/shape · Risk of Cancer", 1044, 488);
          c.textAlign = "left";
        }
      },
      {
        id: 6,
        shortTitle: "Necrosis vs Apoptosis",
        title: "Necrosis, Apoptosis & Nuclear Changes of Cell Death",
        narration: [
          "When stress is severe or prolonged, the cell suffers irreversible injury and dies by either necrosis or apoptosis.",
          "Necrosis is always pathological: the cell and its mitochondria swell, the membrane ruptures, contents leak out, and a marked inflammatory response damages neighboring cells.",
          "Apoptosis is active, programmed cell death with no swelling and no inflammation: the cell shrinks cleanly and is engulfed by neighboring cells or phagocytes.",
          "Inside dying nuclei, recognize three classic changes: pyknosis where the nucleus shrinks into a dense mass, karyorrhexis where it fragments into pieces, and karyolysis where lysosomal enzymes dissolve it completely."
        ],
        notes: [
          "Necrosis (pathological): swelling + membrane rupture + marked INFLAMMATION.",
          "Apoptosis (programmed, active): shrinking + NO inflammation + engulfed cleanly.",
          "Pyknosis = shrunk, dense nucleus  |  Karyorrhexis = fragmented nucleus.",
          "Karyolysis = nucleus dissolved by hydrolytic lysosomal enzymes."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Pathological Rupture (Inflammation) vs Clean Programmed Death (Silent)", "#2c1a42");
          const step = PD.stepOf(p, 4);
          // Necrosis
          PD.roundRect(c, 64, 185, 560, 240, 22, "rgba(15,23,42,0.84)", step <= 1 ? "#fb7185" : "rgba(148,163,184,0.22)", step <= 1 ? 2.6 : 1.4);
          c.textAlign = "center";
          c.fillStyle = "#fda4af"; c.font = "800 19px Inter, sans-serif"; c.fillText("NECROSIS (Always Pathological)", 344, 222);
          const nx = 195, ny = 325;
          PD.circle(c, nx, ny, 62 + Math.sin(t * 3) * 4, "rgba(244,63,94,0.22)", "#fb7185", 3);
          for (let i = 0; i < 6; i++) {
            const a = i * 1.05 + t * 0.5;
            const d = 55 + ((t * 28) % 34);
            PD.circle(c, nx + Math.cos(a) * d, ny + Math.sin(a) * d, 5, "#fb7185");
          }
          c.textAlign = "left";
          c.fillStyle = "#e2e8f0"; c.font = "600 13.5px Inter, sans-serif";
          ["• Cell & organelle swelling", "• Membrane rupture / bursting", "• Marked inflammation", "• Damages neighboring cells"].forEach((l, i) => c.fillText(l, 300, 278 + i * 28));

          // Apoptosis
          PD.roundRect(c, 656, 185, 560, 240, 22, "rgba(15,23,42,0.84)", step === 2 ? "#34d399" : "rgba(148,163,184,0.22)", step === 2 ? 2.6 : 1.4);
          c.textAlign = "center";
          c.fillStyle = "#6ee7b7"; c.font = "800 19px Inter, sans-serif"; c.fillText("APOPTOSIS (Programmed Suicide)", 936, 222);
          const ax = 785, ay = 325;
          [[-24,-18,16],[16,-22,13],[22,16,15],[-18,22,14],[0,0,18]].forEach(([dx,dy,r], i) => {
            PD.circle(c, ax + dx + Math.sin(t * 2 + i) * 2, ay + dy, r, "rgba(16,185,129,0.28)", "#34d399", 2.2);
          });
          c.textAlign = "left";
          c.fillStyle = "#e2e8f0"; c.font = "600 13.5px Inter, sans-serif";
          ["• Active, orderly shrinking", "• NO swelling or rupture", "• ZERO inflammation", "• Engulfed cleanly by neighbors"].forEach((l, i) => c.fillText(l, 888, 278 + i * 28));

          // Bottom row: 3 Nuclear Changes
          PD.roundRect(c, 64, 448, 1152, 134, 20, "rgba(15,23,42,0.86)", step === 3 ? "#a78bfa" : "rgba(148,163,184,0.22)", step === 3 ? 2.5 : 1.4);
          c.textAlign = "center";
          c.fillStyle = "#d8b4fe"; c.font = "800 15px Inter, sans-serif"; c.fillText("3 Nuclear Changes in Dead Cells", 640, 476);
          const nuc = [
            { x: 250, name: "1. Pyknosis", desc: "Shrinks into dense mass" },
            { x: 640, name: "2. Karyorrhexis", desc: "Fragments into pieces" },
            { x: 1030, name: "3. Karyolysis", desc: "Dissolved by lysosomes" }
          ];
          nuc.forEach((n, i) => {
            if (i === 0) PD.circle(c, n.x - 95, 528, 16, "#a855f7", "#e9d5ff", 2);
            else if (i === 1) {
              PD.circle(c, n.x - 108, 520, 7, "#a855f7"); PD.circle(c, n.x - 90, 535, 8, "#c084fc"); PD.circle(c, n.x - 82, 516, 6, "#d8b4fe");
            } else {
              c.save(); c.setLineDash([4, 4]); PD.circle(c, n.x - 95, 528, 24, "rgba(168,85,247,0.08)", "#a78bfa", 2); c.restore();
            }
            c.textAlign = "left";
            c.fillStyle = "#f8fafc"; c.font = "800 15px Inter, sans-serif"; c.fillText(n.name, n.x - 56, 522);
            c.fillStyle = "#94a3b8"; c.font = "500 13px Inter, sans-serif"; c.fillText(n.desc, n.x - 56, 544);
          });
          c.textAlign = "left";
        }
      }
    ]
  };
})();
