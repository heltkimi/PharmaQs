// PharmaDojo IBS 1 — Lecture 3: Central Dogma, DNA/RNA, Transcription & Translation
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec3",
    code: "Lecture 3",
    title: "Central Dogma, DNA/RNA, Transcription & Translation",
    prof: "Assoc. Prof. Eman Ramadan",
    prevUrl: "lecture-2.html", prevLabel: "Lecture 2",
    nextUrl: "lecture-4.html", nextLabel: "Lecture 4",
    chapters: [
      {
        id: 1,
        shortTitle: "Central Dogma Flow",
        title: "The Central Dogma of Molecular Biology",
        narration: [
          "Welcome to Lecture 3 on the Central Dogma. Genetic information flows in a clear sequence from DNA to RNA to functional protein, which determines phenotype.",
          "Replication copies DNA to DNA so the complete genome is preserved and passed safely to daughter cells during cell division.",
          "Transcription copies a gene sequence from DNA into messenger RNA, a step that is sometimes reversible in biology.",
          "Finally, translation decodes messenger RNA into a specific chain of amino acids to build a protein, a process that is strictly irreversible."
        ],
        notes: [
          "DNA → Replication → DNA (preserves genome across generations).",
          "DNA → Transcription → RNA (transcriptome; sometimes reversible).",
          "RNA → Translation → Protein (proteome; strictly IRREVERSIBLE).",
          "Protein function shapes the observable phenotype."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "DNA  →  RNA  →  Protein  →  Phenotype   (Replication  •  Transcription  •  Translation)", "#1b2e5e");
          const step = PD.stepOf(p, 4);
          const nodes = [
            { x: 96,  w: 220, lbl: "DNA", sub: "Genome\nDouble Helix", col: "#38bdf8" },
            { x: 422, w: 220, lbl: "mRNA", sub: "Transcriptome\nSingle Strand", col: "#a78bfa" },
            { x: 748, w: 220, lbl: "Protein", sub: "Proteome\nAmino Acids", col: "#34d399" },
            { x: 1030, w: 185, lbl: "Phenotype", sub: "Observable\nTrait / Function", col: "#fbbf24" }
          ];
          // Replication loop above DNA
          c.save();
          c.strokeStyle = step === 1 ? "#7dd3fc" : "#38bdf8"; c.lineWidth = 3;
          c.beginPath(); c.arc(206, 282, 58, Math.PI * 0.9, Math.PI * 2.1); c.stroke();
          PD.arrow(c, 260, 264, 264, 282, "#38bdf8", 3, 9);
          c.restore();
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 14px Inter, sans-serif"; c.fillText("Replication (DNA → DNA)", 206, 206);

          nodes.forEach((n, i) => {
            const act = (step === 0) || (step === 1 && i === 0) || (step === 2 && i <= 1) || (step === 3 && i >= 1);
            PD.roundRect(c, n.x, 286, n.w, 150, 22, act ? "rgba(30,41,59,0.94)" : "rgba(15,23,42,0.72)", act ? n.col : "rgba(148,163,184,0.22)", act ? 3 : 1.5);
            c.fillStyle = n.col; c.font = "900 26px Inter, sans-serif"; c.fillText(n.lbl, n.x + n.w / 2, 344);
            c.fillStyle = "#cbd5e1"; c.font = "600 13px Inter, sans-serif";
            n.sub.split("\n").forEach((ln, li) => c.fillText(ln, n.x + n.w / 2, 378 + li * 20));
          });
          PD.arrow(c, 320, 361, 418, 361, "#a78bfa", 4);
          c.fillStyle = "#d8b4fe"; c.font = "700 13px Inter, sans-serif"; c.fillText("Transcription", 369, 344);
          c.fillStyle = "#94a3b8"; c.font = "500 11px Inter, sans-serif"; c.fillText("(sometimes rev.)", 369, 386);

          PD.arrow(c, 646, 361, 744, 361, "#34d399", 4);
          c.fillStyle = "#6ee7b7"; c.font = "700 13px Inter, sans-serif"; c.fillText("Translation", 695, 344);
          c.fillStyle = "#fda4af"; c.font = "700 11px Inter, sans-serif"; c.fillText("(IRREVERSIBLE)", 695, 386);

          PD.arrow(c, 972, 361, 1026, 361, "#fbbf24", 4);

          const flowX = 206 + ((t * 160) % 900);
          PD.pulseDot(c, flowX, 466, 7, "#38bdf8", t);
          PD.card(c, 96, 488, 1118, 86, "Gene Expression = Transcription + RNA Processing + Translation", [
            "Note for exams: DNA Replication preserves genetic info for cell division, NOT direct gene expression of a protein."
          ], "#818cf8", true);
          c.textAlign = "left";
        }
      },
      {
        id: 2,
        shortTitle: "DNA Structure & Pairing",
        title: "Antiparallel Double Helix, Phosphodiester & H-Bonds",
        narration: [
          "DNA is a double-stranded, antiparallel helix: one strand runs five-prime to three-prime, while its complementary partner runs three-prime to five-prime.",
          "The outer sugar-phosphate backbone is locked together by strong covalent phosphodiester bonds between the three-prime carbon of one sugar and the five-prime carbon of the next.",
          "Inside the helix, complementary bases pair by hydrogen bonds: Adenine pairs with Thymine via two hydrogen bonds, and Cytosine pairs with Guanine via three hydrogen bonds.",
          "Three key differences distinguish RNA from DNA: RNA is single-stranded, contains ribose with a two-prime hydroxyl group instead of deoxyribose, and uses Uracil instead of Thymine."
        ],
        notes: [
          "Antiparallel strands: 5′→3′ paired against 3′→5′.",
          "Backbone: covalent phosphodiester bond (3′ carbon to 5′ carbon).",
          "Base pairing: A = T (2 H-bonds)  |  G ≡ C (3 H-bonds).",
          "RNA vs DNA: Ribose (2′-OH) instead of Deoxyribose, Uracil (U) instead of Thymine (T)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "5′ → 3′ Antiparallel Strands  •  Phosphodiester Backbone  •  A=T (2) & G≡C (3)", "#112b54");
          const step = PD.stepOf(p, 4);
          // Animated DNA double helix ladder (horizontal left side)
          const pairs = [["A","T",2],["T","A",2],["G","C",3],["C","G",3],["A","T",2],["G","C",3],["T","A",2],["C","G",3]];
          c.textAlign = "center";
          c.fillStyle = "#38bdf8"; c.font = "800 15px Inter, sans-serif"; c.fillText("5′", 96, 265); c.fillText("3′", 760, 265);
          c.fillStyle = "#fb7185"; c.font = "800 15px Inter, sans-serif"; c.fillText("3′", 96, 435); c.fillText("5′", 760, 435);

          pairs.forEach(([b1, b2, hb], i) => {
            const x = 148 + i * 80;
            const wave = Math.sin(t * 2.2 + i * 0.65) * 14;
            const y1 = 266 + wave, y2 = 434 - wave;
            // Backbone segments
            if (i < pairs.length - 1) {
              const nw = Math.sin(t * 2.2 + (i + 1) * 0.65) * 14;
              c.strokeStyle = "#38bdf8"; c.lineWidth = 4;
              c.beginPath(); c.moveTo(x, y1); c.lineTo(x + 80, 266 + nw); c.stroke();
              c.strokeStyle = "#fb7185"; c.lineWidth = 4;
              c.beginPath(); c.moveTo(x, y2); c.lineTo(x + 80, 434 - nw); c.stroke();
            }
            // Hydrogen bond dashed lines
            c.strokeStyle = hb === 3 ? "#fde047" : "#6ee7b7"; c.lineWidth = 2.5;
            for (let k = 0; k < hb; k++) {
              const off = (k - (hb - 1) / 2) * 8;
              c.beginPath(); c.moveTo(x + off, y1 + 22); c.lineTo(x + off, y2 - 22); c.stroke();
            }
            PD.roundRect(c, x - 20, y1 - 18, 40, 36, 10, "#0ea5e9", "#e0f2fe", 1.5);
            PD.roundRect(c, x - 20, y2 - 18, 40, 36, 10, "#f43f5e", "#fecdd3", 1.5);
            c.fillStyle = "#fff"; c.font = "900 17px Inter, sans-serif";
            c.fillText(b1, x, y1 + 6); c.fillText(b2, x, y2 + 6);
          });

          PD.card(c, 816, 200, 398, 126, "DNA (Deoxyribonucleic Acid)", [
            "• Double-stranded & antiparallel",
            "• Deoxyribose (NO 2′-OH group)",
            "• Bases: A, T, G, C  (A=T: 2 H  |  G≡C: 3 H)"
          ], "#38bdf8", step <= 2);
          PD.card(c, 816, 348, 398, 126, "RNA (Ribonucleic Acid)", [
            "• Single-stranded molecule",
            "• Ribose sugar (has 2′-OH group)",
            "• Bases: A, U (Uracil), G, C"
          ], "#a78bfa", step === 3);
          PD.card(c, 96, 496, 1118, 80, "Phosphodiester Bond (Covalent Backbone)", [
            "Links the 3′ carbon of one pentose sugar covalently to the 5′ phosphate of the next nucleotide — much stronger than individual H-bonds!"
          ], "#34d399", step === 1);
          c.textAlign = "left";
        }
      },
      {
        id: 3,
        shortTitle: "Transcription Steps",
        title: "RNA Polymerase, Promoter & Transcription Bubble",
        narration: [
          "During transcription, DNA unwinds locally to form a transcription bubble so a gene can be copied into messenger RNA.",
          "Initiation begins when RNA polymerase recognizes and binds to the promoter sequence, which tells the enzyme where to sit down and start reading.",
          "During elongation, RNA polymerase reads the template strand and builds the complementary RNA molecule strictly in the five-prime to three-prime direction, replacing Thymine with Uracil.",
          "Termination occurs when termination signals instruct RNA polymerase to stop and release the newly formed primary RNA transcript."
        ],
        notes: [
          "Steps: Initiation → Elongation → Termination → Post-transcriptional modification.",
          "Promoter = sequence where RNA polymerase binds to start transcription.",
          "Template strand is read; RNA product matches Coding strand (with U instead of T).",
          "RNA is ALWAYS synthesized in the 5′ → 3′ direction."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Promoter Binding  →  Transcription Bubble  →  5′→3′ Elongation  →  Termination", "#251c52");
          const step = PD.stepOf(p, 4);
          const labels = ["1. Promoter Binding (Initiation)", "2. DNA Unwinds (Transcription Bubble)", "3. Elongation (5′→3′, T→U)", "4. Termination Signal Releases RNA"];
          PD.stepList(c, 64, 178, 390, labels, step, "#a78bfa", 66);

          // Animated Transcription Bubble on Right
          PD.roundRect(c, 480, 178, 736, 392, 22, "rgba(15,23,42,0.86)", "rgba(167,139,250,0.3)", 1.5);
          const bx = 710 + (step === 2 ? Math.sin(t * 0.8) * 60 : step === 3 ? 110 : -40);
          // Coding (top) strand
          c.strokeStyle = "#38bdf8"; c.lineWidth = 5;
          c.beginPath(); c.moveTo(515, 340); c.lineTo(bx - 120, 340); c.quadraticCurveTo(bx, 232, bx + 120, 340); c.lineTo(1180, 340); c.stroke();
          // Template (bottom) strand
          c.strokeStyle = "#fb7185"; c.lineWidth = 5;
          c.beginPath(); c.moveTo(515, 376); c.lineTo(bx - 120, 376); c.quadraticCurveTo(bx, 476, bx + 120, 376); c.lineTo(1180, 376); c.stroke();
          // Promoter highlight
          PD.roundRect(c, 535, 324, 96, 68, 10, "rgba(251,191,36,0.22)", "#fbbf24", 2);
          c.textAlign = "center";
          c.fillStyle = "#fcd34d"; c.font = "800 12px Inter, sans-serif"; c.fillText("PROMOTER", 583, 314);
          // RNA Polymerase cloud
          PD.ellipse(c, bx, 360, 82, 54, "rgba(168,85,247,0.32)", "#c084fc", 3);
          c.fillStyle = "#f3e8ff"; c.font = "800 14px Inter, sans-serif"; c.fillText("RNA Pol", bx, 364);
          // Growing mRNA tail
          c.strokeStyle = "#34d399"; c.lineWidth = 5;
          c.beginPath(); c.moveTo(bx + 12, 392); c.bezierCurveTo(bx - 60, 440, bx - 140, 475, 530, 488); c.stroke();
          PD.badge(c, 588, 520, "New mRNA (5′ → 3′) · U replaces T", "#6ee7b7", "rgba(16,185,129,0.18)");
          c.fillStyle = "#7dd3fc"; c.font = "700 12.5px Inter, sans-serif"; c.fillText("Coding (non-template) strand", 850, 260);
          c.fillStyle = "#fda4af"; c.font = "700 12.5px Inter, sans-serif"; c.fillText("Template strand (copied)", 850, 470);
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "RNA Splicing & UTRs",
        title: "Pre-mRNA Processing & Alternative Splicing",
        narration: [
          "In eukaryotes, the raw primary RNA transcript is processed into mature messenger RNA before it exits the nucleus for translation.",
          "Both ends receive protection: a five-prime cap and a five-prime untranslated region where ribosomes bind, plus a three-prime untranslated region that aids termination.",
          "Non-coding sequences called introns are removed during RNA splicing, while coding sequences called exons are stitched together.",
          "Through alternative splicing, one single gene can combine exons differently to produce multiple distinct messenger RNA isoforms and different proteins."
        ],
        notes: [
          "Pre-mRNA processing: 5′ capping + splicing (remove introns, join exons) + UTRs.",
          "5′ UTR: recognized by ribosome to initiate translation  |  3′ UTR: critical for termination.",
          "Introns = non-coding regions spliced OUT; Exons = expressed coding regions.",
          "Alternative splicing → 1 gene codes for MULTIPLE different protein isoforms!"
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Introns Out  •  Exons Joined  •  5′/3′ UTRs  •  One Gene → Multiple Proteins", "#173c4f");
          const step = PD.stepOf(p, 4);
          // Pre-mRNA bar
          c.textAlign = "left";
          c.fillStyle = "#94a3b8"; c.font = "800 14px Inter, sans-serif"; c.fillText("Primary Transcript (pre-mRNA)", 90, 210);
          const segs = [
            { w: 96,  lbl: "5′ UTR", col: "#64748b" },
            { w: 150, lbl: "EXON 1", col: "#38bdf8" },
            { w: 110, lbl: "Intron", col: "#f43f5e", isInt: true },
            { w: 150, lbl: "EXON 2", col: "#10b981" },
            { w: 110, lbl: "Intron", col: "#f43f5e", isInt: true },
            { w: 150, lbl: "EXON 3", col: "#a78bfa" },
            { w: 150, lbl: "EXON 4", col: "#f59e0b" },
            { w: 96,  lbl: "3′ UTR", col: "#64748b" }
          ];
          let sx = 90;
          segs.forEach(s => {
            const lift = s.isInt && step >= 2 ? -22 - Math.sin(t * 2) * 5 : 0;
            PD.roundRect(c, sx, 228 + lift, s.w, 58, 12, s.isInt ? "rgba(244,63,94,0.22)" : s.col + "38", s.col, 2.2);
            c.textAlign = "center";
            c.fillStyle = "#fff"; c.font = "800 13px Inter, sans-serif"; c.fillText(s.lbl, sx + s.w / 2, 262 + lift);
            sx += s.w + 8;
          });

          // Arrows down to two alternative isoforms
          PD.arrow(c, 420, 310, 340, 388, "#38bdf8", 3.5);
          PD.arrow(c, 840, 310, 920, 388, "#a78bfa", 3.5);
          PD.badge(c, 640, 350, "Alternative Splicing (Introns Removed)", "#fcd34d", "rgba(245,158,11,0.18)");

          // Isoform A: Exon 1 + 2 + 3 + 4
          PD.roundRect(c, 90, 400, 520, 146, 20, "rgba(15,23,42,0.86)", step >= 3 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#7dd3fc"; c.font = "800 16px Inter, sans-serif"; c.fillText("mRNA Isoform A → Protein A", 350, 434);
          [["E1","#38bdf8"],["E2","#10b981"],["E3","#a78bfa"],["E4","#f59e0b"]].forEach(([lbl,col], i) => {
            PD.roundRect(c, 136 + i * 110, 456, 102, 48, 10, col + "44", col, 2);
            c.fillStyle = "#fff"; c.font = "800 14px Inter, sans-serif"; c.fillText(lbl, 187 + i * 110, 485);
          });

          // Isoform B: Exon 1 + 2 + 4 (skips Exon 3!)
          PD.roundRect(c, 670, 400, 520, 146, 20, "rgba(15,23,42,0.86)", step >= 3 ? "#a78bfa" : "rgba(148,163,184,0.22)", 2.2);
          c.fillStyle = "#d8b4fe"; c.font = "800 16px Inter, sans-serif"; c.fillText("mRNA Isoform B → Protein B", 930, 434);
          [["E1","#38bdf8"],["E2","#10b981"],["E4","#f59e0b"]].forEach(([lbl,col], i) => {
            PD.roundRect(c, 765 + i * 118, 456, 108, 48, 10, col + "44", col, 2);
            c.fillStyle = "#fff"; c.font = "800 14px Inter, sans-serif"; c.fillText(lbl, 819 + i * 118, 485);
          });
          c.fillStyle = "#94a3b8"; c.font = "500 12.5px Inter, sans-serif"; c.fillText("(Skips Exon 3 — different function!)", 930, 528);
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Ribosome (E · P · A)",
        title: "Translation Cycle Across Ribosome E, P & A Sites",
        narration: [
          "Translation decodes messenger RNA on the ribosome, which contains three functional pockets: the E exit site, the P peptidyl site, and the A aminoacyl site.",
          "Step one: initiator methionine tRNA starts in the P site while the next charged tRNA arrives at the A site matching the next mRNA codon.",
          "Step two: methionine transfers from the P site and forms a peptide bond with the amino acid in the A site, lengthening the growing polypeptide chain.",
          "Step three and four: the ribosome shifts forward so the empty tRNA moves to the E site and exits, while the dipeptide-bearing tRNA shifts into the P site ready for the next codon."
        ],
        notes: [
          "mRNA is read 5′ → 3′; protein is built N-terminus (Met) → C-terminus.",
          "Initiator Met-tRNA enters the P site; subsequent charged tRNAs enter the A site.",
          "Peptide bond links amino acid in P site to the new amino acid in A site.",
          "Translocation shifts tRNAs: A → P → E (uncharged tRNA leaves from E site)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Ribosome Sites:  E (Exit)   ←   P (Peptidyl)   ←   A (Aminoacyl Arrival)", "#153a43");
          const step = PD.stepOf(p, 4);
          // mRNA strand
          PD.roundRect(c, 130, 446, 1020, 44, 22, "rgba(16,185,129,0.22)", "#34d399", 2.5);
          const codons = ["AUG","GCU","UUC","GGA","CAA","UAA"];
          c.textAlign = "center";
          codons.forEach((cd, i) => {
            c.fillStyle = "#a7f3d0"; c.font = "800 18px ui-monospace, monospace";
            c.fillText(cd, 270 + i * 150, 474);
          });
          // Ribosome body
          const rx = 640;
          PD.roundRect(c, 340, 210, 600, 250, 68, "rgba(30,41,59,0.9)", "#64748b", 3);
          PD.roundRect(c, 380, 250, 152, 180, 24, step === 3 ? "rgba(244,63,94,0.25)" : "rgba(15,23,42,0.75)", step === 3 ? "#fb7185" : "#475569", 2.2);
          PD.roundRect(c, 564, 250, 152, 180, 24, step === 0 || step === 2 ? "rgba(56,189,248,0.22)" : "rgba(15,23,42,0.75)", "#38bdf8", 2.2);
          PD.roundRect(c, 748, 250, 152, 180, 24, step === 1 ? "rgba(168,85,247,0.22)" : "rgba(15,23,42,0.75)", "#a78bfa", 2.2);
          c.fillStyle = "#fda4af"; c.font = "900 22px Inter, sans-serif"; c.fillText("E", 456, 286);
          c.fillStyle = "#7dd3fc"; c.fillText("P", 640, 286);
          c.fillStyle = "#d8b4fe"; c.fillText("A", 824, 286);
          c.font = "600 12px Inter, sans-serif";
          c.fillStyle = "#cbd5e1";
          c.fillText("Exit Site", 456, 412); c.fillText("Growing Chain", 640, 412); c.fillText("New tRNA In", 824, 412);

          // Growing amino acid beads
          const chainX = step === 2 ? 824 : 640;
          const colors = ["#fbbf24","#38bdf8","#a78bfa","#34d399"];
          colors.forEach((col, i) => {
            PD.circle(c, chainX + (i % 2 ? 12 : -12), 346 - i * 32, 16, col, "#fff", 1.5);
            c.fillStyle = "#0f172a"; c.font = "800 9.5px Inter, sans-serif";
            c.fillText(["Met","Ala","Phe","Gly"][i], chainX + (i % 2 ? 12 : -12), 350 - i * 32);
          });
          // Exiting tRNA animation
          if (step === 3) {
            const ex = 456 - ((t * 50) % 120);
            PD.roundRect(c, ex - 22, 310, 44, 58, 12, "rgba(244,63,94,0.25)", "#fb7185", 2);
            c.fillStyle = "#fecdd3"; c.font = "700 11px Inter, sans-serif"; c.fillText("Empty", ex, 344);
          }
          // Step banner
          const sTxt = ["1. Met-tRNA sits in P site", "2. Charged tRNA enters A site", "3. Peptide bond links chain (P→A)", "4. Shift: A→P→E, empty tRNA exits"];
          PD.badge(c, 640, 540, sTxt[step], "#38bdf8", "rgba(56,189,248,0.16)");
          c.textAlign = "left";
        }
      },
      {
        id: 6,
        shortTitle: "Genetic Code & RNAi",
        title: "Codons, Start/Stop Signals & Regulatory RNAs",
        narration: [
          "Four RNA nucleotides combine in triplets called codons to encode twenty different amino acids across sixty-four total combinations.",
          "Sixty-one codons specify amino acids, including AUG, the universal start codon that encodes methionine.",
          "Three stop codons mark the end of translation so the completed protein releases from the ribosome.",
          "Cells also deploy small regulatory RNAs—microRNA and small interfering RNA—to fine-tune which messenger RNAs get translated or degraded."
        ],
        notes: [
          "64 total triplet codons = 61 coding codons + 3 STOP codons.",
          "Start codon: AUG (codes for Methionine, N-terminus).",
          "Stop codons: UAA, UAG, UGA (end translation; do not code amino acids).",
          "Small regulatory RNAs: miRNA & siRNA regulate gene expression post-transcriptionally."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "64 Total Codons  =  61 Amino Acid Codons (incl. AUG)  +  3 Stop Codons", "#29225c");
          const step = PD.stepOf(p, 4);
          const cards = [
            { x: 64,  y: 195, w: 360, h: 205, title: "61 Coding Codons", big: "61", sub: "Specify 20 amino acids\n(Degenerate / redundant code)", col: "#38bdf8", act: step <= 1 },
            { x: 460, y: 195, w: 360, h: 205, title: "Start Codon", big: "AUG", sub: "Signals start of translation\nAlways encodes Methionine (Met)", col: "#10b981", act: step === 1 },
            { x: 856, y: 195, w: 360, h: 205, title: "3 Stop Codons", big: "3", sub: "UAA  •  UAG  •  UGA\nTerminate protein synthesis", col: "#fb7185", act: step === 2 }
          ];
          cards.forEach(cd => {
            PD.roundRect(c, cd.x, cd.y, cd.w, cd.h, 22, "rgba(15,23,42,0.85)", cd.act ? cd.col : "rgba(148,163,184,0.22)", cd.act ? 3 : 1.5);
            c.textAlign = "center";
            c.fillStyle = cd.col; c.font = "800 16px Inter, sans-serif"; c.fillText(cd.title, cd.x + cd.w / 2, cd.y + 38);
            c.fillStyle = "#f8fafc"; c.font = "900 54px Inter, sans-serif"; c.fillText(cd.big, cd.x + cd.w / 2, cd.y + 108);
            c.fillStyle = "#cbd5e1"; c.font = "500 13.5px Inter, sans-serif";
            cd.sub.split("\n").forEach((ln, li) => c.fillText(ln, cd.x + cd.w / 2, cd.y + 148 + li * 22));
          });

          PD.roundRect(c, 64, 434, 1152, 140, 22, "rgba(15,23,42,0.85)", step === 3 ? "#a78bfa" : "rgba(148,163,184,0.22)", step === 3 ? 2.6 : 1.5);
          c.fillStyle = "#d8b4fe"; c.font = "800 18px Inter, sans-serif"; c.fillText("Small Regulatory RNAs: siRNA & miRNA", 640, 470);
          PD.badge(c, 270, 520, "Target mRNA (complementary)", "#38bdf8", "rgba(56,189,248,0.16)");
          PD.arrow(c, 420, 520, 488, 520, "#a78bfa", 3);
          PD.badge(c, 635, 520, "siRNA / miRNA Binds", "#c084fc", "rgba(168,85,247,0.18)");
          PD.arrow(c, 782, 520, 850, 520, "#fb7185", 3);
          PD.badge(c, 1005, 520, "Degraded / Gene Silenced", "#fda4af", "rgba(244,63,94,0.18)");
          c.textAlign = "left";
        }
      }
    ]
  };
})();
