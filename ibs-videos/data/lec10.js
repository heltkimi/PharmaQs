// PharmaDojo IBS 1 — Lecture 10: Autonomic Nervous System
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec10",
    code: "Lecture 10",
    title: "Autonomic Nervous System (Sympathetic & Parasympathetic)",
    prof: "Dr. Ienass Mohamed Bahaa El-Dein",
    prevUrl: "lecture-9.html", prevLabel: "Lecture 9",
    nextUrl: "lecture-11.html", nextLabel: "Lecture 11",
    chapters: [
      {
        id: 1,
        shortTitle: "Somatic vs Autonomic",
        title: "Somatic (1 Neuron) vs Autonomic (2 Neurons + Ganglion)",
        narration: [
          "Welcome to Lecture 10 on the Autonomic Nervous System. Unlike the voluntary somatic system, the ANS regulates involuntary smooth muscle, cardiac muscle, and exocrine glands.",
          "The somatic system uses a single efferent neuron from anterior horn cells directly to skeletal muscle, always excitatory, releasing only acetylcholine with no ganglion.",
          "The autonomic system uses a two-neuron chain originating from lateral horn cells: a preganglionic fiber relays inside an autonomic ganglion to a postganglionic fiber.",
          "It can be either excitatory or inhibitory, and uses acetylcholine or norepinephrine across two divisions: sympathetic and parasympathetic."
        ],
        notes: [
          "Somatic: 1 efferent neuron, NO ganglion, AHCs, skeletal muscle, ACh only, always excitatory.",
          "Autonomic: 2 efferent neurons (pre + post), GANGLIA present, LHCs, smooth/cardiac/glands.",
          "ANS can be excitatory OR inhibitory; NT = ACh or Norepinephrine (NE)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Somatic (1 Neuron · No Ganglion · ACh) vs ANS (2 Neurons · Ganglion · ACh/NE)", "#1b335c");
          const step = PD.stepOf(p, 4);
          // Somatic track (top)
          PD.roundRect(c, 64, 198, 1152, 162, 22, "rgba(15,23,42,0.86)", step === 1 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#7dd3fc"; c.font = "800 18px Inter, sans-serif"; c.fillText("SOMATIC (Voluntary — 1 Efferent Neuron, NO Ganglion)", 94, 234);
          PD.badge(c, 190, 294, "Spinal Cord (AHC)", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 290, 294, 830, 294, "#38bdf8", 4);
          c.textAlign = "center";
          c.fillStyle = "#bae6fd"; c.font = "700 13px Inter, sans-serif"; c.fillText("Single Neuron · Acetylcholine ONLY (Always Excitatory)", 560, 276);
          PD.badge(c, 985, 294, "Skeletal Muscle Only", "#34d399", "rgba(16,185,129,0.2)");
          c.textAlign = "left";

          // Autonomic track (bottom)
          PD.roundRect(c, 64, 396, 1152, 178, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#a78bfa" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#d8b4fe"; c.font = "800 18px Inter, sans-serif"; c.fillText("AUTONOMIC (Involuntary — 2 Efferent Neurons + Ganglion)", 94, 434);
          PD.badge(c, 190, 498, "Spinal Cord (LHC)", "#a78bfa", "rgba(167,139,250,0.18)");
          PD.arrow(c, 290, 498, 520, 498, "#a78bfa", 4);
          c.textAlign = "center";
          c.fillStyle = "#e9d5ff"; c.font = "700 12.5px Inter, sans-serif"; c.fillText("Pre-ganglionic (ACh)", 405, 480);
          PD.circle(c, 560, 498, 34, "rgba(245,158,11,0.3)", "#fbbf24", 3);
          c.fillStyle = "#fef3c7"; c.font = "800 11px Inter, sans-serif"; c.fillText("GANGLION", 560, 502);
          PD.arrow(c, 598, 498, 830, 498, "#fbbf24", 4);
          c.fillStyle = "#fde68a"; c.font = "700 12.5px Inter, sans-serif"; c.fillText("Post-ganglionic (ACh or NE)", 714, 480);
          PD.badge(c, 1005, 498, "Cardiac · Smooth · Glands", "#fb7185", "rgba(244,63,94,0.2)");
          c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("Role: Regulation (Excitatory OR Inhibitory)  •  Center: Cortex, Hypothalamus, Brainstem, Cord", 640, 554);
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "Ganglia & Dual Innervation",
        title: "4 Types of Autonomic Ganglia & Exceptions to Dual Innervation",
        narration: [
          "An autonomic ganglion is a collection of nerve cell bodies outside the central nervous system serving as a relay center, distributing center, and drug target.",
          "Four types exist: lateral sympathetic chain ganglia, collateral ganglia, terminal parasympathetic ganglia near organs, and the adrenal medulla—a modified sympathetic ganglion.",
          "Most organs receive dual innervation from both divisions, usually acting antagonistically, except in salivary glands and genital organs where they cooperate.",
          "Memorize the five classic organs supplied by sympathetic fibers ONLY: skin, sweat glands, spleen, skeletal muscle blood vessels, and the adrenal gland."
        ],
        notes: [
          "4 Ganglia: Lateral, Collateral, Terminal, and Adrenal medulla (modified sympathetic ganglion).",
          "Dual innervation = usually antagonistic (EXCEPT salivary glands & genital organs).",
          "Sympathetic ONLY (5 S's!): Skin, Sweat glands, Spleen, Skeletal muscle vessels, Suprarenal (adrenal)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "4 Autonomic Ganglia  •  The '5 S' Organs With Sympathetic Supply ONLY", "#2b1d52");
          const step = PD.stepOf(p, 4);
          const ganglia = [
            { x: 64,  title: "1. Lateral", desc: "Sympathetic chain\nalong spine", col: "#fb7185" },
            { x: 356, title: "2. Collateral", desc: "Sympathetic relay\nin abdomen", col: "#fbbf24" },
            { x: 648, title: "3. Terminal", desc: "Parasympathetic\nnear / in organ", col: "#38bdf8" },
            { x: 940, title: "4. Adrenal Medulla", desc: "Modified sympathetic\nreleases Epinephrine", col: "#a78bfa" }
          ];
          ganglia.forEach(g => PD.card(c, g.x, 194, 276, 134, g.title, g.desc.split("\n"), g.col, step <= 1));

          // 5 S's callout
          PD.roundRect(c, 64, 362, 1152, 212, 22, "rgba(15,23,42,0.86)", step === 3 ? "#fbbf24" : "rgba(148,163,184,0.22)", 2.5);
          c.textAlign = "center";
          c.fillStyle = "#fcd34d"; c.font = "800 18px Inter, sans-serif"; c.fillText("Sympathetic ONLY — The '5 S' Exam Shortcut (NO Parasympathetic!)", 640, 402);
          ["1. Skin","2. Sweat Glands","3. Spleen","4. Skeletal Ms Vessels","5. Suprarenal (Adrenal)"].forEach((s, i) => {
            PD.roundRect(c, 86 + i * 224, 434, 208, 66, 14, "rgba(245,158,11,0.16)", "#fbbf24", 2);
            c.fillStyle = "#fef3c7"; c.font = "800 14px Inter, sans-serif"; c.fillText(s, 190 + i * 224, 472);
          });
          c.fillStyle = "#94a3b8"; c.font = "600 13px Inter, sans-serif";
          c.fillText("Dual Innervation is usually antagonistic (EXCEPT salivary glands & genital organs, where both cooperate!).", 640, 542);
          c.textAlign = "left";
        }
      },
      {
        id: 3,
        shortTitle: "Symp vs Parasymp Wiring",
        title: "Thoracolumbar vs Craniosacral & Fiber Lengths",
        narration: [
          "The sympathetic division is our catabolic fight-or-flight system with generalized body-wide effects, arising from the thoracolumbar spinal cord, T1 to L2.",
          "Sympathetic pathways have a SHORT preganglionic fiber releasing acetylcholine, relay in lateral or collateral ganglia, and send a LONG postganglionic fiber releasing norepinephrine.",
          "The parasympathetic division is our anabolic rest-and-digest system with localized effects, arising craniosacrally from cranial nerves three, seven, nine, and ten, plus sacral segments S2 to S4.",
          "Parasympathetic pathways have a LONG preganglionic fiber, relay in terminal ganglia close to the organ, and send a SHORT postganglionic fiber releasing acetylcholine."
        ],
        notes: [
          "Sympathetic = Fight-or-flight (catabolic), Thoracolumbar (T1–L2), SHORT pre → LONG post (NE).",
          "Parasympathetic = Rest-and-digest (anabolic), Craniosacral (CN III, VII, IX, X + S2–S4), LONG pre → SHORT post (ACh).",
          "Preganglionic NT is ALWAYS Acetylcholine in BOTH divisions!"
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Sympathetic (T1–L2 · Short → Long) vs Parasympathetic (CN III,VII,IX,X, S2–S4 · Long → Short)", "#163554");
          const step = PD.stepOf(p, 4);
          // Sympathetic wiring
          PD.roundRect(c, 64, 194, 1152, 178, 22, "rgba(15,23,42,0.86)", step <= 1 ? "#fb7185" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#fda4af"; c.font = "800 18px Inter, sans-serif"; c.fillText("SYMPATHETIC  •  Thoracolumbar (T1–L2)  •  Fight or Flight (Catabolic)", 94, 232);
          PD.badge(c, 165, 298, "T1–L2 Cord", "#fb7185", "rgba(244,63,94,0.2)");
          PD.arrow(c, 230, 298, 360, 298, "#38bdf8", 4);
          PD.circle(c, 392, 298, 26, "rgba(245,158,11,0.3)", "#fbbf24", 2.5);
          PD.arrow(c, 422, 298, 930, 298, "#fb7185", 4);
          PD.badge(c, 1050, 298, "Effector Organ", "#fb7185", "rgba(244,63,94,0.18)");
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "700 13px Inter, sans-serif"; c.fillText("SHORT Pre (ACh)", 295, 278);
          c.fillStyle = "#fde68a"; c.fillText("Lateral / Collateral", 392, 344);
          c.fillStyle = "#fda4af"; c.fillText("LONG Post-ganglionic (Norepinephrine / NE)", 676, 278);
          c.textAlign = "left";

          // Parasympathetic wiring
          PD.roundRect(c, 64, 398, 1152, 178, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#34d399" : "rgba(148,163,184,0.22)", 2.5);
          c.fillStyle = "#6ee7b7"; c.font = "800 18px Inter, sans-serif"; c.fillText("PARASYMPATHETIC  •  Craniosacral (CN III, VII, IX, X & S2–S4)  •  Rest & Digest (Anabolic)", 94, 436);
          PD.badge(c, 165, 502, "CN / S2–S4", "#34d399", "rgba(16,185,129,0.2)");
          PD.arrow(c, 230, 502, 748, 502, "#38bdf8", 4);
          PD.circle(c, 780, 502, 26, "rgba(16,185,129,0.3)", "#34d399", 2.5);
          PD.arrow(c, 810, 502, 930, 502, "#34d399", 4);
          PD.badge(c, 1050, 502, "Effector Organ", "#34d399", "rgba(16,185,129,0.18)");
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "700 13px Inter, sans-serif"; c.fillText("LONG Pre-ganglionic (ACh)", 490, 482);
          c.fillStyle = "#a7f3d0"; c.fillText("Terminal", 780, 548);
          c.fillStyle = "#6ee7b7"; c.fillText("SHORT Post (ACh)", 870, 482);
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Organ Effects & Tone",
        title: "Sympathetic vs Parasympathetic Organ Effects & Vagal Tone",
        narration: [
          "Both divisions maintain continuous baseline firing called tonic activity. Sympathetic tone keeps arterioles partially constricted to sustain blood pressure.",
          "Parasympathetic vagal tone slows the sinoatrial node of the heart from its intrinsic rhythm of one hundred twenty beats per minute down to a resting seventy to ninety, conserving cardiac energy.",
          "During fight-or-flight, sympathetic stimulation dilates pupils and bronchi, speeds up the heart, raises glycogenolysis, and relaxes gut walls while tightening sphincters.",
          "During rest-and-digest, parasympathetic activity constricts pupils and bronchi, slows the heart, boosts GI motility and secretion, and empties the bladder."
        ],
        notes: [
          "Vagal tone on SA node: slows HR from 120 bpm → 70–90 bpm at rest.",
          "Sympathetic: Mydriasis, ↑HR & force, Bronchodilation, ↓GI motility, Sphincters contract, Glycogenolysis.",
          "Parasympathetic: Miosis, ↓HR, Bronchoconstriction, ↑GI motility/secretion, Sphincters relax."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Continuous Tone (SA Node: 120 → 70–90 bpm)  •  Key Organ Contrasts", "#1b3a4f");
          const step = PD.stepOf(p, 4);
          const rows = [
            ["Eye (Pupil)", "Dilatation (Mydriasis)", "Constriction (Miosis)"],
            ["Heart (HR / Force)", "↑↑↑↑  Speed & Force", "↓↓↓↓  Slowed (Vagal tone)"],
            ["Lungs (Airways)", "Bronchodilation (↓ secr.)", "Bronchoconstriction (↑ secr.)"],
            ["GI Tract", "↓ Motility · Sphincters CLOSE", "↑ Motility · Sphincters OPEN"],
            ["Urinary Bladder", "Wall relaxes · IUS closes", "Wall contracts · IUS opens"],
            ["Liver / Sweat", "Glycogenolysis · Lipolysis · Sweat", "No direct innervation"]
          ];
          // Table headers
          PD.roundRect(c, 64, 184, 290, 44, 12, "rgba(30,41,59,0.9)", "#475569", 1.5);
          PD.roundRect(c, 370, 184, 415, 44, 12, "rgba(244,63,94,0.22)", "#fb7185", 2);
          PD.roundRect(c, 801, 184, 415, 44, 12, "rgba(16,185,129,0.22)", "#34d399", 2);
          c.textAlign = "center";
          c.fillStyle = "#f8fafc"; c.font = "800 14px Inter, sans-serif";
          c.fillText("ORGAN", 209, 211);
          c.fillStyle = "#fda4af"; c.fillText("SYMPATHETIC (Fight/Flight)", 577, 211);
          c.fillStyle = "#6ee7b7"; c.fillText("PARASYMPATHETIC (Rest/Digest)", 1008, 211);

          rows.forEach(([org, sym, para], i) => {
            const y = 240 + i * 54;
            PD.roundRect(c, 64, y, 290, 46, 10, "rgba(15,23,42,0.82)", "rgba(148,163,184,0.18)", 1.2);
            PD.roundRect(c, 370, y, 415, 46, 10, "rgba(15,23,42,0.75)", step === 2 ? "rgba(244,63,94,0.35)" : "rgba(148,163,184,0.15)", 1.2);
            PD.roundRect(c, 801, y, 415, 46, 10, "rgba(15,23,42,0.75)", step === 3 ? "rgba(16,185,129,0.35)" : "rgba(148,163,184,0.15)", 1.2);
            c.fillStyle = "#e2e8f0"; c.font = "800 13.5px Inter, sans-serif"; c.fillText(org, 209, y + 28);
            c.fillStyle = "#fecdd3"; c.font = "600 13px Inter, sans-serif"; c.fillText(sym, 577, y + 28);
            c.fillStyle = "#a7f3d0"; c.fillText(para, 1008, y + 28);
          });
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Cholinergic Receptors",
        title: "Cholinergic System: Nicotinic (Nn/Nm) vs Muscarinic (M1–M5)",
        narration: [
          "Cholinergic neurons secrete acetylcholine at all preganglionic fibers, all parasympathetic postganglionic fibers, sympathetic fibers to sweat glands and skeletal muscle vessels, and the neuromuscular junction.",
          "Nicotinic receptors sit at autonomic ganglia as neuronal Nn and at the neuromuscular junction as muscular Nm—always excitatory.",
          "Muscarinic receptors, M1 through M5, sit on parasympathetic effector organs, sweat glands, and skeletal muscle vessels—producing excitatory or inhibitory effects.",
          "High-yield pharmacology: curare blocks neuromuscular nicotinic receptors, while atropine blocks muscarinic receptors for eye fundus exams and relieving intestinal colic."
        ],
        notes: [
          "Nicotinic: Nn (autonomic ganglia) & Nm (NMJ) — ALWAYS excitatory.",
          "Nicotinic blockers: large-dose nicotine (ganglia) & Curare (NMJ).",
          "Muscarinic (M1–M5): parasympathetic effectors + sweat glands + sk. muscle vessels.",
          "Atropine (muscarinic blocker): fundus exam (mydriasis) & anti-spasmodic (colic)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "ACh Receptors:  Nicotinic (Nn / Nm)  vs  Muscarinic (M1–M5) & Key Drugs", "#153d44");
          const step = PD.stepOf(p, 4);
          PD.card(c, 64, 198, 560, 260, "NICOTINIC Receptors (Nn & Nm)", [
            "• Sites: Autonomic ganglia (Nn) & NMJ (Nm)",
            "• Effect: ALWAYS Excitatory",
            "• Agonists: ACh, small-dose nicotine, anti-ChE",
            "• Antagonists / Blockers:",
            "    - Large-dose nicotine (ganglionic blocker)",
            "    - Curare (neuromuscular blocker)"
          ], "#38bdf8", step === 1);
          PD.card(c, 656, 198, 560, 260, "MUSCARINIC Receptors (M1 – M5)", [
            "• Sites: Parasympathetic effector organs,",
            "  sweat glands & skeletal muscle blood vessels",
            "• Effect: Excitatory OR Inhibitory",
            "• Agonists: ACh, Muscarine, anti-ChE",
            "• Antagonist (Parasympatholytic): ATROPINE"
          ], "#34d399", step >= 2);
          PD.card(c, 64, 486, 1152, 86, "Atropine Clinical Uses (High-Yield Exam Question!)", [
            "1. Eye fundus examination (dilates pupil = mydriasis)   •   2. Anti-spasmodic (relieves smooth muscle colic)"
          ], "#fbbf24", step === 3);
        }
      },
      {
        id: 6,
        shortTitle: "Adrenergic (α1, α2, β1, β2)",
        title: "Adrenergic Receptors & Clinical Drug Targets",
        narration: [
          "Most sympathetic postganglionic neurons secrete norepinephrine, while epinephrine is released solely from the adrenal medulla.",
          "Alpha-1 receptors on blood vessels, sphincters, and pupil dilators are excitatory, while presynaptic alpha-2 receptors act as inhibitory feedback brakes on neurotransmitter release.",
          "Beta-1 receptors excite the heart to raise rate and force, while beta-2 receptors relax bronchi, blood vessels, and visceral walls.",
          "In pharmacy practice: beta-2 agonists relieve bronchial asthma by bronchodilation, while alpha-1 and beta-1 blockers treat hypertension and cardiac arrhythmias."
        ],
        notes: [
          "NE = sympathetic postganglionic  |  Epinephrine = adrenal medulla ONLY.",
          "α1 (Excitatory): vessels, sphincters, dilator pupillae  |  α2 (Inhibitory): presynaptic autoregulation.",
          "β1 (Excitatory): Heart  |  β2 (Inhibitory/Relax): Bronchi, vessels, visceral wall.",
          "Drugs: β2 agonist = asthma  |  α1 / β1 blocker (e.g. propranolol) = HTN & arrhythmia."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "α1 / α2 / β1 / β2 Receptors  •  Blockers: Phentolamine (α) & Propranolol (β)", "#451e34");
          const step = PD.stepOf(p, 4);
          const recs = [
            { x: 64,  name: "α1", eff: "EXCITATORY", site: "Blood vessels,\nsphincters, pupil", drug: "α1 blocker →\nHypertension", col: "#fb7185" },
            { x: 356, name: "α2", eff: "INHIBITORY", site: "Preganglionic\nautoregulation", drug: "Limits extra\nNT release", col: "#a78bfa" },
            { x: 648, name: "β1", eff: "EXCITATORY", site: "Heart\n(↑HR & force)", drug: "β1 blocker →\nHTN & arrhythmia", col: "#fbbf24" },
            { x: 940, name: "β2", eff: "INHIBITORY", site: "Bronchi, vessels,\nvisceral walls", drug: "β2 agonist →\nBronchial ASTHMA", col: "#34d399" }
          ];
          recs.forEach(r => {
            PD.roundRect(c, r.x, 198, 276, 268, 22, "rgba(15,23,42,0.86)", r.col, 2.5);
            c.textAlign = "center";
            c.fillStyle = r.col; c.font = "900 44px Inter, sans-serif"; c.fillText(r.name, r.x + 138, 258);
            PD.badge(c, r.x + 138, 294, r.eff, r.col, r.col + "24");
            c.fillStyle = "#f1f5f9"; c.font = "600 13.5px Inter, sans-serif";
            r.site.split("\n").forEach((ln, li) => c.fillText(ln, r.x + 138, 338 + li * 20));
            PD.roundRect(c, r.x + 22, 392, 232, 58, 12, "rgba(30,41,59,0.8)", "rgba(255,255,255,0.1)", 1.2);
            c.fillStyle = "#cbd5e1"; c.font = "700 12.5px Inter, sans-serif";
            r.drug.split("\n").forEach((ln, li) => c.fillText(ln, r.x + 138, 416 + li * 18));
          });
          PD.card(c, 64, 492, 1152, 82, "Classic Antagonists (Exam Recall)", [
            "Stimulants: Norepinephrine & Epinephrine   |   α-blocker: Phentolamine   |   β-blocker: Propranolol   |   Adrenaline ONLY from Adrenal Medulla"
          ], "#38bdf8", step === 3);
          c.textAlign = "left";
        }
      }
    ]
  };
})();
