// PharmaDojo IBS 1 — Lecture 4: Epigenetics, Human Genome, Cell Cycle, Meiosis & Mutations
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec4",
    code: "Lecture 4",
    title: "Epigenetics, Genome, Cell Cycle, Meiosis & Mutations",
    prof: "Assoc. Prof. Eman Ramadan",
    prevUrl: "lecture-3.html", prevLabel: "Lecture 3",
    nextUrl: "lecture-5-6.html", nextLabel: "Lectures 5 & 6",
    chapters: [
      {
        id: 1,
        shortTitle: "Chromatin & Histones",
        title: "Packaging 2 Meters of DNA Into a 6 µm Nucleus",
        narration: [
          "Welcome to Lecture 4 on Epigenetics, the Cell Cycle, and Mutations. Each human cell packs roughly two meters of DNA—six billion base pairs—into a tiny nucleus only six micrometers wide.",
          "To prevent tangling, DNA wraps tightly around protein spools called histones to form chromatin.",
          "Why do histones grip DNA so tightly? Histones are rich in basic amino acids, lysine and arginine, giving them a strong positive charge at physiological pH.",
          "Meanwhile, DNA's phosphate backbone carries a negative charge, so opposite charges attract through ionic bonds to fold the chromosome compactly."
        ],
        notes: [
          "~2 m of DNA (6×10⁹ bp × 0.34 nm) fits inside a ~6 µm nucleus!",
          "Chromatin = long dsDNA + Histone proteins (packaging) + Non-histone proteins (regulation).",
          "Histones = POSITIVELY charged (rich in basic Lysine & Arginine).",
          "DNA phosphate backbone = NEGATIVELY charged → strong ionic attraction."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "2 Meters of DNA  →  6 µm Nucleus   •   (+) Histones Bind (−) DNA Phosphate", "#1b365d");
          const step = PD.stepOf(p, 4);
          // Histone spools with wrapping DNA
          PD.roundRect(c, 64, 190, 690, 380, 22, "rgba(15,23,42,0.85)", "rgba(56,189,248,0.3)", 1.5);
          [220, 410, 600].forEach((hx, i) => {
            const hy = 355 + Math.sin(t * 2 + i) * 6;
            PD.ellipse(c, hx, hy, 56, 48, "rgba(16,185,129,0.28)", "#34d399", 3);
            c.textAlign = "center";
            c.fillStyle = "#6ee7b7"; c.font = "900 18px Inter, sans-serif"; c.fillText("Histone", hx, hy - 2);
            c.fillStyle = "#a7f3d0"; c.font = "800 15px Inter, sans-serif"; c.fillText("+ + +", hx, hy + 20);
            // Wrapping DNA loops
            c.strokeStyle = "#38bdf8"; c.lineWidth = 4.5;
            c.beginPath(); c.ellipse(hx, hy - 4, 66, 26, -0.25, 0.2, Math.PI * 1.1); c.stroke();
            c.beginPath(); c.ellipse(hx, hy + 12, 66, 26, -0.25, Math.PI * 0.9, Math.PI * 2.0); c.stroke();
          });
          // Connecting DNA linker strand
          c.strokeStyle = "#38bdf8"; c.lineWidth = 4;
          c.beginPath(); c.moveTo(95, 345); c.lineTo(160, 355); c.moveTo(280, 355); c.lineTo(350, 355); c.moveTo(470, 355); c.lineTo(540, 355); c.moveTo(660, 355); c.lineTo(725, 340); c.stroke();
          PD.badge(c, 410, 468, "DNA (−) Phosphate Backbone   ↔   Ionic Bond   ↔   Histone (+) Lysine / Arginine", "#7dd3fc", "rgba(56,189,248,0.16)");

          // Scale callout cards
          PD.card(c, 788, 190, 428, 114, "DNA Length per Diploid Cell", ["6 × 10⁹ base pairs × 0.34 nm ≈ 2 meters", "50 trillion cells → 100 trillion m / human!"], "#38bdf8", step === 0);
          PD.card(c, 788, 322, 428, 114, "Nucleus Diameter", ["Only ~6 micrometers (µm) wide", "Chromatin prevents tangling & breakage"], "#a78bfa", step <= 1);
          PD.card(c, 788, 454, 428, 116, "Two Chromatin Protein Classes", ["• Histones: basic (+) packaging spools", "• Non-histones: enzymes & regulators"], "#34d399", step >= 2);
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "Epigenetic Switches",
        title: "DNA Methylation, Histones & RNA Interference (RNAi)",
        narration: [
          "Epigenetics regulates gene activity and chromatin shape without changing the underlying DNA base sequence.",
          "Adding methyl groups—DNA methylation—tightens chromatin and typically turns a gene off, silencing transcription.",
          "Removing those methyl groups—demethylation—opens chromatin back up so RNA polymerase can transcribe the gene into protein.",
          "After transcription, RNA interference uses twenty-one to twenty-five nucleotide small RNAs to bind complementary target mRNA and tag it for degradation."
        ],
        notes: [
          "Epigenetics = change in gene expression WITHOUT altering DNA sequence.",
          "DNA Methylation → turns gene OFF (silenced).  Demethylation → turns gene ON (active).",
          "Histone modifications also open/close chromatin accessibility.",
          "RNAi = 21–25 nt fragments binding complementary mRNA → tagged for degradation."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Same DNA Sequence — Different Gene Activity (ON / OFF Switches)", "#311b57");
          const step = PD.stepOf(p, 4);
          // Switch OFF: Methylated
          PD.roundRect(c, 64, 190, 560, 220, 22, "rgba(15,23,42,0.85)", step === 1 ? "#fb7185" : "rgba(148,163,184,0.22)", step === 1 ? 3 : 1.5);
          c.textAlign = "center";
          c.fillStyle = "#fda4af"; c.font = "800 18px Inter, sans-serif"; c.fillText("METHYLATED → Gene SILENCED (OFF)", 344, 228);
          for (let i = 0; i < 6; i++) {
            PD.circle(c, 180 + i * 64, 308, 22, "rgba(244,63,94,0.28)", "#fb7185", 2.2);
            PD.badge(c, 180 + i * 64, 266, "CH₃", "#fda4af", "rgba(244,63,94,0.2)");
          }
          c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif"; c.fillText("Tightly packed chromatin → NO transcription", 344, 376);

          // Switch ON: Demethylated
          PD.roundRect(c, 656, 190, 560, 220, 22, "rgba(15,23,42,0.85)", step === 2 ? "#34d399" : "rgba(148,163,184,0.22)", step === 2 ? 3 : 1.5);
          c.fillStyle = "#6ee7b7"; c.font = "800 18px Inter, sans-serif"; c.fillText("DEMETHYLATED → Gene ACTIVE (ON)", 936, 228);
          c.strokeStyle = "#34d399"; c.lineWidth = 5;
          c.beginPath(); c.moveTo(720, 312);
          for (let x = 720; x <= 1150; x += 18) c.lineTo(x, 312 + Math.sin(t * 3 + x * 0.05) * 10);
          c.stroke();
          PD.pulseDot(c, 840 + ((t * 95) % 240), 312, 12, "#6ee7b7", t);
          c.fillStyle = "#cbd5e1"; c.font = "600 13.5px Inter, sans-serif"; c.fillText("Open chromatin → RNA Pol reads gene → Protein!", 936, 376);

          // Bottom: RNAi
          PD.roundRect(c, 64, 438, 1152, 140, 22, "rgba(15,23,42,0.86)", step === 3 ? "#a78bfa" : "rgba(148,163,184,0.22)", step === 3 ? 3 : 1.5);
          c.fillStyle = "#d8b4fe"; c.font = "800 18px Inter, sans-serif"; c.fillText("RNA Interference (RNAi) — Post-Transcriptional Silencing", 640, 474);
          PD.badge(c, 250, 526, "21–25 nt siRNA / miRNA", "#a78bfa", "rgba(167,139,250,0.18)");
          PD.arrow(c, 392, 526, 468, 526, "#c084fc", 3);
          PD.badge(c, 640, 526, "Binds Complementary mRNA", "#38bdf8", "rgba(56,189,248,0.18)");
          PD.arrow(c, 812, 526, 888, 526, "#fb7185", 3);
          PD.badge(c, 1030, 526, "Tagged for Degradation", "#fda4af", "rgba(244,63,94,0.18)");
          c.textAlign = "left";
        }
      },
      {
        id: 3,
        shortTitle: "Human Genome & SNPs",
        title: "23 Chromosome Pairs, Diploid vs Haploid & SNPs",
        narration: [
          "The human genome contains all genetic material—both coding genes and non-coding DNA—organized into twenty-three chromosome pairs totaling about three billion base pairs.",
          "Somatic body cells are diploid with forty-six chromosomes: twenty-two pairs of autosomes plus one pair of sex chromosomes, XX or XY.",
          "Gametes—sperm and egg—are haploid with only twenty-three unpaired chromosomes, uniting at fertilization to restore forty-six.",
          "Only about three percent of the genome encodes protein sequences, and individuals differ by less than zero point two percent, mostly through single nucleotide polymorphisms occurring about once every one thousand base pairs."
        ],
        notes: [
          "Human Genome: 23 pairs (46 total diploid in somatic cells; 23 haploid in gametes).",
          "22 autosome pairs + 1 sex chromosome pair (XX or XY).",
          "Only ~3% codes amino acid sequences; ~97% is non-coding / repetitive DNA.",
          "SNPs = single base differences (~1 per 1,000 bp) → ~85% of human DNA variation!"
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "46 Chromosomes (2n)  •  ~3% Coding  •  SNPs (1 per 1,000 bp = 85% of Differences)", "#133a5c");
          const step = PD.stepOf(p, 4);
          const stats = [
            { x: 64,  big: "46", lbl: "Diploid (2n)", sub: "Somatic cells\n22 pairs + XX/XY", col: "#38bdf8", act: step <= 1 },
            { x: 356, big: "23", lbl: "Haploid (n)", sub: "Gametes (sperm/egg)\nUnpaired chromosomes", col: "#a78bfa", act: step === 2 },
            { x: 648, big: "~3%", lbl: "Protein-Coding", sub: "Rest is non-coding\n& regulatory DNA", col: "#f59e0b", act: step === 3 },
            { x: 940, big: "85%", lbl: "Via SNPs", sub: "1 SNP per 1,000 bp\n<0.2% people differ", col: "#34d399", act: step === 3 }
          ];
          stats.forEach(s => {
            PD.roundRect(c, s.x, 195, 276, 196, 22, "rgba(15,23,42,0.85)", s.act ? s.col : "rgba(148,163,184,0.22)", s.act ? 3 : 1.5);
            c.textAlign = "center";
            c.fillStyle = s.col; c.font = "900 48px Inter, sans-serif"; c.fillText(s.big, s.x + 138, 266);
            c.fillStyle = "#f8fafc"; c.font = "800 16px Inter, sans-serif"; c.fillText(s.lbl, s.x + 138, 304);
            c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif";
            s.sub.split("\n").forEach((ln, li) => c.fillText(ln, s.x + 138, 336 + li * 20));
          });

          // SNP comparison strip
          PD.roundRect(c, 64, 422, 1152, 152, 22, "rgba(15,23,42,0.86)", "#34d399", 2);
          c.fillStyle = "#6ee7b7"; c.font = "800 16px Inter, sans-serif"; c.fillText("Single Nucleotide Polymorphism (SNP) Example", 640, 456);
          const seq1 = "A  G  C  T  A  A  G  T  C  G  A  T";
          const seq2 = "A  G  C  T  A  G  G  T  C  G  A  T";
          c.font = "800 26px ui-monospace, monospace";
          c.fillStyle = "#cbd5e1"; c.fillText(seq1, 640, 502);
          c.fillStyle = "#cbd5e1"; c.fillText(seq2, 640, 542);
          PD.roundRect(c, 591, 474, 34, 80, 8, "rgba(245,158,11,0.22)", "#fbbf24", 2.5);
          c.fillStyle = "#fde047"; c.font = "700 12px Inter, sans-serif"; c.fillText("SNP (A ↔ G)", 608, 566);
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Cell Cycle & Brakes",
        title: "Interphase (G0, G1, S, G2), Mitosis & Checkpoints",
        narration: [
          "The cell cycle has two major parts: a lengthy ten-to-twenty-two-hour interphase, followed by roughly one hour of mitosis.",
          "Interphase includes G1 for growth, S phase where DNA is replicated, G2 for final checking, and a resting G0 stage where non-dividing cells like neurons remain.",
          "Proto-oncogenes act like the gas pedal pushing the cell through G1, while tumor suppressor genes act as the brakes arresting the cell at G2 when errors are found.",
          "Mitosis divides the replicated cell through four substages—prophase, metaphase, anaphase, and telophase—to yield two identical diploid daughter cells."
        ],
        notes: [
          "Interphase (10–22 hrs): G1 (growth) → S (DNA replication) → G2 (check). G0 = resting.",
          "Mitosis (~1 hr): Prophase → Metaphase → Anaphase → Telophase → 2 diploid cells.",
          "Proto-oncogenes = GAS PEDAL (stimulate G1 progression).",
          "Tumor suppressor genes = BRAKES (pause/stop cell cycle at checkpoints)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Interphase (G0 · G1 · S · G2)  +  Mitosis (P · M · A · T)  •  Gas vs Brakes", "#1b2859");
          const step = PD.stepOf(p, 4);
          const cx = 390, cy = 378, r = 148;
          const arcs = [
            { s: -Math.PI * 0.5, e: Math.PI * 0.2, col: "#38bdf8", lbl: "G1\nGrowth" },
            { s: Math.PI * 0.2, e: Math.PI * 0.9, col: "#a78bfa", lbl: "S Phase\nDNA Rep" },
            { s: Math.PI * 0.9, e: Math.PI * 1.25, col: "#34d399", lbl: "G2\nCheck" },
            { s: Math.PI * 1.25, e: Math.PI * 1.5, col: "#fb7185", lbl: "M\n~1 hr" }
          ];
          arcs.forEach((a, i) => {
            c.strokeStyle = a.col; c.lineWidth = 34; c.lineCap = "butt";
            c.beginPath(); c.arc(cx, cy, r, a.s + 0.04, a.e - 0.04); c.stroke();
            const mid = (a.s + a.e) / 2;
            c.textAlign = "center";
            c.fillStyle = "#f8fafc"; c.font = "800 13px Inter, sans-serif";
            a.lbl.split("\n").forEach((ln, li) => c.fillText(ln, cx + Math.cos(mid) * (r + 52), cy + Math.sin(mid) * (r + 52) + li * 16));
          });
          // Moving cycle marker
          const ma = -Math.PI * 0.5 + ((t * 0.65) % (Math.PI * 2));
          PD.pulseDot(c, cx + Math.cos(ma) * r, cy + Math.sin(ma) * r, 10, "#fde047", t);
          c.fillStyle = "#f8fafc"; c.font = "900 18px Inter, sans-serif"; c.fillText("Cell Cycle", cx, cy - 4);
          c.fillStyle = "#94a3b8"; c.font = "600 12.5px Inter, sans-serif"; c.fillText("Interphase 10–22 hrs", cx, cy + 18);
          PD.badge(c, 155, 226, "G0 = Resting", "#94a3b8", "rgba(148,163,184,0.16)");

          // Right side control cards
          PD.card(c, 670, 198, 540, 110, "GAS PEDAL — Proto-Oncogenes (G1)", [
            "• Stimulate progression through G1 & cell division",
            "• Excess stimulation → uncontrolled growth (Cancer)"
          ], "#34d399", step === 2);
          PD.card(c, 670, 326, 540, 110, "BRAKES — Tumor Suppressor Genes (G2)", [
            "• Pause cycle to inspect & repair DNA before mitosis",
            "• Loss of brakes → mutations pass to daughter cells"
          ], "#fb7185", step === 2);
          PD.card(c, 670, 454, 540, 110, "Mitosis — 4 Substages (~1 hour)", [
            "• Prophase → Metaphase → Anaphase → Telophase",
            "• Yields 2 identical diploid (46-chromosome) cells"
          ], "#a78bfa", step === 3);
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Meiosis & Diversity",
        title: "Meiosis, Crossing Over & Independent Assortment",
        narration: [
          "Meiosis transforms diploid germ cells—primary oocytes or spermatocytes—into mature gametes for reproduction.",
          "It performs one round of DNA replication followed by two cell divisions, yielding four genetically unique haploid daughter cells with twenty-three chromosomes each.",
          "Two events during meiosis generate genetic diversity: crossing over shuffles DNA segments between maternal and paternal chromosomes, and independent assortment segregates chromosomes randomly.",
          "At fertilization, egg and sperm unite to restore the diploid embryo with forty-six paired chromosomes."
        ],
        notes: [
          "Meiosis = 1 DNA replication + 2 divisions → 4 HAPLOID (23 chr) gametes.",
          "Diversity Event 1: Crossing over (recombination swaps segments).",
          "Diversity Event 2: Independent assortment (random chromosome segregation).",
          "Fertilization: Egg (23) + Sperm (23) → Diploid embryo (46)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "1 Replication + 2 Divisions → 4 Haploid (n=23) Gametes  •  Genetic Shuffling", "#261a4f");
          const step = PD.stepOf(p, 4);
          // Meiosis flow boxes
          c.textAlign = "center";
          PD.circle(c, 165, 315, 58, "rgba(56,189,248,0.25)", "#38bdf8", 3);
          c.fillStyle = "#fff"; c.font = "900 20px Inter, sans-serif"; c.fillText("2n (46)", 165, 314);
          c.fillStyle = "#94a3b8"; c.font = "600 11px Inter, sans-serif"; c.fillText("Germ Cell", 165, 334);

          PD.arrow(c, 228, 315, 310, 315, "#a78bfa", 3.5);
          PD.badge(c, 269, 286, "Meiosis I", "#d8b4fe", "rgba(167,139,250,0.18)");

          [255, 375].forEach(y => {
            PD.circle(c, 360, y, 36, "rgba(167,139,250,0.25)", "#a78bfa", 2.5);
            c.fillStyle = "#fff"; c.font = "800 14px Inter, sans-serif"; c.fillText("n", 360, y + 5);
          });

          PD.arrow(c, 400, 255, 488, 255, "#34d399", 3);
          PD.arrow(c, 400, 375, 488, 375, "#34d399", 3);
          PD.badge(c, 444, 226, "Meiosis II", "#6ee7b7", "rgba(16,185,129,0.18)");

          [220, 285, 350, 415].forEach(y => {
            PD.circle(c, 526, y, 24, "rgba(16,185,129,0.28)", "#34d399", 2.2);
            c.fillStyle = "#fff"; c.font = "800 12px Inter, sans-serif"; c.fillText("23", 526, y + 4);
          });

          // Right side: Crossing Over & Independent Assortment visuals
          PD.roundRect(c, 620, 192, 596, 178, 22, "rgba(15,23,42,0.86)", step === 2 ? "#f59e0b" : "rgba(148,163,184,0.22)", step === 2 ? 3 : 1.5);
          c.fillStyle = "#fcd34d"; c.font = "800 17px Inter, sans-serif"; c.fillText("1. Crossing Over (Recombination)", 918, 226);
          // Chromosomes swapping tips
          PD.roundRect(c, 740, 254, 100, 26, 12, "#38bdf8");
          PD.roundRect(c, 840, 254, 48, 26, 12, "#fb7185");
          PD.roundRect(c, 740, 302, 100, 26, 12, "#fb7185");
          PD.roundRect(c, 840, 302, 48, 26, 12, "#38bdf8");
          c.fillStyle = "#cbd5e1"; c.font = "500 13px Inter, sans-serif"; c.textAlign = "left";
          c.fillText("Swaps maternal & paternal", 928, 280);
          c.fillText("DNA segments → new combos!", 928, 302);

          PD.roundRect(c, 620, 392, 596, 180, 22, "rgba(15,23,42,0.86)", step >= 2 ? "#38bdf8" : "rgba(148,163,184,0.22)", step >= 2 ? 3 : 1.5);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("2. Independent Assortment & Fertilization", 918, 428);
          PD.badge(c, 760, 486, "Egg (23)", "#fb7185", "rgba(244,63,94,0.2)");
          c.fillStyle = "#fff"; c.font = "900 20px Inter, sans-serif"; c.fillText("+", 838, 492);
          PD.badge(c, 920, 486, "Sperm (23)", "#38bdf8", "rgba(56,189,248,0.2)");
          PD.arrow(c, 988, 486, 1030, 486, "#34d399", 3);
          PD.badge(c, 1110, 486, "Embryo (46)", "#34d399", "rgba(16,185,129,0.2)");
          c.fillStyle = "#94a3b8"; c.font = "500 13px Inter, sans-serif"; c.fillText("Random segregation ensures every gamete is unique", 918, 540);
          c.textAlign = "left";
        }
      },
      {
        id: 6,
        shortTitle: "Point Mutations",
        title: "Silent, Missense & Nonsense Base Substitutions",
        narration: [
          "A mutation is a change in the DNA nucleotide sequence. If proofreading enzymes fail to fix it and the cell skips apoptosis, the mutation persists.",
          "Point mutations—single base substitutions—are the most common type and come in three outcomes.",
          "A silent mutation swaps one base, yet thanks to the degenerate genetic code the new codon still codes for the exact same amino acid, leaving protein activity unchanged.",
          "A missense mutation swaps in a different amino acid, whereas a nonsense mutation creates a premature STOP codon that cuts the protein short and often destroys its function."
        ],
        notes: [
          "Mutation persists when NOT repaired AND cell does NOT undergo apoptosis.",
          "Silent mutation: different codon → SAME amino acid → no effect.",
          "Missense mutation: different codon → DIFFERENT amino acid.",
          "Nonsense mutation: creates premature STOP codon → truncated/non-functional protein."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Single Base Substitution:  Silent  •  Missense  •  Nonsense (Premature Stop)", "#421c3b");
          const step = PD.stepOf(p, 4);
          const rows = [
            { y: 185, tag: "NORMAL",   codon: "TTC", aa: "Lysine",     note: "Wild-type reference", col: "#34d399", act: step === 0 },
            { y: 288, tag: "SILENT",   codon: "TTT", aa: "Lysine",     note: "Same amino acid! (Degenerate code)", col: "#38bdf8", act: step === 2 },
            { y: 391, tag: "MISSENSE", codon: "TCC", aa: "Arginine",   note: "Different amino acid substituted", col: "#fbbf24", act: step === 3 },
            { y: 494, tag: "NONSENSE", codon: "ATC", aa: "STOP!",      note: "Premature stop → truncated protein", col: "#fb7185", act: step === 3 }
          ];
          rows.forEach(r => {
            PD.roundRect(c, 74, r.y, 1132, 84, 18, "rgba(15,23,42,0.86)", r.act ? r.col : "rgba(148,163,184,0.22)", r.act ? 3 : 1.4);
            PD.badge(c, 168, r.y + 42, r.tag, r.col, r.col + "26");
            c.textAlign = "center";
            c.fillStyle = "#f8fafc"; c.font = "900 28px ui-monospace, monospace"; c.fillText(r.codon, 370, r.y + 52);
            PD.arrow(c, 438, r.y + 42, 514, r.y + 42, r.col, 3);
            PD.badge(c, 610, r.y + 42, r.aa, r.col, "rgba(30,41,59,0.9)");
            c.textAlign = "left";
            c.fillStyle = "#cbd5e1"; c.font = "600 15px Inter, sans-serif"; c.fillText(r.note, 725, r.y + 48);
          });
        }
      }
    ]
  };
})();
