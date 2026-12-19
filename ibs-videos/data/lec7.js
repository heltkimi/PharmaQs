// PharmaDojo IBS 1 — Lecture 7: Nerve Physiology & Action Potentials
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec7",
    code: "Lecture 7",
    title: "Nerve Physiology & Action Potentials",
    prof: "Dr. Ienass Mohamed Bahaa El-Dein",
    prevUrl: "lecture-5-6.html", prevLabel: "Lectures 5 & 6",
    nextUrl: "lecture-8.html", nextLabel: "Lecture 8",
    chapters: [
      {
        id: 1,
        shortTitle: "Resting Potential (−70 mV)",
        title: "Causes of Resting Membrane Potential (−70 mV)",
        narration: [
          "Welcome to Lecture 7 on Nerve Physiology and Action Potentials. At rest, the inside of a nerve membrane is negative relative to the outside—resting at minus seventy millivolts.",
          "Ninety-three percent of this resting potential comes from passive forces: selective membrane permeability lets potassium diffuse out much more easily than sodium enters, while large negative proteins stay trapped inside.",
          "The remaining seven percent comes from active transport by the sodium-potassium pump.",
          "For every ATP molecule spent, the pump pushes three positive sodium ions out and brings only two positive potassium ions in, maintaining the negative interior."
        ],
        notes: [
          "RMP in nerves = −70 mV (polarized: inside negative vs outside).",
          "93% Passive forces: K⁺ permeability >> Na⁺ permeability + trapped (−) proteins/phosphates.",
          "7% Active force: Na⁺/K⁺ pump (1 ATP → 3 Na⁺ OUT, 2 K⁺ IN).",
          "Depolarized = less negative (−60…+30 mV)  |  Hyperpolarized = more negative (−90 mV)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "RMP = −70 mV   •   93% Passive K⁺ Leak  +  7% Na⁺/K⁺ Pump (Labeled Ions)", "#162d5e");
          const drawIon = (x, y, r, fill, stroke, txt) => {
            PD.circle(c, x, y, r, fill, stroke, 1.5);
            c.save(); c.textAlign = "center"; c.textBaseline = "middle";
            c.fillStyle = "#ffffff"; c.font = "900 10px Inter, sans-serif";
            c.fillText(txt, x, y + 0.5); c.restore();
          };
          // Membrane across middle
          PD.membrane(c, 80, 304, 355);
          PD.membrane(c, 396, 742, 355);
          PD.membrane(c, 878, 1200, 355);

          // Crowded Na+ OUTSIDE (ECF)
          PD.badge(c, 180, 188, "OUTSIDE (ECF) · HIGH [Na⁺]", "#fda4af", "rgba(244,63,94,0.18)");
          [[98,236],[140,224],[182,240],[226,226],[510,234],[560,222],[610,238],[980,232],[1030,222],[1080,238],[1130,228]].forEach(([x,y], i) => {
            drawIon(x, y + Math.sin(t * 2 + i) * 3, 13, "#e11d48", "#fecdd3", "Na⁺");
          });

          // Crowded K+ INSIDE (ICF) + Trapped A- proteins
          PD.badge(c, 180, 540, "INSIDE (ICF) · HIGH [K⁺] + Trapped A⁻", "#6ee7b7", "rgba(16,185,129,0.18)");
          [[105,478],[152,492],[200,474],[248,490],[510,484],[560,470],[610,488],[980,476],[1030,492],[1080,476]].forEach(([x,y], i) => {
            drawIon(x, y + Math.sin(t * 2.2 + i) * 3, 13, "#059669", "#a7f3d0", "K⁺");
          });
          [[430,492],[666,482],[1138,484]].forEach(([x,y]) => {
            PD.circle(c, x, y, 18, "rgba(244,63,94,0.28)", "#fb7185", 2);
            c.save(); c.textAlign = "center"; c.textBaseline = "middle";
            c.fillStyle = "#fecdd3"; c.font = "900 11px Inter, sans-serif"; c.fillText("A⁻", x, y); c.restore();
          });

          // K+ leak channel
          PD.roundRect(c, 316, 316, 68, 78, 12, "rgba(16,185,129,0.28)", "#34d399", 2.5);
          PD.arrow(c, 350, 456, 350, 260, "#34d399", 3.5);
          const ky = 444 - ((t * 62) % 175);
          drawIon(350, ky, 13, "#10b981", "#ffffff", "K⁺");
          PD.badge(c, 350, 212, "K⁺ Leaks Out (93% Passive)", "#6ee7b7", "rgba(16,185,129,0.18)");

          // Na+/K+ pump
          PD.roundRect(c, 754, 312, 112, 86, 18, "rgba(245,158,11,0.28)", "#f59e0b", 3);
          c.textAlign = "center";
          c.fillStyle = "#fef3c7"; c.font = "800 12px Inter, sans-serif"; c.fillText("Na⁺/K⁺", 810, 350); c.fillText("Pump", 810, 368);
          PD.arrow(c, 770, 444, 770, 262, "#fb7185", 3);
          const naY = 434 - ((t * 60) % 160);
          drawIon(770, naY, 12, "#f43f5e", "#ffffff", "Na⁺");
          PD.arrow(c, 850, 262, 850, 444, "#34d399", 3);
          const kInY = 274 + ((t * 60) % 160);
          drawIon(850, kInY, 12, "#10b981", "#ffffff", "K⁺");
          PD.badge(c, 810, 212, "7% Active: 3 Na⁺ OUT / 2 K⁺ IN", "#fcd34d", "rgba(245,158,11,0.18)");

          // Charge signs along membrane
          c.fillStyle = "#7dd3fc"; c.font = "900 20px Inter, sans-serif";
          c.fillText("+  +  +  +  +  +  +  +  +  +  +  +  +  +  +", 640, 294);
          c.fillStyle = "#fda4af";
          c.fillText("−  −  −  −  −  −  −  −  −  −  −  −  −  −  −", 640, 426);

          PD.badge(c, 640, 540, "Net Result: Inside Resting Nerve = −70 mV (Polarized)", "#38bdf8", "rgba(56,189,248,0.18)");
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "Depolarization (+30 mV)",
        title: "Depolarization Phase & Positive Feedback Loop",
        narration: [
          "An action potential is a rapid, transient reversal of membrane polarity triggered by a threshold stimulus.",
          "As the membrane depolarizes to threshold, voltage-gated sodium channels snap open, letting sodium ions rush into the cell down their concentration and electrical gradients.",
          "This positive influx causes further depolarization, opening even more sodium channels in a classic positive feedback loop.",
          "Polarity reverses inside the axon until the action potential hits its peak at plus thirty millivolts."
        ],
        notes: [
          "Action potential = transient polarity reversal after threshold stimulus.",
          "Depolarization: voltage-gated Na⁺ channels open → massive Na⁺ INFLUX.",
          "Positive feedback loop: Na⁺ influx → more depolarization → more Na⁺ channels open!",
          "Peak of action potential = +30 mV."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Threshold → Voltage-Gated Na⁺ Open → Positive Feedback → Peak +30 mV", "#3b1b54");
          const step = PD.stepOf(p, 4);
          // AP Graph on left
          PD.roundRect(c, 64, 185, 650, 392, 22, "rgba(15,23,42,0.86)", "rgba(56,189,248,0.3)", 1.5);
          const gx = 128, gy = 510, gw = 540, gh = 260;
          c.strokeStyle = "#475569"; c.lineWidth = 2;
          c.beginPath(); c.moveTo(gx, gy - gh - 15); c.lineTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
          // Reference lines
          const yForMv = mv => gy - ((mv + 100) / 145) * gh;
          [[-70,"−70 mV (RMP)","#94a3b8"],[-55,"−55 mV (Threshold)","#fbbf24"],[30,"+30 mV (Peak)","#fb7185"]].forEach(([mv, lbl, col]) => {
            const yy = yForMv(mv);
            c.save(); c.setLineDash([5,5]); c.strokeStyle = col; c.lineWidth = 1.4;
            c.beginPath(); c.moveTo(gx, yy); c.lineTo(gx + gw, yy); c.stroke(); c.restore();
            c.fillStyle = col; c.font = "700 11.5px Inter, sans-serif"; c.fillText(lbl, gx + 10, yy - 6);
          });
          // AP curve drawn dynamically up to depolarization peak
          c.strokeStyle = "#38bdf8"; c.lineWidth = 4.5;
          c.beginPath();
          const pts = [[0,-70],[80,-70],[150,-55],[210,30],[290,-70],[340,-86],[420,-70],[520,-70]];
          pts.forEach(([dx, mv], i) => {
            const x = gx + dx, y = yForMv(mv);
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          });
          c.stroke();
          const animMv = p < 0.25 ? -70 + (p / 0.25) * 15 : -55 + Math.min(1, (p - 0.25) / 0.5) * 85;
          const animX = p < 0.25 ? 80 + (p / 0.25) * 70 : 150 + Math.min(1, (p - 0.25) / 0.5) * 60;
          PD.pulseDot(c, gx + animX, yForMv(animMv), 9, "#fb7185", t);

          // Positive feedback diagram on right
          PD.roundRect(c, 742, 185, 474, 392, 22, "rgba(15,23,42,0.86)", "#fb7185", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#fda4af"; c.font = "800 18px Inter, sans-serif"; c.fillText("Positive Feedback Loop", 979, 228);
          PD.badge(c, 979, 290, "Stimulus hits Threshold (−55 mV)", "#fbbf24", "rgba(245,158,11,0.18)");
          PD.arrow(c, 979, 310, 979, 344, "#38bdf8", 3);
          PD.badge(c, 979, 366, "Voltage-gated Na⁺ Channels Open", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 979, 386, 979, 420, "#fb7185", 3);
          PD.badge(c, 979, 442, "Rapid Na⁺ Influx (+ charges IN)", "#fb7185", "rgba(244,63,94,0.22)");
          PD.arrow(c, 979, 462, 979, 496, "#34d399", 3);
          PD.badge(c, 979, 520, "Further Depolarization → Peak +30 mV", "#6ee7b7", "rgba(16,185,129,0.2)");
          c.textAlign = "left";
        }
      },
      {
        id: 3,
        shortTitle: "Repolarization & Hyperpol.",
        title: "Repolarization & After-Hyperpolarization",
        narration: [
          "Roughly one millisecond after opening, voltage-gated sodium channels close to stop any more positive charge from entering the axon.",
          "At the exact same time, voltage-gated potassium channels open—making the membrane about three hundred times more permeable to potassium than at rest.",
          "Positive potassium ions rush out of the cell, driving the membrane potential rapidly back down toward minus seventy millivolts.",
          "Because potassium channels open and close slowly, potassium keeps exiting past rest to create after-hyperpolarization, making a second action potential harder to trigger."
        ],
        notes: [
          "~1 ms after opening: Na⁺ channels close; voltage-gated K⁺ channels OPEN.",
          "K⁺ permeability jumps ~300× → K⁺ EFFLUX repolarizes membrane back to −70 mV.",
          "K⁺ channels close SLOWLY → prolonged K⁺ exit → after-hyperpolarization (~−86 to −90 mV).",
          "Hyperpolarization pushes membrane farther from threshold → needs stronger stimulus."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Na⁺ Closes  •  K⁺ Channels Open (300×)  •  Slow Close = After-Hyperpolarization", "#0e3d4c");
          const step = PD.stepOf(p, 4);
          // Channel state cards
          PD.card(c, 64, 195, 360, 170, "1. ~1 ms: Na⁺ Closes", ["• Voltage-gated Na⁺ inactivates", "• Stops positive Na⁺ influx", "• Ends the +30 mV peak"], "#fb7185", step === 0);
          PD.card(c, 460, 195, 360, 170, "2. K⁺ Opens (300×)", ["• Voltage-gated K⁺ opens", "• Massive K⁺ efflux OUT", "• Restores (−) inside"], "#34d399", step === 1 || step === 2);
          PD.card(c, 856, 195, 360, 170, "3. Slow K⁺ Closure", ["• Extra K⁺ leaves cell", "• Undershoots below −70 mV", "• After-hyperpolarization"], "#a78bfa", step === 3);

          // Visual membrane ion efflux strip with labeled Na+ closed + K+ efflux
          PD.roundRect(c, 64, 396, 1152, 182, 22, "rgba(15,23,42,0.86)", "#34d399", 2);
          PD.membrane(c, 108, 310, 488);
          PD.membrane(c, 424, 572, 488);
          PD.membrane(c, 708, 1170, 488);
          // Closed Na+ channel
          PD.roundRect(c, 318, 448, 98, 80, 14, "rgba(244,63,94,0.24)", "#fb7185", 2.5);
          c.textAlign = "center";
          c.fillStyle = "#fecdd3"; c.font = "800 12px Inter, sans-serif"; c.fillText("Na⁺ Gate", 367, 482); c.fillText("CLOSED ✕", 367, 500);
          // Open K+ channel with labeled K+ ions flowing OUT
          PD.roundRect(c, 580, 446, 120, 84, 16, "rgba(16,185,129,0.28)", "#34d399", 3);
          c.fillStyle = "#a7f3d0"; c.font = "800 13px Inter, sans-serif"; c.fillText("K⁺ Channel", 640, 482); c.fillText("300× OPEN", 640, 500);
          for (let i = 0; i < 4; i++) {
            const ky = 548 - ((t * 68 + i * 32) % 136);
            const kx = 602 + i * 26;
            PD.circle(c, kx, ky, 11, "#10b981", "#ffffff", 1.4);
            c.fillStyle = "#ffffff"; c.font = "900 9px Inter, sans-serif"; c.fillText("K⁺", kx, ky + 3);
          }
          PD.badge(c, 200, 428, "OUTSIDE: + Restored", "#6ee7b7", "rgba(16,185,129,0.16)");
          PD.badge(c, 960, 428, "K⁺ Rushes Out (HIGH ICF → ECF)", "#6ee7b7", "rgba(16,185,129,0.16)");
          PD.badge(c, 960, 548, "Slow Close → Undershoot −86 mV", "#d8b4fe", "rgba(167,139,250,0.18)");
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Refractory & All-or-None",
        title: "Absolute vs Relative Refractory Periods & All-or-None Law",
        narration: [
          "During an action potential, neurons briefly lose their ability to fire a second impulse—known as the refractory period.",
          "In the absolute refractory period, the neuron is completely resistant to any stimulus, no matter how strong, so no change in membrane potential occurs.",
          "In the relative refractory period during late repolarization and hyperpolarization, a stronger-than-normal stimulus can still trigger another action potential.",
          "Remember the All-or-None Law: subthreshold stimuli produce zero action potential, while threshold and suprathreshold stimuli produce identical full-size impulses."
        ],
        notes: [
          "Absolute refractory period: NO stimulus (however strong) can fire an AP.",
          "Relative refractory period: STRONGER-than-normal stimulus CAN fire an AP.",
          "All-or-None Law: Subthreshold → 0  |  Threshold & Suprathreshold → SAME amplitude/duration.",
          "Nerves are also infatiguable under repeated stimulation."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Absolute (Zero Response) vs Relative (Stronger Stimulus)  •  All-or-None Law", "#24245e");
          const step = PD.stepOf(p, 4);
          PD.card(c, 64, 195, 560, 178, "Absolute Refractory Period", [
            "• Neuron is COMPLETELY resistant to any stimulus",
            "• Even huge suprathreshold shock → NO new AP",
            "• Ensures unidirectional propagation along axon"
          ], "#fb7185", step <= 1);
          PD.card(c, 656, 195, 560, 178, "Relative Refractory Period", [
            "• Occurs during repolarization / hyperpolarization",
            "• A STRONGER-than-normal stimulus CAN trigger AP",
            "• K⁺ channels still open → harder to hit threshold"
          ], "#fbbf24", step === 2);

          // All or none bars
          PD.roundRect(c, 64, 400, 1152, 176, 22, "rgba(15,23,42,0.86)", step === 3 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("All-or-None Law (Constant Amplitude Regardless of Extra Strength)", 640, 434);
          const bars = [
            { x: 250, h: 12, lbl: "Subthreshold", val: "NO AP", col: "#64748b" },
            { x: 640, h: 78, lbl: "Threshold (Rheobase)", val: "100% AP", col: "#38bdf8" },
            { x: 1030, h: 78, lbl: "Suprathreshold (5×)", val: "SAME 100% AP", col: "#34d399" }
          ];
          bars.forEach(b => {
            PD.roundRect(c, b.x - 95, 534 - b.h, 190, b.h, 10, b.col + "55", b.col, 2.2);
            c.fillStyle = "#f8fafc"; c.font = "800 13px Inter, sans-serif"; c.fillText(b.val, b.x, 534 - b.h - 10);
            c.fillStyle = "#94a3b8"; c.font = "600 12.5px Inter, sans-serif"; c.fillText(b.lbl, b.x, 558);
          });
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Saltatory Conduction",
        title: "Saltatory (Myelinated) vs Point-to-Point Conduction",
        narration: [
          "Once generated at the axon hillock, the action potential travels down the nerve at a constant amplitude without fading.",
          "In unmyelinated fibers, point-to-point conduction depolarizes every tiny patch of membrane step by step—which is slow and energy-expensive.",
          "In myelinated fibers, saltatory conduction jumps rapidly from one Node of Ranvier to the next across insulating myelin sheaths.",
          "Saltatory conduction is up to fifty times faster and conserves ATP energy, because ion pumps only need to restore gradients at the exposed nodes."
        ],
        notes: [
          "Myelinated fiber = Saltatory conduction (jumps node to node).",
          "Unmyelinated fiber = Point-to-point conduction (slow, every patch depolarizes).",
          "Saltatory advantages: (1) ~50× FASTER, (2) ECONOMICAL (saves ATP for Na⁺/K⁺ pump).",
          "Thick myelinated fibers conduct fastest; cooling, pressure, hypoxia & LAs slow conduction."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Saltatory (Myelinated, 50× Faster & ATP-Saving) vs Point-to-Point", "#133c52");
          const step = PD.stepOf(p, 4);
          // Top: Unmyelinated (slow)
          PD.roundRect(c, 64, 195, 1152, 168, 22, "rgba(15,23,42,0.85)", step === 1 ? "#fb7185" : "rgba(148,163,184,0.22)", 2);
          c.fillStyle = "#fda4af"; c.font = "800 17px Inter, sans-serif"; c.fillText("Unmyelinated Axon — Point-to-Point (SLOW, High ATP)", 94, 232);
          PD.roundRect(c, 100, 278, 1080, 42, 20, "#1e293b", "#64748b", 2.5);
          const slowX = 110 + ((t * 95) % 1040);
          PD.pulseDot(c, slowX, 299, 13, "#fb7185", t);
          c.fillStyle = "#94a3b8"; c.font = "600 12.5px Inter, sans-serif"; c.fillText("Every single membrane patch depolarizes sequentially → slow & expensive.", 94, 344);

          // Bottom: Myelinated (50x faster saltatory hops!)
          PD.roundRect(c, 64, 392, 1152, 184, 22, "rgba(15,23,42,0.85)", step >= 2 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("Myelinated Axon — Saltatory Conduction (50× FASTER, Saves ATP!)", 94, 428);
          PD.roundRect(c, 100, 486, 1080, 34, 17, "#1e293b", "#475569", 2);
          // Myelin sheaths
          [150, 390, 630, 870].forEach(mx => {
            PD.roundRect(c, mx, 470, 195, 66, 22, "rgba(56,189,248,0.25)", "#38bdf8", 2.5);
            // Hop arc over myelin
            c.strokeStyle = "rgba(52,211,153,0.45)"; c.lineWidth = 2.5; c.setLineDash([5,5]);
            c.beginPath(); c.arc(mx + 97, 470, 105, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.setLineDash([]);
          });
          // Fast jumping AP dot across Nodes of Ranvier
          const hopNodes = [130, 370, 610, 850, 1090];
          const hopProg = (t * 2.1) % 4;
          const idx = Math.floor(hopProg);
          const f = hopProg - idx;
          const hx = hopNodes[idx] + f * 240;
          const hy = 486 - Math.sin(f * Math.PI) * 58;
          PD.pulseDot(c, hx, hy, 11, "#34d399", t);
          c.fillStyle = "#6ee7b7"; c.font = "600 12.5px Inter, sans-serif"; c.fillText("Nodes of Ranvier (depolarization ONLY at exposed gaps → saves Na⁺/K⁺ pump ATP!)", 94, 558);
        }
      },
      {
        id: 6,
        shortTitle: "Local Anesthetics & Graded",
        title: "Local Anesthetics (Nav Block) & Graded vs Action Potential",
        narration: [
          "How do local anesthetics like lidocaine, mepivacaine, and prilocaine stop pain during dental or surgical procedures?",
          "They reversibly bind and block voltage-gated sodium channels in the nerve membrane, halting depolarization so pain impulses can never reach the brain.",
          "Finally, contrast graded local potentials with action potentials. Graded potentials are short-distance signals at synapses, receptors, or the motor end plate whose size depends on stimulus strength and fades with distance.",
          "Action potentials start at the axon hillock, travel long distances without fading, and always follow the all-or-none law."
        ],
        notes: [
          "Local Anesthetics (lidocaine, mepivacaine, prilocaine): reversibly block voltage-gated Na⁺ channels (Nav).",
          "Graded potential: short-distance, decays with distance, stimulus-dependent, depolarize OR hyperpolarize.",
          "Action potential: long-distance, constant amplitude (all-or-none), axon hillock, depolarization only."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Lidocaine Blocks Nav Channels  •  Graded Local vs All-or-None Action Potential", "#1b3a4b");
          const step = PD.stepOf(p, 4);
          // Top: Local anesthetic Nav block
          PD.roundRect(c, 64, 188, 1152, 168, 22, "rgba(15,23,42,0.86)", step <= 1 ? "#fbbf24" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#fcd34d"; c.font = "800 17px Inter, sans-serif"; c.fillText("Mechanism of Local Anesthetics (Lidocaine · Mepivacaine · Prilocaine)", 94, 224);
          PD.membrane(c, 110, 620, 290, 320, 410);
          PD.roundRect(c, 326, 254, 78, 72, 14, "rgba(244,63,94,0.3)", "#fb7185", 2.8);
          c.textAlign = "center";
          c.fillStyle = "#fff"; c.font = "900 12px Inter, sans-serif"; c.fillText("Nav", 365, 294);
          PD.badge(c, 365, 340, "BLOCKED BY LA!", "#fbbf24", "rgba(245,158,11,0.22)");
          c.textAlign = "left";
          c.fillStyle = "#e2e8f0"; c.font = "600 14px Inter, sans-serif";
          c.fillText("• Reversibly binds voltage-gated Na⁺ channels (Nav)", 675, 270);
          c.fillText("• Blocks Na⁺ influx → NO depolarization", 675, 298);
          c.fillText("• Halts pain signal transmission to the brain ✓", 675, 326);

          // Bottom: Comparison cards
          PD.card(c, 64, 386, 560, 190, "Graded (Local) Potential", [
            "• Short-distance; fades as it travels",
            "• Amplitude depends on stimulus strength",
            "• Sites: Receptors, Synapses, NMJ (EPP)",
            "• Can depolarize OR hyperpolarize (non-voltage-gated)"
          ], "#a78bfa", step === 2);
          PD.card(c, 656, 386, 560, 190, "Action Potential (AP)", [
            "• Long-distance; constant amplitude (NO fade)",
            "• All-or-none phenomenon (same peak +30 mV)",
            "• Site: Axon hillock → travels down axon",
            "• Depolarization reversal (voltage-gated Na⁺/K⁺)"
          ], "#38bdf8", step === 3);
        }
      }
    ]
  };
})();
