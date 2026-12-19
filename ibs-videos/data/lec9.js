// PharmaDojo IBS 1 — Lecture 9: Central & Peripheral Nervous System
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec9",
    code: "Lecture 9",
    title: "Central & Peripheral Nervous System",
    prof: "Dr. Ienass Mohamed Bahaa El-Dein",
    prevUrl: "lecture-8.html", prevLabel: "Lecture 8",
    nextUrl: "lecture-10.html", nextLabel: "Lecture 10",
    chapters: [
      {
        id: 1,
        shortTitle: "CNS vs PNS & Cortex",
        title: "Anatomical Organization: CNS, PNS & Cerebrum",
        narration: [
          "Welcome to Lecture 9 on the Nervous System. Anatomically, it splits into the central nervous system—the brain and spinal cord—and the peripheral nervous system.",
          "The peripheral nervous system carries signals to and from the CNS through twelve pairs of cranial nerves from the brain and thirty-one pairs of spinal nerves from the spinal cord.",
          "The cerebrum features folded gyri and grooves called sulci, an outer grey matter cortex full of neuron cell bodies, and an inner white matter core of myelinated axons.",
          "Right and left hemispheres connect across the corpus callosum and contain four lobes—frontal, parietal, occipital, and temporal—handling motor, sensory, and associative functions."
        ],
        notes: [
          "CNS = Brain + Spinal Cord (protected by skull & vertebral column).",
          "PNS = 12 pairs cranial nerves + 31 pairs spinal nerves.",
          "Cortex (outer grey matter) = cell bodies; inner white matter = myelinated axons.",
          "4 lobes: Frontal, Parietal, Occipital, Temporal · connected by Corpus Callosum."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "CNS (Brain & Spinal Cord)  •  PNS (12 Cranial + 31 Spinal Nerves)  •  4 Lobes", "#1b2e5e");
          const step = PD.stepOf(p, 4);
          // Brain schematic on left
          PD.roundRect(c, 64, 192, 560, 380, 22, "rgba(15,23,42,0.85)", step >= 2 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("Cerebral Hemisphere — 4 Lobes", 344, 228);
          // 4 lobe ovals arranged as brain silhouette
          PD.ellipse(c, 265, 338, 92, 74, "rgba(56,189,248,0.28)", "#38bdf8", 2.5);
          PD.ellipse(c, 405, 318, 76, 62, "rgba(167,139,250,0.28)", "#a78bfa", 2.5);
          PD.ellipse(c, 476, 382, 56, 52, "rgba(52,211,153,0.28)", "#34d399", 2.5);
          PD.ellipse(c, 345, 422, 88, 46, "rgba(245,158,11,0.28)", "#fbbf24", 2.5);
          c.fillStyle = "#fff"; c.font = "800 13px Inter, sans-serif";
          c.fillText("Frontal", 252, 338); c.fillText("Parietal", 408, 318);
          c.fillText("Occipital", 476, 386); c.fillText("Temporal", 345, 428);
          c.fillStyle = "#94a3b8"; c.font = "600 12.5px Inter, sans-serif";
          c.fillText("Outer Grey Matter (cell bodies)  •  Inner White Matter (axons)", 344, 512);
          c.fillText("Joined by Corpus Callosum  •  Folds = gyri, Grooves = sulci", 344, 538);

          // Hierarchy cards on right
          PD.card(c, 656, 192, 560, 114, "Central Nervous System (CNS)", [
            "• Brain (highest level) + Brainstem (CN III–XII)",
            "• Spinal cord (reflexes & ascending/descending tracts)"
          ], "#38bdf8", step === 0);
          PD.card(c, 656, 324, 560, 114, "Peripheral Nervous System (PNS)", [
            "• 12 pairs of Cranial Nerves (exit skull)",
            "• 31 pairs of Spinal Nerves (exit vertebral column)"
          ], "#34d399", step === 1);
          PD.card(c, 656, 456, 560, 116, "3 Functional Levels", [
            "• Cerebrum: cognition, perception, voluntary movement",
            "• Brainstem: respiration, circulation, digestion"
          ], "#a78bfa", step === 3);
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "Meninges, CSF & BBB",
        title: "Three Meninges, 150 mL CSF Cushion & Blood–Brain Barrier",
        narration: [
          "The central nervous system is wrapped in three protective connective tissue layers called the meninges: outer tough dura mater, middle spider-web arachnoid layer, and delicate vascular pia mater clinging to the brain.",
          "Between the arachnoid and pia mater flows roughly one hundred fifty milliliters of cerebrospinal fluid.",
          "CSF floats the brain like a water cushion to absorb shocks, and doctors sample it by lumbar puncture to diagnose CNS infections such as meningitis.",
          "Meanwhile, the brain receives fifteen to twenty percent of cardiac output through the highly selective blood-brain barrier—a key hurdle pharmacologists must consider when designing CNS drugs."
        ],
        notes: [
          "Meninges (outer → inner): Dura mater → Arachnoid mater → Pia mater.",
          "CSF volume ≈ 150 mL (between pia & arachnoid) — acts as shock cushion.",
          "Lumbar puncture samples CSF to detect meningitis / CNS infection.",
          "Brain gets 15–20% cardiac output; Blood–Brain Barrier (BBB) filters drugs."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Dura → Arachnoid → (150 mL CSF) → Pia  •  Blood–Brain Barrier (BBB)", "#133952");
          const step = PD.stepOf(p, 4);
          // Concentric meninges layers diagram
          PD.roundRect(c, 64, 192, 620, 380, 22, "rgba(15,23,42,0.85)", "rgba(56,189,248,0.3)", 1.5);
          const layers = [
            { r: 158, col: "#94a3b8", bg: "rgba(148,163,184,0.18)", lbl: "1. Dura Mater (tough outer)" },
            { r: 124, col: "#a78bfa", bg: "rgba(167,139,250,0.18)", lbl: "2. Arachnoid (spider-web)" },
            { r: 92,  col: "#38bdf8", bg: "rgba(56,189,248,0.22)",  lbl: "CSF Space (150 mL cushion)" },
            { r: 62,  col: "#34d399", bg: "rgba(16,185,129,0.24)",  lbl: "3. Pia Mater → Brain" }
          ];
          const cx = 290, cy = 382;
          layers.forEach(l => PD.circle(c, cx, cy, l.r, l.bg, l.col, 2.5));
          // Flowing CSF particles
          for (let i = 0; i < 6; i++) {
            const a = i * 1.05 + t * 0.9;
            PD.circle(c, cx + Math.cos(a) * 77, cy + Math.sin(a) * 77, 4.5, "#7dd3fc");
          }
          c.textAlign = "center";
          c.fillStyle = "#fff"; c.font = "800 13px Inter, sans-serif"; c.fillText("BRAIN", cx, cy + 5);
          c.textAlign = "left";
          layers.forEach((l, i) => {
            PD.badge(c, 480, 290 + i * 56, l.lbl, l.col, "rgba(15,23,42,0.85)", "left");
          });

          PD.card(c, 716, 192, 500, 178, "Cerebrospinal Fluid (CSF)", [
            "• Total volume: ~150 mL",
            "• Flows between Pia & Arachnoid layers",
            "• Floats brain as shock-absorbing water cushion",
            "• Diagnostic: Lumbar puncture → meningitis"
          ], "#38bdf8", step === 1 || step === 2);
          PD.card(c, 716, 394, 500, 178, "Blood Supply & Blood–Brain Barrier", [
            "• Brain uses 15–20% of heart's blood output",
            "• Interruption → unconsciousness & injury",
            "• BBB = selective semipermeable capillary wall",
            "• Crucial for CNS drug design & penetration"
          ], "#fbbf24", step === 3);
        }
      },
      {
        id: 3,
        shortTitle: "Neuron & Synapse",
        title: "4 Parts of a Neuron & Synaptic Transmission",
        narration: [
          "Neurons share four structural parts: dendrites receive inputs and send current toward the cell body, the soma integrates signals, the axon hillock acts as the trigger zone, and the axon carries impulses away to the terminal button.",
          "A synapse is the junction where a presynaptic neuron communicates with a postsynaptic neuron across a tiny synaptic cleft.",
          "First, neurotransmitter molecules are released from the presynaptic axon terminal.",
          "They diffuse rapidly across the cleft and bind specific receptor proteins on the postsynaptic membrane, producing either excitation or inhibition."
        ],
        notes: [
          "4 Neuron parts: Cell body (soma), Dendrites (input), Axon + Hillock (trigger zone), Axon terminal.",
          "Synapse = junction between presynaptic neuron and postsynaptic neuron.",
          "Steps: NT released → diffuses across cleft → binds specific receptor protein.",
          "Effect depends on receptor: excitatory (EPSP) or inhibitory (IPSP)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Dendrites → Soma → Axon Hillock (Trigger) → Axon → Terminal → Synapse", "#24225e");
          const step = PD.stepOf(p, 4);
          // Stylized neuron across top
          PD.roundRect(c, 64, 190, 1152, 190, 22, "rgba(15,23,42,0.85)", "rgba(129,140,248,0.3)", 1.5);
          // Dendrites
          [[135,235],[125,285],[140,335],[175,218]].forEach(([dx,dy]) => {
            c.strokeStyle = "#a78bfa"; c.lineWidth = 4;
            c.beginPath(); c.moveTo(dx, dy); c.lineTo(240, 285); c.stroke();
          });
          // Soma
          PD.circle(c, 260, 285, 42, "rgba(99,102,241,0.32)", "#818cf8", 3);
          c.textAlign = "center";
          c.fillStyle = "#fff"; c.font = "800 13px Inter, sans-serif"; c.fillText("Soma", 260, 289);
          // Axon hillock + Axon
          c.fillStyle = "rgba(245,158,11,0.35)"; c.strokeStyle = "#fbbf24"; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(300, 266); c.lineTo(352, 276); c.lineTo(352, 294); c.lineTo(300, 304); c.closePath(); c.fill(); c.stroke();
          PD.roundRect(c, 352, 276, 460, 18, 9, "#334155", "#64748b", 1.8);
          // Traveling impulse along axon
          const impX = 352 + ((t * 190) % 460);
          PD.pulseDot(c, impX, 285, 9, "#38bdf8", t);
          // Presynaptic terminal
          PD.ellipse(c, 845, 285, 44, 34, "rgba(245,158,11,0.28)", "#f59e0b", 3);
          // Synaptic cleft + NT particles
          for (let i = 0; i < 6; i++) {
            const nx = 894 + ((t * 48 + i * 16) % 68);
            PD.circle(c, nx, 262 + (i % 3) * 22, 4.5, "#34d399");
          }
          // Postsynaptic membrane
          PD.roundRect(c, 968, 224, 210, 122, 20, "rgba(16,185,129,0.2)", "#34d399", 2.5);
          c.fillStyle = "#6ee7b7"; c.font = "800 13px Inter, sans-serif"; c.fillText("Postsynaptic", 1073, 280); c.fillText("Cell + Receptors", 1073, 300);

          // Labels
          PD.badge(c, 150, 354, "Dendrites (In)", "#a78bfa", "rgba(167,139,250,0.18)");
          PD.badge(c, 326, 240, "Hillock", "#fbbf24", "rgba(245,158,11,0.18)");
          PD.badge(c, 580, 336, "Axon (Away)", "#38bdf8", "rgba(56,189,248,0.16)");
          PD.badge(c, 926, 222, "Cleft", "#6ee7b7", "rgba(16,185,129,0.16)");

          // Bottom 4-step strip
          const st = [
            "1. AP hits Axon Terminal",
            "2. NT Released into Cleft",
            "3. Diffuses & Binds Receptor",
            "4. EPSP or IPSP Response"
          ];
          st.forEach((s, i) => {
            PD.roundRect(c, 64 + i * 292, 424, 276, 118, 18, "rgba(15,23,42,0.85)", i === step ? "#38bdf8" : "rgba(148,163,184,0.22)", i === step ? 3 : 1.5);
            c.fillStyle = i === step ? "#7dd3fc" : "#94a3b8"; c.font = "900 22px Inter, sans-serif"; c.fillText(`0${i + 1}`, 202 + i * 292, 468);
            c.fillStyle = "#f1f5f9"; c.font = "700 14px Inter, sans-serif"; c.fillText(s, 202 + i * 292, 506);
          });
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Excitatory vs Inhibitory NT",
        title: "Neurotransmitters: EPSP vs IPSP & Sensory vs Motor",
        narration: [
          "Neurotransmitters divide into two functional groups depending on whether they excite or inhibit the postsynaptic neuron.",
          "Excitatory neurotransmitters—such as norepinephrine, epinephrine, and acetylcholine—create an excitatory postsynaptic potential, or EPSP, moving the neuron closer to firing.",
          "Inhibitory neurotransmitters—including GABA, glycine, serotonin, and endorphins—create an inhibitory postsynaptic potential, or IPSP, calming neural firing.",
          "Across the whole nervous system, afferent sensory fibers carry information toward the CNS, while efferent motor fibers send commands out to muscles and glands."
        ],
        notes: [
          "Excitatory NT (EPSP): Norepinephrine, Epinephrine, Acetylcholine (ACh).",
          "Inhibitory NT (IPSP): GABA, Glycine, Serotonin, Endorphins.",
          "Afferent (Sensory) = carries info TO the CNS.",
          "Efferent (Motor) = carries commands FROM the CNS to muscles & glands."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "EPSP (Excitatory) vs IPSP (Inhibitory)  •  Afferent (In) vs Efferent (Out)", "#2b1d4e");
          const step = PD.stepOf(p, 4);
          PD.card(c, 64, 195, 560, 210, "Excitatory NT → EPSP (+)", [
            "Moves neuron closer to threshold:",
            "• Acetylcholine (ACh)",
            "• Norepinephrine (NE)",
            "• Epinephrine (Adrenaline)"
          ], "#34d399", step <= 1);
          PD.card(c, 656, 195, 560, 210, "Inhibitory NT → IPSP (−)", [
            "Moves neuron farther from threshold:",
            "• GABA (main brain inhibitor)",
            "• Glycine (spinal cord)",
            "• Serotonin  •  Endorphins"
          ], "#fb7185", step === 2);

          // Afferent vs Efferent strip
          PD.roundRect(c, 64, 434, 1152, 142, 22, "rgba(15,23,42,0.86)", step === 3 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.2);
          PD.badge(c, 220, 505, "Sensory Organ / Skin", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 332, 492, 535, 492, "#38bdf8", 3.5);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 13px Inter, sans-serif"; c.fillText("AFFERENT (TO CNS)", 434, 476);
          PD.badge(c, 640, 505, "CNS (Brain & Cord)", "#a78bfa", "rgba(167,139,250,0.24)");
          PD.arrow(c, 745, 518, 948, 518, "#fbbf24", 3.5);
          c.fillStyle = "#fcd34d"; c.font = "800 13px Inter, sans-serif"; c.fillText("EFFERENT (FROM CNS)", 846, 544);
          PD.badge(c, 1060, 505, "Muscles & Glands", "#fbbf24", "rgba(245,158,11,0.18)");
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Pain & Nociceptors",
        title: "Pain Sensation, 3 Nociceptors & Where They Are Absent",
        narration: [
          "Pain is an unpleasant warning sensation that often drives a protective reflex to pull away from injury, detected by free nerve endings called nociceptors.",
          "Three nociceptor classes exist: mechanosensitive for sharp pressure, chemosensitive for pH extremes and irritants, and thermosensitive for burning heat above forty-five degrees Celsius or noxious cold.",
          "Crucial exam fact: nociceptors are absent inside brain tissue, bone, liver parenchyma, lung alveoli, and the visceral layer of serous membranes.",
          "Headaches are usually referred pain from extra-cranial causes ninety to ninety-five percent of the time, such as tension, sinusitis, or toothache."
        ],
        notes: [
          "3 Nociceptors: Mechanosensitive, Chemosensitive (pH/irritants), Thermosensitive (>45°C / cold).",
          "ABSENT nociceptors in: Brain, Bone, Liver parenchyma, Lung alveoli, Visceral serosa!",
          "Headache: 90–95% extra-cranial (tension, sinusitis, eye, anemia); 5–10% intra-cranial (tumor, meningitis, migraine)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "3 Free-Nerve-Ending Nociceptors  •  5 Classic Pain-Insensitive Structures", "#4a1c28");
          const step = PD.stepOf(p, 4);
          const nocs = [
            { x: 64,  title: "Mechanosensitive", sub: "Strong pressure,\nsharp objects, cuts", col: "#fb7185" },
            { x: 462, title: "Chemosensitive", sub: "pH extremes, irritants,\ninternal pain chemicals", col: "#fbbf24" },
            { x: 860, title: "Thermosensitive", sub: "Burning heat (>45°C)\nor noxious cold", col: "#38bdf8" }
          ];
          nocs.forEach(n => PD.card(c, n.x, 194, 356, 138, n.title, n.sub.split("\n"), n.col, step <= 1));

          PD.roundRect(c, 64, 362, 1152, 116, 20, "rgba(15,23,42,0.86)", step === 2 ? "#34d399" : "rgba(148,163,184,0.22)", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#6ee7b7"; c.font = "800 16px Inter, sans-serif"; c.fillText("Nociceptors are ABSENT in These 5 Classic Exam Sites:", 640, 396);
          ["Brain Tissue","Bone","Liver Parenchyma","Lung Alveoli","Visceral Serosa"].forEach((s, i) => {
            PD.badge(c, 180 + i * 230, 440, `✕ ${s}`, "#a7f3d0", "rgba(16,185,129,0.16)");
          });
          c.textAlign = "left";
          PD.card(c, 64, 498, 1152, 78, "Headache Causes (Referred Pain):  90–95% Extra-cranial vs 5–10% Intra-cranial", [
            "Extra-cranial: Tension, muscle spasm, sinusitis, eye, toothache, anemia  |  Intra-cranial: Meningitis, brain tumor, CSF loss, migraine, HTN"
          ], "#a78bfa", step === 3);
        }
      },
      {
        id: 6,
        shortTitle: "UMN vs LMN Motor",
        title: "Upper vs Lower Motor Neurons & Lesions",
        narration: [
          "The motor system generates voluntary movement in three types: fine movements with distal muscles like painting, gross movements like walking, and skilled combinations of both.",
          "Voluntary commands travel down two neurons in series: upper motor neurons and lower motor neurons.",
          "Upper motor neurons originate in the cerebral cortex or brainstem and descend to activate lower motor neurons in the spinal cord.",
          "Lower motor neurons—located in anterior horn cells and cranial nerve motor nuclei—project directly out to skeletal muscle; a lesion in either causes paralysis."
        ],
        notes: [
          "3 voluntary movements: Fine (distal), Gross (axial/proximal), Skilled (mixed).",
          "UMN = Cerebral cortex / brainstem → descending tracts → activates LMN.",
          "LMN = Anterior horn cells (AHCs) & cranial motor nuclei → axons → skeletal muscle.",
          "Lesion in EITHER UMN or LMN causes Paralysis."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Cortex (UMN)  →  Descending Tract  →  Anterior Horn Cell (LMN)  →  Muscle", "#1b335c");
          const step = PD.stepOf(p, 4);
          // UMN Box -> LMN Box -> Muscle Box
          PD.card(c, 74, 210, 320, 176, "1. Upper Motor Neuron", [
            "• Starts in Cerebral Cortex",
            "  or Brainstem centers",
            "• Sends descending tracts",
            "• Activates LMN"
          ], "#38bdf8", step <= 2);
          PD.arrow(c, 398, 298, 466, 298, "#38bdf8", 4);
          PD.pulseDot(c, 405 + ((t * 48) % 55), 298, 6, "#fde047", t);

          PD.card(c, 474, 210, 332, 176, "2. Lower Motor Neuron", [
            "• Anterior Horn Cells (AHCs)",
            "  in spinal cord",
            "• Motor cranial nerve nuclei",
            "• Exits via PNS to muscle"
          ], "#a78bfa", step === 3);
          PD.arrow(c, 810, 298, 878, 298, "#a78bfa", 4);

          PD.card(c, 886, 210, 320, 176, "3. Skeletal Muscle", [
            "• Effector organ",
            "• Fine (distal: drawing)",
            "• Gross (proximal: walking)",
            "• Skilled (mixed movement)"
          ], "#34d399", step === 0 || step === 3);

          PD.card(c, 74, 424, 548, 146, "Lesion Impact (Exam Note)", [
            "• Damage to EITHER UMN or LMN causes PARALYSIS",
            "• Peripheral neuropathy affects motor, sensory, or autonomic nerves",
            "  (causes: diabetes, B-vit deficiency, trauma, alcohol, immune)"
          ], "#fb7185", step === 3);
          PD.card(c, 658, 424, 548, 146, "Voluntary Movement Categories", [
            "• Fine: distal limb muscles (e.g. drawing, painting)",
            "• Gross: axial & proximal muscles (e.g. standing, walking)",
            "• Skilled: combination of fine + gross movements"
          ], "#fbbf24", step === 0);
        }
      }
    ]
  };
})();
