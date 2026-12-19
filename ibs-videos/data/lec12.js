// PharmaDojo IBS 1 — Lecture 12: Medical Terminology
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec12",
    code: "Lecture 12",
    title: "Medical Terminology: Roots, Prefixes, Suffixes & Clinical Terms",
    prof: "Dr. Ienass Bahaa",
    prevUrl: "lecture-11.html", prevLabel: "Lecture 11",
    nextUrl: "lecture-1.html", nextLabel: "Back to Lecture 1",
    chapters: [
      {
        id: 1,
        shortTitle: "Term Builder Formula",
        title: "Anatomy of a Medical Term: Prefix + Root + Suffix",
        narration: [
          "Welcome to Lecture 12 on Medical Terminology—the universal Greek and Latin language used across medicine and pharmacy.",
          "Almost every medical word snaps together from three building blocks: a root carrying the core organ meaning, a prefix modifying it at the start, and a suffix telling you the condition or procedure at the end.",
          "Look at the classic lecture example: bradycarditis. Brady means slow, cardi means heart, and itis means inflammation.",
          "Read it backwards from the suffix first: inflammation of a slow-beating heart!"
        ],
        notes: [
          "3 Components: Prefix (front modifier) + Root (core organ/meaning) + Suffix (end condition/procedure).",
          "Tip: Always decode medical terms from the SUFFIX backwards!",
          "Example: BRADY (slow) + CARD (heart) + ITIS (inflammation)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "PREFIX (Modifier)   +   ROOT (Core Organ)   +   SUFFIX (Condition / Procedure)", "#1c335e");
          const step = PD.stepOf(p, 4);
          // 3 giant snap-together blocks
          const blocks = [
            { x: 96,  w: 320, tag: "PREFIX", word: "brady-", mean: "Slow", col: "#38bdf8", desc: "Added at beginning\nto modify meaning" },
            { x: 480, w: 320, tag: "ROOT", word: "card(i/o)-", mean: "Heart", col: "#a78bfa", desc: "Core foundation\nof the medical term" },
            { x: 864, w: 320, tag: "SUFFIX", word: "-itis", mean: "Inflammation", col: "#fb7185", desc: "Added at end for\ndisease or procedure" }
          ];
          blocks.forEach((b, i) => {
            const lift = step === i + 1 ? -12 : 0;
            PD.roundRect(c, b.x, 224 + lift, b.w, 226, 24, "rgba(15,23,42,0.88)", b.col, 3);
            c.textAlign = "center";
            PD.badge(c, b.x + b.w / 2, 260 + lift, b.tag, b.col, b.col + "22");
            c.fillStyle = "#f8fafc"; c.font = "900 38px Inter, sans-serif"; c.fillText(b.word, b.x + b.w / 2, 326 + lift);
            c.fillStyle = b.col; c.font = "800 18px Inter, sans-serif"; c.fillText(`= "${b.mean}"`, b.x + b.w / 2, 366 + lift);
            c.fillStyle = "#94a3b8"; c.font = "500 13px Inter, sans-serif";
            b.desc.split("\n").forEach((ln, li) => c.fillText(ln, b.x + b.w / 2, 404 + lift + li * 19));
          });
          c.textAlign = "center";
          c.fillStyle = "#64748b"; c.font = "900 34px Inter, sans-serif";
          c.fillText("+", 448, 344); c.fillText("+", 832, 344);
          PD.roundRect(c, 180, 492, 920, 74, 20, "rgba(56,189,248,0.14)", "#38bdf8", 2.2);
          c.fillStyle = "#ffffff"; c.font = "800 22px Inter, sans-serif";
          c.fillText("bradycarditis   →   Slow heartbeat with inflammation", 640, 536);
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "High-Yield Prefixes",
        title: "Five Must-Know Prefixes (Speed, Level & Difficulty)",
        narration: [
          "Prefixes sit at the front of a root to shift its meaning—usually describing speed, level, or abnormality.",
          "Brady means slow, as in bradycardia for slow heartbeat, while tachy means fast, as in tachypnea for rapid breathing.",
          "Hyper means over or excessive, as in hypertension for high blood pressure, while hypo means under or below, as in hypoglycemia for low blood sugar.",
          "Finally, dys means abnormal or difficult—for example, dysphagia means difficulty swallowing and dyspnea means difficulty breathing."
        ],
        notes: [
          "brady- = slow (bradycardia)  |  tachy- = fast (tachypnea).",
          "hyper- = excessive/high (hypertension)  |  hypo- = below/low (hypoglycemia).",
          "dys- = abnormal or difficult (dysphagia = swallowing, dyspnea = breathing)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Speed (Brady/Tachy)  •  Levels (Hyper/Hypo)  •  Difficulty (Dys-)", "#183e54");
          const step = PD.stepOf(p, 4);
          const prefs = [
            ["brady-", "Slow", "bradycardia = slow heartbeat", "#38bdf8"],
            ["tachy-", "Fast / Rapid", "tachypnea = rapid breathing", "#fb7185"],
            ["hyper-", "Over / Excessive", "hypertension = high blood pressure", "#fbbf24"],
            ["hypo-", "Under / Below", "hypoglycemia = low blood sugar", "#a78bfa"],
            ["dys-", "Difficult / Abnormal", "dysphagia (swallowing) · dyspnea (breathing)", "#34d399"]
          ];
          prefs.forEach(([pf, mean, ex, col], i) => {
            const y = 186 + i * 78;
            PD.roundRect(c, 84, y, 1112, 64, 16, "rgba(15,23,42,0.85)", col, 2);
            PD.badge(c, 190, y + 32, pf, col, col + "22");
            c.fillStyle = "#f8fafc"; c.font = "800 18px Inter, sans-serif"; c.fillText(mean, 330, y + 38);
            c.fillStyle = "#cbd5e1"; c.font = "600 15px Inter, sans-serif"; c.fillText(ex, 635, y + 38);
          });
        }
      },
      {
        id: 3,
        shortTitle: "High-Yield Suffixes",
        title: "Seven Essential Suffixes: Conditions & Procedures",
        narration: [
          "Suffixes tell you whether a term describes a disease, a study, an imaging test, or a surgery.",
          "Itis means inflammation as in arthritis, pathy means disease as in neuropathy, and osis or necrosis indicates tissue death as in osteonecrosis.",
          "Ectomy means surgical removal such as appendectomy, while plasty means surgical repair such as angioplasty or arthroplasty.",
          "Logy means the study of, graphy records images like angiography, gram is the recorded tracing like ECG, and scope is a viewing instrument like a bronchoscope."
        ],
        notes: [
          "-itis (inflammation), -pathy (disease), -osis / necrosis (tissue death).",
          "-ectomy (surgical removal), -plasty (surgical repair).",
          "-logy (study of), -graphy (recording/imaging), -gram (tracing), -scope (viewing tool)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Conditions (-itis/-pathy)  •  Surgery (-ectomy/-plasty)  •  Diagnostics (-graphy/-scope)", "#2c1d52");
          const step = PD.stepOf(p, 4);
          const sfx = [
            ["-itis", "Inflammation", "arthritis, gastritis", "#fb7185"],
            ["-pathy", "Disease", "neuropathy, myopathy", "#f59e0b"],
            ["-osis / necrosis", "Tissue death", "osteonecrosis", "#a78bfa"],
            ["-ectomy", "Surgical removal", "appendectomy, cholecystectomy", "#38bdf8"],
            ["-plasty", "Surgical repair", "angioplasty, arthroplasty", "#34d399"],
            ["-logy", "Study of", "cardiology, endocrinology", "#2dd4bf"],
            ["-graphy / -gram", "Imaging / Record", "angiography, ECG, EEG", "#818cf8"]
          ];
          sfx.forEach(([sf, mean, ex, col], i) => {
            const colI = i % 2, rowI = Math.floor(i / 2);
            const x = 64 + colI * 586;
            const y = 186 + rowI * 98;
            const w = i === 6 ? 1152 : 566;
            PD.card(c, x, y, w, 84, `${sf}   →   ${mean}`, [`Example: ${ex}`], col, true);
          });
        }
      },
      {
        id: 4,
        shortTitle: "Organ System Roots",
        title: "Organ System Root Decoder (6 Core Systems)",
        narration: [
          "Medical roots point directly to the organ system involved, letting you translate unfamiliar words instantly.",
          "Cardio means heart, angio means vessel, pulmon means lung, and bronch means bronchi.",
          "Neuro means nerve, cerebro means brain, osteo means bone, arthro means joint, myo means muscle, and chondro means cartilage.",
          "In the abdomen and glands, gastro is stomach, hepat is liver, enter is intestine, nephr or ren is kidney, cyt is cell, dermat is skin, and hemat is blood."
        ],
        notes: [
          "CV/Resp: cardi/o (heart), angi/o (vessel), pulmon/o (lung), bronch/o (airway).",
          "Neuro/MSK: neur/o (nerve), cerebr/o (brain), oste/o (bone), arthr/o (joint), my/o (muscle), chondr/o (cartilage).",
          "GI/Renal/General: gastr/o (stomach), hepat/o (liver), enter/o (intestine), nephr/o or ren/o (kidney), hem/o (blood), cyt/o (cell)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Instant System Root Reference Across 6 Body Systems", "#153b4d");
          const sys = [
            ["Cardiovascular", ["cardi/o → heart (cardiomegaly)", "angi/o → vessel (angioplasty)", "my/o → muscle · -gram → ECG"], "#fb7185"],
            ["Pulmonary", ["pulmon/o → lung", "bronch/o → bronchi (bronchoscope)", "-pnea → breathing · thorac/o → chest"], "#38bdf8"],
            ["Nervous", ["neur/o → nerve · -algia → pain", "cerebr/o → brain (EEG)", "synap/o → junction"], "#a78bfa"],
            ["Musculoskeletal", ["oste/o → bone (osteoporosis)", "arthr/o → joint (arthroplasty)", "chondr/o → cartilage"], "#fbbf24"],
            ["Digestive", ["gastr/o → stomach (gastritis)", "hepat/o → liver (hepatitis)", "col/o → colon · enter/o → intestine"], "#34d399"],
            ["Endocrine / General", ["thyr/o, pancreat/o, adren/o", "ren/o or nephr/o → kidney", "hem/o → blood · cyt/o → cell"], "#2dd4bf"]
          ];
          sys.forEach(([nm, lines, col], i) => {
            const colI = i % 3, rowI = Math.floor(i / 3);
            PD.card(c, 64 + colI * 392, 198 + rowI * 194, 368, 174, nm, lines, col, true);
          });
        }
      },
      {
        id: 5,
        shortTitle: "Clinical Pairs",
        title: "Symptom vs Sign, Diagnosis vs Prognosis, Acute vs Chronic",
        narration: [
          "Healthcare teams rely on crisp pairs of clinical terms to communicate clearly about patients.",
          "A symptom is subjective—felt only by the patient, such as pain or fatigue—while a sign is objective and measurable, like a skin rash or thermometer reading.",
          "Diagnosis identifies the disease through testing, while prognosis predicts the likely course and outcome of that disease.",
          "An acute condition starts suddenly and severely like acute kidney failure, whereas a chronic condition lasts long-term like chronic sinusitis."
        ],
        notes: [
          "Symptom = SUBJECTIVE (patient feels: pain, fever, fatigue) vs Sign = OBJECTIVE (physical rash, thermometer).",
          "Diagnosis = identifying the disease vs Prognosis = predicted course & outcome.",
          "Acute = sudden/severe onset vs Chronic = long-lasting / recurring.",
          "Prescription = written drug order (dose, route, frequency) vs Treatment = overall care."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Essential Clinical Pairs for Exams & Pharmacy Practice", "#1e325c");
          const pairs = [
            { y: 192, l: "SYMPTOM (Subjective)", ld: "Felt by patient: pain, fatigue, nausea", r: "SIGN (Objective)", rd: "Observable/measured: rash, BP, temp", col: "#38bdf8" },
            { y: 300, l: "DIAGNOSIS", ld: "Identifies disease via exam & lab tests", r: "PROGNOSIS", rd: "Predicted course & outcome of disease", col: "#a78bfa" },
            { y: 408, l: "ACUTE", ld: "Sudden / severe onset (e.g. acute RF)", r: "CHRONIC", rd: "Long-lasting / recurring (e.g. sinusitis)", col: "#fbbf24" },
            { y: 506, l: "PRESCRIPTION", ld: "Written order: dose, route & frequency", r: "TREATMENT", rd: "Drugs, surgery, or lifestyle care", col: "#34d399" }
          ];
          pairs.forEach(pr => {
            PD.roundRect(c, 64, pr.y, 536, 78, 16, "rgba(15,23,42,0.86)", pr.col, 2);
            PD.roundRect(c, 680, pr.y, 536, 78, 16, "rgba(15,23,42,0.86)", pr.col, 2);
            c.textAlign = "center";
            c.fillStyle = pr.col; c.font = "800 16px Inter, sans-serif";
            c.fillText(pr.l, 332, pr.y + 30); c.fillText(pr.r, 948, pr.y + 30);
            c.fillStyle = "#cbd5e1"; c.font = "500 13.5px Inter, sans-serif";
            c.fillText(pr.ld, 332, pr.y + 56); c.fillText(pr.rd, 948, pr.y + 56);
            c.fillStyle = "#94a3b8"; c.font = "800 15px Inter, sans-serif"; c.fillText("VS", 640, pr.y + 45);
          });
          c.textAlign = "left";
        }
      },
      {
        id: 6,
        shortTitle: "Synergy & Units",
        title: "Drug Synergy vs Antagonism & Structural Units Recap",
        narration: [
          "We close IBS 1 with two vital pharmacology terms you will use throughout your entire degree.",
          "Synergistic means two drugs act together to produce an increased combined effect—bigger than expected alone.",
          "Antagonistic means two agents have actions opposing each other, reducing or blocking the effect.",
          "And remember the four structural units tying all twelve lectures together: cell, tissue, organ, and organ system. Congratulations on completing IBS 1!"
        ],
        notes: [
          "Synergistic = acting together for an INCREASED combined effect.",
          "Antagonistic = OPPOSING actions that cancel or reduce effect.",
          "Structural Units recap: Cell → Tissue → Organ → Organ System."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Pharmacology Drug Pairs  •  Full IBS 1 Hierarchy Recap", "#163b47");
          PD.card(c, 64, 198, 560, 200, "Synergistic (+ + = GREATER)", [
            "• Acting TOGETHER with increased effect",
            "• Classic in combination drug therapy",
            "• Example: two drugs boosting one pathway"
          ], "#34d399", true);
          PD.card(c, 656, 198, 560, 200, "Antagonistic (+ − = OPPOSING)", [
            "• Actions OPPOSE each other",
            "• Reduces or blocks the other agent's effect",
            "• Example: atropine opposing ACh receptors"
          ], "#fb7185", true);

          PD.roundRect(c, 64, 434, 1152, 140, 22, "rgba(15,23,42,0.86)", "#38bdf8", 2.2);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("IBS 1 Full Circle — Structural Units of the Body", 640, 468);
          [["Cell","Unit of life","#38bdf8"],["Tissue","Similar cells","#a78bfa"],["Organ","Heart · Liver · Lung","#fbbf24"],["System","Cardiovascular · CNS","#34d399"]].forEach(([nm, sub, col], i) => {
            PD.badge(c, 210 + i * 285, 518, `${nm}: ${sub}`, col, col + "22");
            if (i < 3) PD.arrow(c, 330 + i * 285, 518, 376 + i * 285, 518, "#64748b", 3, 8);
          });
          c.textAlign = "left";
        }
      }
    ]
  };
})();
