// PharmaDojo — BUE Pharmacy Year 1 (IBS 1) Question Banks & Diagrams
    function shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    // 2. LECTURE METADATA
    // =========================================================================
    const LECTURES = [
      { id: 1, code: "Lecture 1", title: "Cell Biology, Homeostasis & Body Fluids", prof: "Assoc. Prof. Eman Ramadan" },
      { id: 2, code: "Lecture 2", title: "Cell Injury, Cell Death & Adaptations", prof: "Assoc. Prof. Eman Ramadan" },
      { id: 3, code: "Lecture 3", title: "The Central Dogma, DNA/RNA & Transcription", prof: "Assoc. Prof. Eman Ramadan" },
      { id: 4, code: "Lecture 4", title: "Epigenetics, Human Genome, Cell Cycle & Mutations", prof: "Assoc. Prof. Eman Ramadan" },
      { id: 5, code: "Lectures 5 & 6", title: "Pathophysiology of Cancer & Tumour Biology", prof: "Assoc. Prof. Eman Ramadan & Dr. Yasmeen M. Attia" },
      { id: 7, code: "Lecture 7", title: "Nerve Physiology & Action Potentials", prof: "Dr. Ienass Mohamed Bahaa El-Dein" },
      { id: 8, code: "Lecture 8", title: "Muscle Physiology & Contraction", prof: "Dr. Ienass Mohamed Bahaa El-Dein" },
      { id: 9, code: "Lecture 9", title: "Central & Peripheral Nervous System", prof: "Dr. Ienass Mohamed Bahaa El-Dein" },
      { id: 10, code: "Lecture 10", title: "Autonomic Nervous System", prof: "Dr. Ienass Mohamed Bahaa El-Dein" },
      { id: 11, code: "Lecture 11", title: "Anatomy — Terminology, Body Plan, Bones & Muscles", prof: "Ass Prof. Eman Ramadan / Dr. Ienass Bahaa" },
      { id: 12, code: "Lecture 12", title: "Medical Terminology", prof: "Dr. Ienass Bahaa" }
    ];

    const REVISION_LECTURES = [
      { id: "rev-1", code: "Revision Lecture 1", title: "Cell Structure, Membrane Transport, Organelles, Homeostasis & Body Fluids", prof: "Assoc. Prof. Eman Ramadan (Slides 2–31)" },
      { id: "rev-2", code: "Revision Lecture 2", title: "Cell Injury, Mechanisms, Adaptations, Dysplasia & Cell Death", prof: "Assoc. Prof. Eman Ramadan (Slides 32–45)" },
      { id: "rev-3", code: "Revision Lecture 3", title: "Central Dogma, DNA/RNA Structure, Transcription & Translation", prof: "Assoc. Prof. Eman Ramadan (Slides 46–61)" },
      { id: "rev-4", code: "Revision Lecture 4", title: "Chromatin, Histones, Epigenetics, Cell Cycle, Meiosis & Point Mutations", prof: "Assoc. Prof. Eman Ramadan (Slides 62–77)" },
      { id: "rev-5", code: "Revision Lectures 5 & 6", title: "Pathophysiology of Cancer, Regulatory Genes & Hallmarks", prof: "Assoc. Prof. Eman Ramadan (Slides 78–103)" },
      { id: "rev-7", code: "Revision Lecture 7", title: "Nerve Physiology, Membrane Potentials & Action Potentials", prof: "Dr. Ienass Mohamed Bahaa El-Dein (Final Rev ~Slides 2–22)" },
      { id: "rev-8", code: "Revision Lecture 8", title: "Muscle Physiology, Neuromuscular Junction, Sarcomere & Cross-Bridge Cycle", prof: "Dr. Ienass Mohamed Bahaa El-Dein (Final Rev ~Slides 23–39)" },
      { id: "rev-9", code: "Revision Lecture 9", title: "Central & Peripheral Nervous System, Pain, Reflexes & Motor Neurons", prof: "Dr. Ienass Mohamed Bahaa El-Dein (Final Rev ~Slides 40–69)" },
      { id: "rev-10", code: "Revision Lecture 10", title: "Autonomic Nervous System, Ganglia, Receptors & Drugs", prof: "Dr. Ienass Mohamed Bahaa El-Dein (Final Rev ~Slides 70–90)" },
      { id: "rev-11", code: "Revision Lecture 11", title: "Anatomy — Terminology, Body Plan, Bones, Muscles & Joints", prof: "Ass Prof. Eman Ramadan / Dr. Ienass Bahaa (Final Rev ~Slides 91–107)" },
      { id: "rev-12", code: "Revision Lecture 12", title: "Medical Terminology — Word Parts, Systems & Clinical Terms", prof: "Dr. Ienass Bahaa (Final Rev ~Slides 108–111)" }
    ];

    // =========================================================================
    // 3. QUESTION BANKS (IBS 1–12 & IBS REVISION 1–12 — NO ANSWER GIVEAWAYS)
    // =========================================================================
    const QUESTIONS = [];
    function addLecBatch(lecId, mcqs, matchCount, shorts, longs) {
      let c = 1;
      mcqs.forEach(m => QUESTIONS.push({ id: `L${lecId}-Q${c++}`, lec: lecId, type: "mcq", pts: 1, prompt: m[0], options: m[1], answer: m[2], explanation: m[3] }));
      for (let i = 0; i < matchCount; i++) {
        QUESTIONS.push({ id: `L${lecId}-Q${c++}`, lec: lecId, type: "tf", pts: 1, prompt: "", answer: true, explanation: "" });
      }
      shorts.forEach(s => QUESTIONS.push({ id: `L${lecId}-Q${c++}`, lec: lecId, type: "short", pts: 3, prompt: s[0], modelAnswer: s[1], rubric: s[2].map(r => ({ label: r[0], keys: r[1] })) }));
      longs.forEach(l => QUESTIONS.push({ id: `L${lecId}-Q${c++}`, lec: lecId, type: "long", pts: 5, prompt: l[0], modelAnswer: l[1], rubric: l[2].map(r => ({ label: r[0], keys: r[1] })) }));
    }

    // --- LECTURE 1 ---
    addLecBatch(1, [
      ["The cell is best described as:", ["The smallest tissue in the body", "The functional and structural unit of life", "A group of organs", "A type of macromolecule"], 1, "The cell is the basic structural and functional unit of life."],
      ["Which tissue type is specialized for impulse production and transmission?", ["Muscle", "Connective", "Nervous", "Epithelial"], 2, "Nervous tissue generates and transmits electrical impulses."],
      ["An organ is composed of:", ["Similar cells only", "Two or more tissues performing a common function", "Two or more organ systems", "Macromolecules only"], 1, "An organ combines two or more tissue types for a common function."],
      ["Which organisms contain prokaryotic cells?", ["Animals and fungi", "Plants and protists", "Bacteria and archaea", "Fungi and protists"], 2, "Prokaryotes include bacteria and archaea; eukaryotes include animals, plants, fungi, and protists."],
      ["The main structural components of the plasma membrane are:", ["DNA, RNA and proteins", "Lipids, proteins and carbohydrates", "Glycogen, proteins and DNA", "Cholesterol, DNA and RNA"], 1, "Plasma membrane: phospholipid bilayer (+ cholesterol), proteins, and carbohydrates."],
      ["In a phospholipid bilayer, the hydrophilic heads are oriented:", ["Toward the interior hydrophobic core", "Away from polar water molecules", "Toward aqueous extracellular fluid and intracellular fluid environments", "Between the inner fatty acid tails"], 2, "Polar phosphate heads face aqueous extracellular fluid and intracellular fluid environments."],
      ["The glycocalyx contributes mainly to:", ["ATP production", "Cell recognition and protection", "Protein synthesis in ribosomes", "DNA replication"], 1, "The glycocalyx mediates cell recognition (major histocompatibility complex, ABO), extracellular matrix attachment, and protection."],
      ["Which process moves small uncharged molecules down their concentration gradient without cellular energy?", ["Active transport", "Simple diffusion", "Endocytosis", "Exocytosis"], 1, "Simple diffusion moves O2, CO2, H2O, and steroids down gradient without ATP."],
      ["Osmosis is specifically the diffusion of:", ["Proteins", "Lipids", "Water", "ATP"], 2, "Osmosis moves water passively from low solute to high solute concentration."],
      ["Facilitated diffusion requires:", ["ATP hydrolysis", "Protein channels or carriers", "Vesicle formation", "Lysosomal enzymes"], 1, "Channel and carrier proteins move polar/charged solutes down their gradient."],
      ["The sodium-potassium pump normally transports:", ["2 Na+ out and 3 K+ in", "3 Na+ out and 2 K+ in", "3 Na+ in and 2 K+ out", "Equal Na+ and K+ both ways"], 1, "ATP-driven Na+/K+ pump exports 3 Na+ and imports 2 K+."],
      ["Which process involves fusion of transport vesicles with the plasma membrane to release insulin or dopamine?", ["Phagocytosis", "Pinocytosis", "Exocytosis", "Simple diffusion"], 2, "Exocytosis secretes insulin, pancreatic enzymes, and dopamine."],
      ["Which organelle is the powerhouse of the cell for ATP production?", ["Golgi complex", "Lysosome", "Mitochondrion", "Ribosome"], 2, "Mitochondria generate ATP and are abundant in hepatocytes."],
      ["Lysosomes contain:", ["Hydrolytic enzymes", "DNA polymerases", "Respiratory cytochromes", "Structural tubulins"], 0, "Lysosomes are Golgi-derived vesicles filled with hydrolytic enzymes."],
      ["Which cytoskeletal component consists of tubulin?", ["Microfilaments", "Intermediate filaments", "Microtubules", "Collagen fibers"], 2, "Microtubules (25 nm) are composed of alpha- and beta-tubulin."],
      ["Rough endoplasmic reticulum is mainly associated with:", ["Secretory protein synthesis", "ATP synthesis", "DNA storage", "Phagocytosis"], 0, "Rough endoplasmic reticulum is studded with polyribosomes for secretory protein synthesis and folding."],
      ["The Golgi apparatus mainly:", ["Generates cellular ATP via cristae", "Modifies, sorts and packages macromolecules", "Stores and releases ionic calcium", "Digests phagocytosed bacteria directly"], 1, "The Golgi complex modifies, sorts, and packages macromolecules."],
      ["Most homeostatic control systems act through:", ["Positive feedback", "Negative feedback", "Feed-forward anticipation", "Direct endocrine override"], 1, "Negative feedback opposes the initial change to maintain stability."],
      ["Which is an example of positive feedback?", ["Blood glucose regulation", "Blood pressure regulation", "Childbirth contractions", "Body temperature control"], 2, "Oxytocin intensifies uterine contractions during childbirth until delivery."],
      ["The most abundant cations in extracellular fluid and intracellular fluid respectively are:", ["K+ in extracellular fluid; Na+ in intracellular fluid", "Na+ in extracellular fluid; K+ in intracellular fluid", "Ca2+ in extracellular fluid; Cl- in intracellular fluid", "Mg2+ in extracellular fluid; Na+ in intracellular fluid"], 1, "Extracellular fluid is rich in Na+/Cl-; Intracellular fluid is rich in K+, proteins, and phosphates."]
    ], 7, [
      ["Distinguish Passive Transport from Active Transport, giving two examples of each.", "Passive transport moves substances down their concentration gradient without ATP (simple diffusion, osmosis, facilitated diffusion). Active transport requires ATP to move substances against their gradient or in bulk (Na+/K+ pump, endocytosis, exocytosis).", [["Passive: down gradient, no ATP", ["down", "no energy", "no atp", "diffusion", "osmosis", "facilitated"]], ["Active: against gradient/bulk, uses ATP", ["against", "atp", "energy", "pump", "endocytosis", "exocytosis"]]]],
      ["Compare Intracellular Fluid and Extracellular Fluid in volume share and major ions.", "Body fluids are ~70% of body weight. Intracellular fluid (55% of total body water, inside cells) has K+ as its major cation and proteins/phosphates as anions. Extracellular fluid (45% of total body water: ~80% interstitial fluid, ~20% plasma) has Na+ as its major cation and Cl- as its major anion.", [["Intracellular fluid 55%, K+, proteins/phosphates", ["55", "k+", "potassium", "protein", "phosphate"]], ["Extracellular fluid 45%, Na+, Cl-", ["45", "na+", "sodium", "cl-", "chloride", "interstitial", "plasma"]]]],
      ["Explain the difference between Local (intrinsic) and Systemic (extrinsic) homeostatic controls with one example each.", "Local (intrinsic) controls are built into a specific organ (e.g., low O2 in skeletal muscle causes local vasodilation). Systemic (extrinsic) controls involve neural/endocrine regulation outside the organ (e.g., hypothalamus detecting temperature and controlling skin vessels and sweat glands).", [["Intrinsic: inside organ (e.g., muscle vasodilation)", ["intrinsic", "local", "vasodilation", "muscle"]], ["Extrinsic: neural/endocrine (e.g., hypothalamus/temp)", ["extrinsic", "systemic", "hypothalamus", "temperature", "neural", "endocrine"]]]]
    ], [
      ["Describe the structure of the Plasma Membrane (lipids, proteins, carbohydrates) and explain Endocytosis vs. Exocytosis.", "The plasma membrane has a phospholipid bilayer (polar hydrophilic heads, nonpolar hydrophobic tails) stabilized by cholesterol, integral proteins (channels/receptors) and peripheral proteins (signaling/cytoskeleton anchoring), plus carbohydrates forming the glycocalyx (recognition/protection). Endocytosis takes in bulk material via vesicles (phagocytosis for solids, pinocytosis for fluids, receptor-mediated for hormones); Exocytosis fuses secretory vesicles with the membrane to release enzymes, insulin, or neurotransmitters.", [["Lipid bilayer + cholesterol, integral/peripheral proteins, glycocalyx", ["phospholipid", "cholesterol", "integral", "peripheral", "glycocalyx"]], ["Endocytosis (3 types) & Exocytosis", ["phagocytosis", "pinocytosis", "receptor", "exocytosis"]]]]
    ]);

    // --- LECTURE 2 ---
    addLecBatch(2, [
      ["Cellular homeostasis is best described as:", ["A permanent state with no variation", "Maintaining the intracellular environment within narrow limits", "Complete absence of cellular stress", "Irreversible cell injury"], 1, "Homeostasis maintains intracellular parameters within a narrow physiological range."],
      ["A patient develops cellular injury due to inadequate blood flow. Which initiating cause is this?", ["Ischemia", "Genetic defect", "Nutritional excess", "Immunological reaction"], 0, "Ischemia = blood flow deficiency; hypoxia = oxygen deficiency."],
      ["How long can skeletal muscle vs. cardiac muscle tolerate ischemia?", ["20 minutes vs. 2 hours", "2 hours vs. 20 minutes", "Both 5 minutes", "Both 24 hours"], 1, "Skeletal muscle tolerates ~2 hours; cardiac muscle tolerates ~20 minutes."],
      ["ATP depletion directly causes failure of which energy-dependent membrane function?", ["Simple passive diffusion", "Sodium-potassium pump activity", "Facilitated carrier diffusion", "Osmotic water equilibration"], 1, "Loss of ATP halts Na+/K+-ATPase and Na+/Ca2+ exchange, causing swelling."],
      ["Loss of ATP promotes anaerobic metabolism, resulting in accumulation of:", ["Lactic acid and inorganic phosphates", "Glycogen and bicarbonate ions", "Molecular oxygen and potassium", "Pyruvate and alkaline buffers"], 0, "Anaerobic glycolysis lowers intracellular pH via lactic acid and inorganic phosphates."],
      ["Increased cytosolic calcium activates which combination of destructive enzymes?", ["Phospholipases, proteases, ATPases, and endonucleases", "Polymerases, ligases, helicases, and primases", "Catalases, dismutases, peroxidases, and transferases", "Kinases, synthases, carboxylases, and isomerases"], 0, "Cytosolic Ca2+ overload activates phospholipases, proteases, ATPases, and endonucleases."],
      ["Free radicals are chemically unstable species characterized by:", ["A single unpaired electron in an outer orbital", "A completely filled outer valence shell", "Two paired protons in the atomic nucleus", "An excess covalent phosphate backbone"], 0, "An unpaired outer electron makes free radicals highly reactive."],
      ["Which system neutralizes free radicals?", ["Superoxide dismutase, glutathione, Catalase, and Vitamins E, A, C", "Phospholipase, Protease, ATPase, and Endonuclease", "Actin, Tubulin, Keratin, and Desmin", "Myosin, Troponin, Tropomyosin, and Dystrophin"], 0, "Antioxidant enzymes (superoxide dismutase, glutathione, catalase) and vitamins E, A, C neutralize reactive oxygen species."],
      ["Which adaptation is characterized by an increase in cell SIZE?", ["Atrophy", "Hypertrophy", "Hyperplasia", "Metaplasia"], 1, "Hypertrophy increases cell size in response to higher workload."],
      ["Which adaptation involves an increase in the NUMBER of cells through increased mitosis?", ["Atrophy", "Hypertrophy", "Hyperplasia", "Dysplasia"], 2, "Hyperplasia increases cell number via mitosis."],
      ["Why is hypertrophy particularly important in cardiac and skeletal muscle cells?", ["They cannot adapt by increasing cell numbers through mitosis", "They always undergo metaplasia", "They have no mitochondria", "They cannot change protein content"], 0, "Cardiac and skeletal muscle cells are non-mitotic and adapt by enlarging."],
      ["Prolonged bed rest causing reduced skeletal muscle mass and tone is an example of:", ["Hyperplasia", "Hypertrophy", "Atrophy", "Metaplasia"], 2, "Disuse and denervation trigger skeletal muscle atrophy."],
      ["Replacement of normal ciliated columnar airway cells by stratified squamous cells in smokers is:", ["Physiologic hypertrophy", "Pathologic metaplasia", "Atrophy", "Apoptosis"], 1, "Chronic irritation drives pathologic metaplasia in respiratory epithelium."],
      ["A tissue shows abnormal cell size, shape, and appearance after chronic irritation; not yet cancerous. This is:", ["Dysplasia", "Atrophy", "Physiologic hyperplasia", "Necrosis"], 0, "Dysplasia is disordered growth due to chronic irritation (airway, HPV cervix)."],
      ["Which type of cell death is characterized by cell swelling, organelle rupture, and marked inflammation?", ["Apoptosis", "Necrosis", "Hyperplasia", "Atrophy"], 1, "Necrosis is always pathological with swelling, rupture, and acute inflammation."],
      ["A cell undergoing programmed death shrinks and is engulfed by neighboring cells without inflammation. This is:", ["Necrosis", "Apoptosis", "Metaplasia", "Dysplasia"], 1, "Apoptosis is orderly, programmed cell death without inflammation."],
      ["A dead cell shows a nucleus shrunk into a dense basophilic mass. Which nuclear change is this?", ["Karyolysis", "Karyorrhexis", "Pyknosis", "Metaplasia"], 2, "Pyknosis = shrinkage; Karyorrhexis = fragmentation; Karyolysis = dissolution."],
      ["Which nuclear change describes chromatin dissolution by lysosomal DNAases and RNAases?", ["Pyknosis", "Karyorrhexis", "Karyolysis", "Hyperplasia"], 2, "Karyolysis is nuclear fading by hydrolytic enzymes."]
    ], 7, [
      ["Distinguish Necrosis from Apoptosis in terms of cause, cell morphology, and inflammatory response.", "Necrosis is always pathological (prolonged hypoxia, toxins, membrane rupture), characterized by cell swelling, organelle rupture, and marked acute inflammation damaging nearby cells. Apoptosis is mainly physiological (active, programmed cell death), characterized by cell shrinkage, orderly disintegration, and engulfment by neighboring cells with NO inflammation.", [["Necrosis: pathological, swelling, rupture, inflammation", ["pathological", "swelling", "rupture", "inflammation"]], ["Apoptosis: programmed, shrinkage, no inflammation", ["programmed", "shrink", "engulf", "no inflammation"]]]],
      ["Define the three nuclear changes of dead cells: Pyknosis, Karyorrhexis, and Karyolysis.", "Pyknosis: nucleus shrinks into a dense basophilic mass with an irregular outline. Karyorrhexis: pyknotic nucleus ruptures and breaks into scattered fragments. Karyolysis: hydrolytic enzymes (DNAases/RNAases from lysosomes) dissolve the chromatin causing nuclear fading.", [["Pyknosis = shrinkage/dense mass", ["pyknosis", "shrink", "dense"]], ["Karyorrhexis = fragmentation", ["karyorrhexis", "fragment", "break"]], ["Karyolysis = dissolution/fading", ["karyolysis", "dissolv", "fad"]]]],
      ["Explain why Pathologic Metaplasia in the respiratory tract is harmful and how it relates to Dysplasia.", "Stratified squamous cells replace ciliated columnar cells in chronic smokers; they lack cilia and mucus secretion, losing airway clearance of dirt, microbes, and toxins. Continued irritation can progress to dysplasia (abnormal size/shape/appearance) and eventually cancer.", [["Squamous replaces ciliated columnar; loses mucus & cilia", ["squamous", "columnar", "mucus", "cilia"]], ["Continued irritation → dysplasia → cancer", ["dysplasia", "cancer", "irritation"]]]]
    ], [
      ["Explain the major biochemical mechanisms of Cell Injury (ATP depletion, mitochondrial permeability transition, Ca2+ overload, reactive oxygen species).", "ATP depletion halts Na+/K+ pump (swelling, blebs), switches to anaerobic glycolysis (lactic acid, ↓pH), and detaches ribosomes. Mitochondrial permeability transition drops ATP and releases cytochrome c (apoptosis). Increased cytosolic Ca2+ activates ATPases, phospholipases, proteases, and endonucleases. Reactive oxygen species damage lipids, proteins, and DNA. Severe irreversible injury causes necrosis or apoptosis.", [["ATP depletion (pump, lactic acid/pH, ribosomes)", ["atp", "pump", "lactic", "ribosom"]], ["Mitochondrial permeability transition/cytochrome c & Ca2+ enzymes", ["cytochrome", "phospholipase", "protease", "endonuclease"]], ["Reactive oxygen species & Necrosis/Apoptosis", ["ros", "necrosis", "apoptosis"]]]]
    ]);

    // --- LECTURE 3 ---
    addLecBatch(3, [
      ["Which sequence best represents the central flow of genetic information?", ["DNA → RNA → protein", "RNA → DNA → protein", "Protein → RNA → DNA", "DNA → protein → RNA"], 0, "DNA is transcribed to RNA, then translated into protein."],
      ["Who first proposed the double-helix model of DNA in 1953?", ["Meselson and Stahl", "Watson and Crick", "Walter Flemming", "Gregor Mendel"], 1, "Watson and Crick published the double-helix model in Nature (1953)."],
      ["Which feature distinguishes RNA from DNA?", ["RNA contains uracil and ribose", "RNA is always double-stranded", "RNA contains thymine", "RNA lacks phosphate groups"], 0, "RNA uses ribose (2'-OH) and uracil (U) instead of deoxyribose and thymine (T)."],
      ["A DNA strand is 5'-ATTGC-3'. What is its complementary strand?", ["3'-TAACG-5'", "5'-TAACG-3'", "3'-UAACG-5'", "5'-GUCAA-3'"], 0, "DNA strands are antiparallel and complementary (A–T, G–C)."],
      ["Which bond forms the covalent backbone linkage between adjacent nucleotides?", ["Hydrogen bond", "Phosphodiester bond", "Peptide bond", "Glycosidic bond"], 1, "Phosphodiester bonds link the 3'-C of one sugar to the 5'-C of the next."],
      ["How many hydrogen bonds connect G with C vs. A with T in DNA?", ["G–C: 2; A–T: 3", "G–C: 3; A–T: 2", "Both 2", "Both 4"], 1, "G–C pairs share 3 H-bonds; A–T pairs share 2."],
      ["The two DNA strands are described as antiparallel because they:", ["Contain different sugars", "Run in opposite 5' → 3' directions", "Use different bases", "Have different lengths"], 1, "One strand runs 5'→3' while its partner runs 3'→5'."],
      ["Which DNA strand is directly used as the template for RNA synthesis?", ["Coding (sense) strand", "Template (antisense) strand", "Methylated promoter strand", "Non-transcribed lagging strand"], 1, "RNA polymerase reads the template strand to synthesize complementary RNA."],
      ["RNA polymerase initially recognizes a gene at its:", ["Promoter", "Intron", "Stop codon", "Poly(A) tail"], 0, "The promoter signals where RNA polymerase binds and starts transcription."],
      ["During transcription, RNA is synthesized in which direction?", ["3' → 5'", "5' → 3'", "N → C", "C → N"], 1, "RNA polymerase elongates RNA in the 5' → 3' direction."],
      ["Which event is part of eukaryotic pre-mRNA processing?", ["DNA replication", "Capping, poly-A tailing & splicing", "Chromosome duplication", "Peptide bond formation"], 1, "Pre-mRNA gains a 5' cap, 3' poly-A tail, and has introns spliced out."],
      ["Introns are generally:", ["Removed during RNA splicing", "Translated into amino acids", "Always retained in mature mRNA", "Promoter sequences"], 0, "Non-coding introns are spliced out; exons are joined."],
      ["Alternative splicing allows:", ["One gene to yield multiple proteins", "DNA to become RNA without transcription", "Ribosomes to replicate DNA", "All introns to become proteins"], 0, "Differential exon joining produces multiple protein isoforms from one gene."],
      ["Which of the following does NOT take part in gene expression?", ["Replication", "Transcription", "RNA processing", "Translation"], 0, "Replication duplicates DNA; gene expression is transcription, processing, and translation."],
      ["During translation, initiator Met-tRNA starts in the ___ site and the next tRNA enters the ___ site.", ["A; E", "P; A", "E; P", "A; P"], 1, "Met-tRNA starts in P (peptidyl); incoming tRNAs enter A (aminoacyl) and exit via E."],
      ["How many codons code for amino acids vs. act as STOP codons?", ["64 amino acids; 0 stop", "61 amino acids; 3 stop", "20 amino acids; 3 stop", "60 amino acids; 4 stop"], 1, "61 sense codons (including AUG) + 3 stop codons (UAA, UAG, UGA)."],
      ["Which RNA type is made in the nucleolus and assembles amino acids at the ribosome?", ["mRNA", "rRNA", "tRNA", "siRNA"], 1, "rRNA forms the ribosome and catalyzes polypeptide assembly."],
      ["Which RNA type transports specific amino acids to the ribosome?", ["mRNA", "rRNA", "tRNA", "miRNA"], 2, "tRNA delivers amino acids matching mRNA codons."]
    ], 6, [
      ["Compare DNA and RNA on three chemical/structural differences.", "1. Sugar: DNA has 2-deoxyribose (no 2'-OH); RNA has ribose (has 2'-OH). 2. Bases: DNA uses Thymine (T); RNA uses Uracil (U). 3. Strands: DNA is double-stranded antiparallel helix; RNA is typically single-stranded.", [["Deoxyribose vs Ribose (2'-OH)", ["deoxyribose", "ribose", "2'"]], ["Thymine vs Uracil", ["thymine", "uracil"]], ["Double-stranded vs Single-stranded", ["double", "single"]]]],
      ["Describe the roles of the A, P, and E sites of the ribosome during translation elongation.", "Initiator Met-tRNA begins in the P (peptidyl) site. The next charged tRNA enters the A (aminoacyl) site. A peptide bond links Met to the new amino acid in the A site. Then the P-site tRNA shifts to the E (exit) site and is released, while the A-site tRNA with the growing peptide shifts to the P site.", [["P site (initiator Met-tRNA)", ["p site", "peptidyl", "met"]], ["A site (incoming tRNA + peptide bond)", ["a site", "aminoacyl", "peptide bond"]], ["E site (exit/release)", ["e site", "exit", "release"]]]],
      ["Explain the functions of the 5' untranslated region, 3' untranslated region, and Alternative Splicing.", "The 5' untranslated region contains a sequence recognized by the ribosome to bind and initiate translation. The 3' untranslated region plays a critical role in translation termination. Alternative splicing removes introns and joins different exon combinations so one gene can code for multiple distinct proteins.", [["5' untranslated region = ribosome binding/initiation", ["5' utr", "ribosome", "initiat"]], ["3' untranslated region = translation termination", ["3' utr", "terminat"]], ["Alternative splicing = 1 gene → multiple proteins", ["splicing", "exon", "multiple"]]]]
    ], [
      ["Outline the Central Dogma including promoter/terminator, mRNA processing, and codon directionality.", "Replication copies DNA→DNA. Transcription (nucleus) uses RNA polymerase binding the promoter on the unwound template strand to synthesize 5'→3' pre-mRNA until the terminator. Processing adds a 5' cap, 3' poly-A tail, untranslated regions, and splices out introns (alternative splicing). Translation (cytoplasmic ribosomes) reads mRNA 5'→3' from AUG (Met, N-terminus) to stop codons (UAA/UAG/UGA, C-terminus) using tRNA and rRNA.", [["Replication & Transcription (nucleus, promoter, terminator)", ["replication", "promoter", "terminator", "rna polymerase"]], ["mRNA processing (cap, poly-A, splicing)", ["cap", "poly", "splicing", "intron"]], ["Translation (ribosome, 5'→3', AUG, stop, tRNA)", ["ribosome", "aug", "stop", "trna"]]]]
    ]);

    // --- LECTURE 4 ---
    addLecBatch(4, [
      ["Approximately how much DNA is packed into a single human diploid cell (~6 µm nucleus)?", ["2 millimeters", "2 meters", "20 centimeters", "6 kilometers"], 1, "6 billion bp × 0.34 nm ≈ 2 meters of DNA per diploid cell."],
      ["What is the main role of chromatin?", ["To package DNA into a compact structure", "To translate mRNA into protein", "To form the cell membrane", "To remove all DNA methylation"], 0, "Chromatin (DNA + histone & non-histone proteins) compacts DNA and prevents tangling."],
      ["Why do histones bind tightly to DNA?", ["Both carry a positive charge", "Positive histones bind negative DNA phosphates", "DNA contains lysine", "Histones are made of nucleotides"], 1, "Lysine/arginine give histones a positive charge that binds negative DNA phosphates."],
      ["Which histones form the octameric core of a nucleosome?", ["H1, H2A, H3, and H5", "H2A, H2B, H3, and H4", "H1A, H1B, H2A, and H2B", "H2A, H3, H4, and H5"], 1, "Two copies each of H2A, H2B, H3, and H4 wrap 146 bp of DNA."],
      ["Which statement best describes an epigenetic change?", ["Altered gene expression without changing DNA sequence", "A permanent change in every DNA base", "Restricted to mitochondrial DNA", "A protein mutation"], 0, "Epigenetics alters gene expression and chromatin state without changing DNA sequence."],
      ["How does DNA methylation at a gene promoter typically affect transcription?", ["Turns the gene OFF", "Turns the gene ON", "Deletes the chromosome", "Causes crossing over"], 0, "Promoter methylation silences transcription; demethylation activates it."],
      ["RNA interference (RNAi) reduces gene expression by targeting:", ["Complementary mRNA for degradation", "Histone proteins for replication", "Chromosomes for assortment", "DNA for translation"], 0, "21–25 nt RNAi fragments tag complementary mRNA for degradation."],
      ["When was the Human Genome Project formally launched and declared complete?", ["1953–1962", "1990–2003", "2005–2015", "1980–1990"], 1, "The HGP ran 1990–2003 (~3 billion bp; ~20,000–25,000 genes)."],
      ["What percentage of the human genome encodes polypeptide amino acid sequences?", ["~50%", "~3%", "~85%", "~99%"], 1, "Only ~3% encodes amino acid sequences; most DNA is repetitive/non-coding."],
      ["Single-base differences occurring every ~1,000 bp (85% of human DNA variation) are called:", ["Histones", "SNPs", "Telomeres", "Exons"], 1, "Single Nucleotide Polymorphisms (SNPs) cause ~85% of human DNA differences."],
      ["On a chromosome, the short arm, constricted point, and long arm are called:", ["q arm, telomere, p arm", "p arm, centromere, q arm", "5' end, intron, 3' end", "Exon, locus, allele"], 1, "p arm = short, centromere = constriction, q arm = long."],
      ["A typical human somatic cell vs. gamete contains how many chromosomes?", ["23 vs. 46", "46 vs. 23", "22 vs. 44", "92 vs. 46"], 1, "Somatic cells are diploid (2n = 46); gametes are haploid (n = 23)."],
      ["During which cell-cycle phase is DNA replicated?", ["G1 phase", "S phase", "G2 phase", "M phase"], 1, "DNA replication happens in S phase of Interphase."],
      ["Which genes drive progression at G1 vs. STOP cell-cycle progression at G2?", ["Tumor suppressor genes at G1; Proto-oncogenes at G2", "Proto-oncogenes at G1; Tumor suppressor genes at G2", "Histones at G1; Cohesins at G2", "DNA repair genes at G1; Telomerases at G2"], 1, "Proto-oncogenes stimulate G1; tumor suppressor genes halt G2."],
      ["Meiosis typically produces:", ["Two diploid daughter cells", "Four haploid daughter cells", "Four diploid daughter cells", "One haploid cell"], 1, "Meiosis undergoes 2 divisions to yield 4 haploid gametes (23 chromosomes each)."],
      ["Which two processes generate genetic diversity during meiosis?", ["Crossing over and independent assortment", "Transcription and translation", "DNA repair and apoptosis", "Mitosis and cytokinesis"], 0, "Crossing over (Meiosis I) and independent assortment (Metaphase I) shuffle alleles."],
      ["A base substitution that does NOT change the encoded amino acid is a:", ["Missense mutation", "Nonsense mutation", "Silent mutation", "Frameshift mutation"], 2, "Code degeneracy lets silent mutations leave the amino acid unchanged."],
      ["Which point mutation introduces a premature STOP codon?", ["Silent", "Missense", "Nonsense", "Synonymous"], 2, "Nonsense mutations convert a sense codon into a STOP codon."]
    ], 6, [
      ["Explain the three major Epigenetic Mechanisms and how they differ from genetic mutations.", "Epigenetics alters gene expression without changing the DNA sequence: (1) DNA methylation (silences CpG promoters) vs. demethylation (activates), (2) Histone modifications (acetylation, methylation, phosphorylation, ubiquitination, sumoylation), and (3) RNA interference (21–25 nt miRNA/siRNA tags complementary mRNA for degradation).", [["DNA methylation, Histone mods, RNAi", ["methylation", "histone", "acetylation", "rnai", "mirna"]], ["No change in DNA base sequence", ["without", "independent", "unchanged", "sequence"]]]],
      ["Summarize the key findings of the Human Genome Project (HGP) and define SNPs.", "Launched 1990, completed 2003. Mapped ~3 billion bp across 23 chromosome pairs with ~20,000–25,000 genes. Only ~3% encodes proteins; individuals differ by <0.2%. Single Nucleotide Polymorphisms (SNPs) occur every ~1,000 bp and account for ~85% of human DNA variation.", [["1990–2003, 3 billion bp, 20k–25k genes, ~3% coding", ["1990", "2003", "3 billion", "20,000", "3%"]], ["SNPs: 1 per 1,000 bp, ~85% of variation", ["snp", "1,000", "1000", "85%"]]]],
      ["Compare Mitosis and Meiosis in cell types, divisions, daughter cells, and genetic diversity.", "Mitosis occurs in somatic cells: 1 division yielding 2 identical diploid (46) daughter cells (P, M, A, T). Meiosis occurs in germ cells (oocytes/spermatocytes): 2 divisions yielding 4 genetically diverse haploid (23) gametes via crossing over and independent assortment.", [["Mitosis: somatic, 1 div, 2 diploid (46)", ["mitosis", "somatic", "2", "diploid", "46"]], ["Meiosis: germ, 2 div, 4 haploid (23), diversity", ["meiosis", "4", "haploid", "23", "crossing over", "independent assortment"]]]]
    ], [
      ["Describe Chromatin packaging, the Cell Cycle, and the three types of Point Mutations.", "DNA (~2 m) is packaged by positively charged histones (lysine/arginine) into nucleosomes (146 bp wrapped around H2A/H2B/H3/H4 octamer). The cell cycle comprises Interphase (G0, G1, S DNA replication, G2) and Mitosis (P, M, A, T). Unrepaired DNA mistakes that escape apoptosis become mutations: Silent (same amino acid), Missense (different amino acid), or Nonsense (premature STOP codon).", [["Chromatin/Nucleosome/Histones", ["chromatin", "histone", "octamer", "146"]], ["Cell cycle (G0, G1, S, G2, Mitosis)", ["interphase", "g0", "g1", "s", "g2", "mitosis"]], ["Silent, Missense, Nonsense", ["silent", "missense", "nonsense", "stop"]]]]
    ]);

    // --- LECTURES 5 & 6 ---
    addLecBatch(5, [
      ["Cancer is best described as:", ["A purely infectious disease", "A genetic disease at the somatic-cell level", "Caused only by inherited mutations", "A normal part of aging"], 1, "Cancer arises from accumulated genetic/epigenetic alterations in somatic cells."],
      ["A germline mutation is one that:", ["Occurs only in a tumor", "Is present in gametes and heritable", "Affects only neighboring tissue", "Always develops after birth"], 1, "Germline mutations sit in egg/sperm and affect all offspring cells."],
      ["What percentage of human cancers are Sporadic vs. Familial vs. Hereditary?", ["70–85%; 10–20%; 5–10%", "5–10%; 70–85%; 10–20%", "10–20%; 5–10%; 70–85%", "50–60%; 25–30%; 15–20%"], 0, "70–85% sporadic, 10–20% familial, 5–10% hereditary."],
      ["Tumors are described as clonal expansions because they:", ["Arise from one ancestral mutated cell", "Always contain only one cell", "Develop without genetic changes", "Consist only of immune cells"], 0, "One transformed cell proliferates and accumulates more mutations."],
      ["What is the correct multistep sequence of carcinogenesis?", ["Normal → CIS → Hyperplasia → Metastasis → Invasive", "Normal → Hyperplasia → CIS → Invasive → Metastasis", "Normal → Invasive → Hyperplasia → CIS → Metastasis", "Normal → Hyperplasia → Invasive → CIS → Metastasis"], 1, "Normal → Hyperplasia → Carcinoma in situ (CIS) → Invasive → Metastasis."],
      ["Which four classes of regulatory genes are principal targets of cancer mutations?", ["Proto-oncogenes, tumor suppressor genes, apoptosis, and DNA repair genes", "Histone, ribosomal, cytoskeletal, and membrane-channel genes", "Glycolytic, lipolytic, secretory, and structural-lipid genes", "Telomere, spliceosome, mitochondrial, and rRNA-processing genes"], 0, "Growth-promoting, growth-inhibiting, apoptosis, and DNA repair genes."],
      ["In the cell-growth analogy, Tumor Suppressor Genes are ___ and DNA repair genes are ___.", ["Oncogenes; Caretakers", "Gatekeepers; Caretakers", "Caretakers; Gatekeepers", "Cyclins; Telomerases"], 1, "Gatekeepers stop abnormal cycling; caretakers repair DNA damage."],
      ["The normal Ras protein functions as a:", ["Cytoplasmic 2nd messenger relaying growth signals", "Nuclear DNA-repair enzyme fixing base mismatches", "Extracellular growth-factor ligand secreted by stroma", "Structural telomere cap preventing chromosome fusion"], 0, "Ras relays signals from bound growth-factor receptors to downstream kinases."],
      ["Where was mutated Ras discovered, and in what fraction of human tumors is it hyperactive?", ["Breast cancer; 5%", "Bladder cancer; ~1/4 of tumors", "Osteosarcoma; 70%", "Colorectal cancer; 75%"], 1, "First human oncogene found in bladder cancer; hyperactive in ~25% of tumors."],
      ["The Rb protein is described as the:", ["Master brake of the cell cycle", "Growth factor", "Telomere-extending enzyme", "Membrane receptor for Ras"], 0, "Rb halts cell cycling; mutated in retinoblastoma & up to 70% osteosarcomas."],
      ["When DNA damage is detected, the p53 protein causes the cell to:", ["Ignore the damage", "Pause the cycle or undergo apoptosis", "Activate telomerase", "Divide faster"], 1, "p53 is mutated in 75% of colorectal cancers and 50% of all tumors."],
      ["The MYC genes encode proteins that function mainly as:", ["Transcription factors", "Telomere DNA sequences", "Cell-adhesion molecules", "Antibodies"], 0, "Myc transcription factors are constantly on in many cancers."],
      ["Overstimulated oncogenes promote cancer by producing excess ___ that interfere with suppressor genes.", ["Histones", "Cyclins", "Hemoglobin", "Phospholipids"], 1, "Excess cyclins disrupt the balance between growth initiation and suppression."],
      ["Which cells are LEAST likely vs. MOST likely to become cancerous based on differentiation?", ["Skin/mucosal cells least; neurons most", "Neurons least; skin/mucosal cells most", "Epithelial cells least; cardiac myocytes most", "Bone marrow cells least; skeletal muscle most"], 1, "Frequently dividing cells accumulate mutations far more readily."],
      ["When normal cells detach from neighboring cells or tissue matrix, they normally initiate:", ["Metastasis", "Apoptosis", "Hyperplasia", "Telomerase secretion"], 1, "Loss of adhesion triggers apoptosis in normal cells."],
      ["Contact inhibition refers to normal cells:", ["Stopping division when crowded by neighbors", "Dividing faster when crowded", "Detaching from tissues", "Activating telomerase"], 0, "Gap junctions and local cues halt proliferation upon crowding."],
      ["Cancer-cell autonomy means cancer cells:", ["Are independent of normal growth controls", "Always stop dividing", "Require contact inhibition", "Cannot produce growth factors"], 0, "Autonomous tumors ignore contact inhibition and growth-stop cues."],
      ["Anaplasia refers to:", ["Loss of differentiation and original function", "Normal specialization", "Telomere shortening", "DNA repair"], 0, "Anaplastic cells look embryonic and may secrete ectopic hormones (antidiuretic hormone/parathyroid hormone)."],
      ["Telomerase helps cancer cells achieve immortality by:", ["Replacing shortened telomere ends", "Blocking DNA replication", "Removing oncogenes", "Creating adhesion molecules"], 0, "Telomerase destroys the telomere-based cell counting clock."]
    ], 6, [
      ["Compare Proto-oncogenes (Ras, Myc) and Tumor Suppressor Genes (Rb, p53) in cancer development.", "Proto-oncogenes become oncogenes when overactivated: Ras (2nd messenger, bladder cancer, ~1/4 tumors) and Myc (transcription factors, excess cyclins). Tumor suppressor genes act as brakes and must be inactivated: Rb (master brake, retinoblastoma & 70% osteosarcoma) and p53 (pause/apoptosis, 75% colorectal & 50% all tumors).", [["Ras & Myc (oncogenes, 1/4 tumors, transcription factors)", ["ras", "myc", "1/4", "transcription", "oncogene"]], ["Rb (master brake, 70%) & p53 (apoptosis, 50%)", ["rb", "master brake", "70", "p53", "apoptosis", "50"]]]],
      ["Explain how Cancer Cells achieve Autonomy (4 mechanisms) and why they are often in S and M stages.", "Cancer cells achieve Autonomy by: (1) losing inhibitory receptors, (2) failing to activate inhibitory 2nd messengers, (3) overproducing growth-stimulatory receptors, or (4) producing their own growth factors. They spend little time in G stages and are frequently in S and M stages, guiding treatment selection.", [["Autonomy mechanisms", ["autonomy", "receptor", "growth factor", "contact inhibition"]], ["Frequently in S & M stages (treatment)", ["s stage", "m stage", "treatment"]]]],
      ["Explain Anaplasia and Loss of the Cell Clock (Telomerase) in malignant tumors.", "Anaplasia is structural change with loss of differentiation/function; embryonic-like cells evade immune responses and may secrete ectopic hormones (lung cancer: Antidiuretic hormone or parathyroid hormone). Telomerase replaces shortened telomeres, granting immortality and time to accumulate more mutations.", [["Anaplasia: loss of diff, ectopic antidiuretic hormone/parathyroid hormone", ["anaplasia", "differentiation", "ectopic", "adh", "parathormone"]], ["Telomerase replaces telomeres → immortality", ["telomerase", "telomere", "immortal"]]]]
    ], [
      ["Discuss the Genetic Basis of Cancer: Hereditary vs. Familial vs. Sporadic, Multistep Carcinogenesis, and the four gene targets.", "70–85% sporadic (somatic/chance), 10–20% familial (genes/shared lifestyle), 5–10% hereditary (germline). Carcinogenesis is multistep (Normal → Hyperplasia → CIS → Invasive → Metastasis) via clonal expansion. Targets: proto-oncogenes (Ras, Myc), tumor suppressor genes (Rb, p53), apoptosis genes, and DNA repair (caretaker) genes.", [["Sporadic 70-85%, Familial 10-20%, Hereditary 5-10%", ["sporadic", "familial", "hereditary", "germline", "somatic"]], ["Multistep carcinogenesis & clonal expansion", ["hyperplasia", "cis", "metastasis", "clonal"]], ["4 gene targets", ["proto-oncogene", "suppressor", "apoptosis", "dna repair"]]]]
    ]);

    // --- LECTURE 7 ---
    addLecBatch(7, [
      ["Which two tissues in the human body are classified as excitable tissues?", ["Epithelial and connective", "Nerve and muscle", "Bone and cartilage", "Blood and lymph"], 1, "Nerve and muscle alter membrane electrical properties upon stimulation."],
      ["What are the four functional regions of a typical neuron?", ["Nucleus, ribosome, Golgi, lysosome", "Cell body, axon hillock, axon, axon terminal", "Myelin, sarcolemma, triad, sarcomere", "Dura, arachnoid, pia, cerebrospinal fluid"], 1, "Soma, axon hillock (trigger zone), axon, and axon terminal."],
      ["The ability of a nerve to respond to an adequate stimulus is called:", ["Conductivity", "Excitability", "Infatiguability", "Refractoriness"], 1, "Excitability = respond; Conductivity = propagate impulse."],
      ["Under the All-or-None Law, what happens when a suprathreshold stimulus is applied?", ["No action potential occurs", "A taller action potential occurs", "An identical full action potential occurs", "The nerve immediately fatigues"], 2, "Threshold and suprathreshold stimuli yield identical action potentials."],
      ["The minimal threshold strength needed to excite a nerve is the:", ["Chronaxie", "Utilization time", "Rheobase current", "Resting potential"], 2, "Rheobase = minimal strength; Chronaxie = time for 2× rheobase."],
      ["Chronaxie is the time needed by a stimulus of ___ strength to excite the nerve.", ["Half rheobase", "Equal to rheobase", "Double rheobase", "Ten times rheobase"], 2, "Chronaxie uses double (2×) rheobase current."],
      ["What is the normal Resting Membrane Potential of a nerve fiber?", ["+30 mV", "-55 mV", "-70 mV", "-100 mV"], 2, "Resting nerve axons are -70 mV inside negative."],
      ["What percentage of resting membrane potential comes from passive permeability vs. the active Na+/K+ pump?", ["50% passive; 50% active", "93% passive; 7% active", "7% passive; 93% active", "80% passive; 20% active"], 1, "93% passive K+ permeability/anions; 7% active Na+/K+ pump."],
      ["A reduction in membrane potential negativity (from -70 mV toward +30 mV) is:", ["Polarization", "Depolarization", "Hyperpolarization", "Infatiguability"], 1, "Depolarization makes inside less negative; hyperpolarization makes it more negative."],
      ["Which ionic event drives Depolarization up to +30 mV?", ["Opening of voltage-gated Na+ channels", "Efflux of K+", "Influx of Cl-", "Opening of Ca2+ pumps"], 0, "Positive-feedback Na+ influx drives depolarization to +30 mV."],
      ["During Repolarization, K+ permeability increases approximately:", ["3 times", "30 times", "300 times", "3,000 times"], 2, "Voltage-gated K+ channels raise K+ permeability ~300×."],
      ["Why does the After-hyperpolarization phase occur?", ["Na+ channels stay open", "Voltage-gated K+ channels open & close slowly", "The Na+/K+ pump reverses", "Cl- leaves the cell"], 1, "Slow K+ channel closure prolongs K+ efflux."],
      ["During which period is a neuron COMPLETELY resistant to any stimulus?", ["Relative refractory period", "Absolute refractory period", "After-hyperpolarization", "Depolarization"], 1, "No stimulus can trigger an action potential during the absolute refractory period."],
      ["Saltatory conduction in myelinated fibers is approximately how much faster?", ["2 times", "10 times", "50 times", "500 times"], 2, "Saltatory jumping between Nodes of Ranvier is ~50× faster & conserves ATP."],
      ["Which of the following DECREASES nerve conduction velocity?", ["Warming and increased axon diameter", "Cooling, pressure, hypoxia, and local anesthetics", "Thick myelination and saltatory jumping", "Raising temperature and fiber diameter"], 1, "Cooling, pressure, hypoxia, and local anesthetics slow conduction."],
      ["How do local anesthetics (lidocaine, mepivacaine, prilocaine) prevent pain?", ["Opening K+ channels permanently", "Blocking voltage-gated Na+ channels (Nav)", "Destroying myelin", "Blocking acetylcholinesterase"], 1, "Reversible blockade of Nav channels stops impulse transmission."],
      ["Graded (local) potentials occur at:", ["Axon hillock and initial segment", "Sensory receptors, synapses, and neuromuscular junction", "Nodes of Ranvier along myelinated axons", "Myelin internodes along motor nerves"], 1, "Receptor, synaptic, and end-plate potentials are graded."],
      ["Which feature distinguishes an Action Potential from a Graded Potential?", ["Action potentials decrease in amplitude with distance", "Action potentials are long-distance, all-or-none signals from the axon hillock", "Graded potentials are all-or-none signals from the axon hillock", "Action potentials rely strictly on non-voltage-gated ligand channels"], 1, "Action potentials are non-decremental, all-or-none, and depolarizing only."]
    ], 6, [
      ["Explain the two forces that create and maintain the Resting Membrane Potential (-70 mV) in nerves.", "1. Passive forces (93%): high resting permeability to K+ and impermeable intracellular negative anions (proteins, phosphates, sulfates). 2. Active force (7%): ATP-dependent Na+/K+ pump exporting 3 Na+ and importing 2 K+.", [["Passive (93%): K+ permeability & anions", ["93", "k+", "potassium", "protein", "anion", "impermeable"]], ["Active (7%): Na+/K+ pump (3 Na+ / 2 K+)", ["7", "pump", "3 na", "2 k", "atp"]]]],
      ["Compare the Absolute Refractory Period and Relative Refractory Period.", "Absolute refractory period: completely resistant to any stimulus regardless of strength. Relative refractory period: can fire a new action potential, but requires a stronger-than-normal stimulus to reach threshold.", [["Absolute: completely resistant", ["absolute", "completely", "resistant", "no"]], ["Relative: stronger-than-normal stimulus", ["relative", "stronger", "threshold"]]]],
      ["State two advantages of Saltatory Conduction and four factors affecting conduction velocity.", "Advantages: (1) ~50× faster; (2) Economic (conserves ATP for Na+/K+ pump). Factors: fiber thickness/myelin, temperature (warm↑/cool↓), pressure (↓), hypoxia & local anesthetics (↓).", [["50× faster & economic (ATP)", ["50", "faster", "economic", "node", "energy", "atp"]], ["Factors: myelin/thickness, temp, pressure, hypoxia/anesthetics", ["thick", "myelin", "cooling", "warming", "pressure", "hypoxia", "anesthetic"]]]]
    ], [
      ["Describe the three phases of an Action Potential and compare Action Potentials vs. Graded Potentials.", "Depolarization: Na+ influx (+30 mV, positive feedback). Repolarization: Na+ close, K+ open 300× → efflux. Hyperpolarization: slow K+ closure. Action potentials are long-distance, all-or-none, constant magnitude, axon hillock, depolarization only; Graded potentials are short-distance, decremental, stimulus-dependent, at receptors/synapses/neuromuscular junction.", [["Depolarization, Repolarization, Hyperpolarization", ["depolarization", "na+", "30", "repolarization", "k+", "hyperpolarization"]], ["Action potential vs Graded properties", ["long-distance", "short-distance", "all-or-none", "axon hillock", "synapse", "receptor"]]]]
    ]);

    // --- LECTURE 8 ---
    addLecBatch(8, [
      ["What is the Neuromuscular Junction (Motor End Plate)?", ["Junction between two sensory neurons", "Junction between motor neuron axon terminal and muscle membrane", "A type of smooth muscle", "The center of a sarcomere"], 1, "Unmyelinated motor axon terminals meet the skeletal muscle fiber."],
      ["Which neurotransmitter and receptor type mediate neuromuscular transmission?", ["Norepinephrine & β1", "Acetylcholine & nicotinic", "GABA & Cl- channels", "Dopamine & muscarinic"], 1, "Acetylcholine binds nicotinic receptors, raising Na+ and K+ permeability."],
      ["Local depolarization of the motor end plate caused by acetylcholine binding is the:", ["Resting potential", "End Plate Potential", "Hyperpolarization", "Refractory potential"], 1, "End-plate potential is a local potential that triggers a propagated sarcolemma action potential."],
      ["Which enzyme rapidly destroys acetylcholine at the post-junctional membrane?", ["ATPase", "Acetylcholinesterase", "Phospholipase", "Telomerase"], 1, "Prevents prolonged re-excitation of the muscle fiber."],
      ["Which property is true of neuromuscular transmission?", ["Bidirectional, immediate, non-fatigable, and drug-resistant", "Unidirectional, delayed, fatigable, and drug-sensitive", "Bidirectional, delayed, non-fatigable, and drug-sensitive", "Unidirectional, instantaneous, non-fatigable, and drug-resistant"], 1, "Neurotransmitter exhaustion causes fatigue; passage is strictly one-way."],
      ["Which muscle type is striated, voluntary, attached to bones/skin, and non-mitotic?", ["Cardiac muscle", "Smooth muscle", "Skeletal muscle", "Visceral muscle"], 2, "Multinucleated skeletal muscle fibers cannot divide by mitosis."],
      ["Which muscle type is non-striated, involuntary, and produces peristalsis?", ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Myocardium"], 2, "Smooth muscle lines hollow visceral organs and blood vessels."],
      ["The smallest functional contractile unit of skeletal muscle (between two Z lines) is the:", ["Myofibril", "Sarcomere", "Triad", "Sarcolemma"], 1, "Sarcomeres contain overlapping thick and thin filaments."],
      ["Which three proteins compose the Thin Filaments of skeletal muscle?", ["Myosin, keratin, actin", "Actin, Tropomyosin, Troponin", "Dihydropyridine, ryanodine receptor, ATPase", "Collagen, elastin, myosin"], 1, "Thick = Myosin; Thin = Actin, Tropomyosin, Troponin."],
      ["Which structures carry the action potential deep into a skeletal muscle fiber?", ["Gap junctions", "T tubules", "Z lines", "Mitochondria"], 1, "Transverse tubules are invaginations of the sarcolemma."],
      ["A Triad in skeletal muscle consists of:", ["Three myosin heads", "One T tubule + two sarcoplasmic reticulum terminal cisternae", "Three Z lines", "Actin, troponin, and myosin"], 1, "T tubule flanked on both sides by sarcoplasmic reticulum segments."],
      ["What is the ONLY source of Ca2+ for skeletal muscle contraction?", ["Extracellular fluid", "Sarcoplasmic Reticulum", "Mitochondria", "Nucleus"], 1, "Skeletal muscle relies exclusively on sarcoplasmic reticulum calcium stores."],
      ["Which receptors sit in the T-tubule wall vs. the sarcoplasmic reticulum wall?", ["Ryanodine receptor in T tubules; Dihydropyridine in sarcoplasmic reticulum", "Dihydropyridine in T tubules; Ryanodine receptor in sarcoplasmic reticulum", "Nicotinic in T tubules; Muscarinic in sarcoplasmic reticulum", "α1 in T tubules; β2 in sarcoplasmic reticulum"], 1, "Dihydropyridine voltage sensors trigger sarcoplasmic reticulum Ryanodine (ryanodine receptor) Ca2+ channels."],
      ["Ca2+ binds to ___, which shifts ___ aside to expose myosin-binding sites on ___.", ["Actin; myosin; troponin", "Troponin; tropomyosin; actin", "Tropomyosin; troponin; myosin", "Myosin; actin; Sarcoplasmic reticulum"], 1, "Troponin binds Ca2+, pulling tropomyosin off actin sites."],
      ["What is required to DETACH the myosin cross-bridge from actin after the power stroke?", ["New ATP binding to myosin", "Release of Ca2+", "Breaking of Z lines", "Acetylcholine binding"], 0, "New ATP detaches myosin; ATP hydrolysis cocks it for the next cycle."],
      ["Why is skeletal muscle relaxation considered an ACTIVE process?", ["Ca2+ is actively pumped back into sarcoplasmic reticulum using ATP", "Myosin pulls harder", "It generates an action potential", "It uses osmosis"], 0, "Active sarcoplasmic reticulum Ca2+ reuptake lets tropomyosin re-cover actin sites."],
      ["Myasthenia gravis is an autoimmune disorder caused by:", ["Excess acetylcholine release", "Antibody loss of neuromuscular junction acetylcholine receptors", "Destruction of myosin", "Excess calcium in sarcoplasmic reticulum"], 1, "3× more common in women (peak 20–30 yrs); causes progressive weakness."],
      ["How does Botulinum toxin (Botox) cause flaccid paralysis?", ["Blocks voltage-gated K+ channels", "Prevents presynaptic acetylcholine release", "Activates troponin", "Destroys the sarcoplasmic reticulum"], 1, "Clostridium botulinum toxin halts acetylcholine exocytosis at the neuromuscular junction."]
    ], 6, [
      ["Outline Neuromuscular Transmission from motor neuron action potential to muscle action potential and termination.", "1. Motor neuron action potential opens presynaptic Ca2+ channels → acetylcholine release. 2. Acetylcholine binds nicotinic receptors → ↑Na+/K+ permeability → local end-plate potential. 3. End-plate potential triggers propagated muscle action potential → contraction. 4. Acetylcholinesterase rapidly destroys acetylcholine.", [["Action potential → acetylcholine → nicotinic → end-plate potential", ["ach", "acetylcholine", "nicotinic", "end plate", "epp"]], ["Propagated action potential & acetylcholinesterase", ["propagated", "acetylcholinesterase", "esterase", "re-excitation"]]]],
      ["Compare Skeletal, Cardiac, and Smooth muscle across location, striation, control, and function.", "Skeletal: bones/skin, striated, voluntary, joint movement. Cardiac: heart wall, striated, involuntary, pumping. Smooth: hollow viscera/vessels, non-striated, involuntary, peristalsis & tonic contraction.", [["Skeletal: striated, voluntary, movement", ["skeletal", "striated", "voluntary", "joint"]], ["Cardiac: heart, striated, involuntary", ["cardiac", "heart", "involuntary", "pump"]], ["Smooth: viscera, non-striated, peristalsis", ["smooth", "non-striated", "peristal", "viscer"]]]],
      ["Contrast Myasthenia Gravis and Botulinum Toxin at the neuromuscular junction.", "Myasthenia gravis: autoimmune antibody loss of postsynaptic acetylcholine receptors → weakness. Botulinum toxin (Clostridium botulinum): blocks presynaptic acetylcholine release → flaccid paralysis.", [["Myasthenia gravis: autoimmune receptor loss", ["autoimmune", "antibody", "receptor", "weakness"]], ["Botulinum toxin: blocks acetylcholine release", ["botulinum", "release", "flaccid", "paralysis"]]]]
    ], [
      ["Explain the Sliding Filament Theory and Cross-Bridge Cycling through active relaxation.", "Action potential travels down T tubules → dihydropyridine voltage sensors → opens sarcoplasmic reticulum ryanodine receptor channels → Ca2+ binds troponin → tropomyosin shifts off actin. Myosin binds actin → Power Stroke releases ADP+Pi pulling actin inward. New ATP detaches myosin; hydrolysis re-cocks it. Relaxation actively pumps Ca2+ back into the sarcoplasmic reticulum.", [["T-tubule/dihydropyridine → sarcoplasmic reticulum/ryanodine receptor → Ca2+ → troponin/tropomyosin", ["t tubule", "dhp", "ryanodine", "ryr", "ca2+", "calcium", "troponin", "tropomyosin"]], ["Power stroke & new ATP detachment", ["power stroke", "adp", "atp", "detach", "cock"]], ["Active Ca2+ reuptake into sarcoplasmic reticulum", ["relax", "pump", "sr", "sarcoplasmic"]]]]
    ]);

    // --- LECTURE 9 ---
    addLecBatch(9, [
      ["Anatomically, the Peripheral Nervous System consists of:", ["Brain and spinal cord inside bone", "12 cranial and 31 spinal nerve pairs", "10 cranial and 24 spinal nerve pairs", "Cerebral cortex and brainstem nuclei"], 1, "12 cranial pairs + 31 spinal pairs (8C, 12T, 5L, 5S, 1Co)."],
      ["The outer cerebral cortex is ___ (cell bodies) while the central core is ___ (myelinated axons).", ["White matter; grey matter", "Grey matter; white matter", "Cerebrospinal fluid; dura mater", "Dendrites; pia mater"], 1, "Cortex (2–4 mm) = grey matter; deep core = white matter."],
      ["Which bundle connects the right and left cerebral hemispheres?", ["Medulla oblongata", "Corpus callosum", "Pons", "Thalamus"], 1, "The corpus callosum bridges the two hemispheres."],
      ["What are the Meninges from outermost to innermost?", ["Pia, Arachnoid, Dura", "Dura, Arachnoid, Pia", "Arachnoid, Dura, Pia", "Cortex, White matter, cerebrospinal fluid"], 1, "Dura mater (outer), Arachnoid (middle), Pia mater (inner vascular)."],
      ["Where does cerebrospinal fluid (~150 ml) flow, and where is lumbar puncture performed?", ["Dura-skull; C1–C2", "Subarachnoid space; L3–L4", "White matter; T1–T2", "Ventricles only; S1–S5"], 1, "Subarachnoid space between arachnoid & pia; needle at L3–L4."],
      ["Normal Intracranial Pressure is:", ["0–2 mm Hg", "5–15 mm Hg", "80–120 mm Hg", "40–60 mm Hg"], 1, "Above 15 mm Hg indicates increased intracranial pressure."],
      ["What percentage of cardiac output does the brain receive?", ["1–2%", "15–20%", "50–60%", "80%"], 1, "Interruption causes rapid unconsciousness and irreversible injury."],
      ["Which components form the Blood-Brain Barrier?", ["Fenestrated capillaries, macrophages, and collagen", "Endothelial tight junctions, pericytes, and astrocytes", "Dura mater, arachnoid villi, and cranial sutures", "Schwann cells, myelin sheaths, and Ranvier nodes"], 1, "Selective capillary barrier essential in central nervous system drug design."],
      ["Which neuron region receives inputs and conducts current toward the soma only?", ["Axon", "Dendrites", "Axon terminal", "Myelin"], 1, "Dendrites carry signals toward the cell body."],
      ["At an excitatory synapse, neurotransmitters cause an excitatory postsynaptic potential via:", ["Influx of Cl-", "Influx of Na+", "Efflux of Na+", "Blocking all channels"], 1, "Local depolarization moving membrane closer to threshold."],
      ["Which neurotransmitters are INHIBITORY (causing inhibitory postsynaptic potential)?", ["Acetylcholine, norepinephrine, epinephrine, and glutamate", "GABA, glycine, serotonin, and endorphins", "Acetylcholine, adrenaline, dopamine, and histamine", "Epinephrine, noradrenaline, acetylcholine, and ATP"], 1, "Inhibitory transmitters open Cl- or K+ channels (hyperpolarization)."],
      ["Which central nervous system region holds cranial nerve III–XII nuclei and vital autonomic centers?", ["Cerebral cortex", "Brainstem", "Spinal cord", "Cerebellum"], 1, "Brainstem regulates respiration, circulation, and digestion."],
      ["Afferent fibers carry info ___ the central nervous system; Efferent fibers transmit orders ___ the central nervous system.", ["From; to", "To; from", "Within; between", "Away from; toward"], 1, "Afferent = sensory TO central nervous system; Efferent = motor FROM central nervous system."],
      ["Nociceptors are ABSENT in which of the following?", ["Skin, superficial fascia, and mucous membranes", "Skeletal muscles, tendons, and joint capsules", "Brain tissue, bone, liver parenchyma, and alveoli", "Periosteum, arterial walls, and joint surfaces"], 2, "Also absent in visceral serous membranes."],
      ["Thermosensitive pain receptors respond to heat above:", ["37°C", "45°C", "60°C", "100°C"], 1, "Also respond to noxious cold."],
      ["What percentage of headaches are Extra-cranial vs. Intra-cranial?", ["5–10% vs. 90–95%", "90–95% vs. 5–10%", "60–70% vs. 30–40%", "30–40% vs. 60–70%"], 1, "90–95% extra-cranial (tension, sinusitis); 5–10% intra-cranial (tumor, migraine)."],
      ["Drawing/painting are ___ movements, whereas standing/walking are ___ movements.", ["Gross; fine", "Fine; gross", "Skilled; reflex", "Autonomic; sensory"], 1, "Fine = distal; Gross = axial/proximal; Skilled = mixed."],
      ["A lesion in either upper motor neuron or lower motor neuron causes:", ["Hyperesthesia", "Paralysis", "Increased reflexes only", "Headache"], 1, "Both upper and lower motor neuron lesions cause paralysis."]
    ], 6, [
      ["Compare excitatory postsynaptic potential and inhibitory postsynaptic potential with two neurotransmitter examples each.", "Excitatory postsynaptic potential: local depolarization (Na+ influx) closer to threshold (acetylcholine, norepinephrine, epinephrine). Inhibitory postsynaptic potential: local hyperpolarization (Cl- influx or K+ efflux) away from threshold (GABA, glycine, serotonin, endorphins).", [["Excitatory postsynaptic potential: depol, Na+ (acetylcholine/norepinephrine/Epi)", ["epsp", "depolariz", "na+", "acetylcholine", "norepinephrine", "epinephrine"]], ["Inhibitory postsynaptic potential: hyperpol, Cl-/K+ (GABA/glycine/serotonin)", ["ipsp", "hyperpolariz", "cl-", "gaba", "glycine", "serotonin", "endorphin"]]]],
      ["List the five components of a Reflex Arc in order and define a Reflex.", "Rapid, involuntary, predictable response to a stimulus. Pathway: Receptor → Afferent neuron → Integration center → Efferent neuron → Effector organ.", [["Rapid, involuntary, predictable", ["rapid", "involuntary", "predictable"]], ["5 parts in order", ["receptor", "afferent", "integration", "efferent", "effector"]]]],
      ["Classify the four major categories of Sensations with one example each.", "1. General (somatic, visceral). 2. Special (vision, hearing, taste, smell). 3. Organic (thirst, hunger). 4. Emotional (fear, sadness).", [["General & Special", ["general", "somatic", "visceral", "special", "vision", "hearing", "taste", "smell"]], ["Organic & Emotional", ["organic", "thirst", "hunger", "emotional", "fear", "sadness"]]]]
    ], [
      ["Describe central nervous system protective coverings (Meninges, cerebrospinal fluid, blood-brain barrier) and distinguish upper motor neuron vs. Lower motor neuron.", "Protected by skull/spine, 3 Meninges (Dura, Arachnoid, Pia), 150 ml cerebrospinal fluid in subarachnoid space (sampled at L3–L4), and blood-brain barrier (endothelial tight junctions, pericytes, astrocytes). Upper motor neuron = cortex/brainstem descending tracts; Lower motor neuron = anterior horn cells/cranial motor nuclei → muscle. Either lesion causes paralysis.", [["Meninges, cerebrospinal fluid (150 ml, L3-L4), blood-brain barrier", ["dura", "arachnoid", "pia", "csf", "150", "blood-brain", "bbb"]], ["Upper motor neuron vs lower motor neuron → paralysis", ["upper", "umn", "lower", "lmn", "anterior horn", "paralysis"]]]]
    ]);

    // --- LECTURE 10 ---
    addLecBatch(10, [
      ["Which effector organs are controlled by the Autonomic Nervous System?", ["Voluntary skeletal muscles and tendons", "Cardiac muscle, smooth muscle, and exocrine glands", "Sensory cutaneous receptors and bone marrow", "Somatic motor end plates and joint capsules"], 1, "Autonomic nervous system governs involuntary effectors."],
      ["How does the Somatic system differ from autonomic nervous system in efferent neurons and origin?", ["Somatic: 2 neurons (LHCs); Autonomic nervous system: 1 neuron (anterior horn cells)", "Somatic: 1 neuron (anterior horn cells); Autonomic nervous system: 2 neurons (LHCs)", "Somatic: 1 neuron (LHCs); Autonomic nervous system: 2 neurons (anterior horn cells)", "Somatic: 2 neurons (anterior horn cells); Autonomic nervous system: 1 neuron (LHCs)"], 1, "Somatic = 1 acetylcholine neuron from anterior horn cells; Autonomic nervous system = 2 neurons from LHCs."],
      ["What are the four types of Autonomic Ganglia?", ["Cervical, thoracic, lumbar, sacral", "Lateral, Collateral, Terminal & Adrenal gland", "Dura, arachnoid, pia, cerebrospinal fluid", "Nicotinic, muscarinic, alpha, beta"], 1, "Adrenal medulla acts as a modified sympathetic ganglion."],
      ["Which five organs ('5S') are supplied by SYMPATHETIC ONLY?", ["Stomach, Salivary, Spleen, Skin, Spine", "Skin, Sweat glands, Spleen, Skeletal vessels, Supra-renal", "Heart, Lungs, Liver, Kidneys, Bladder", "Eyes, Salivary, Heart, Gut, Bladder"], 1, "5S = Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal."],
      ["On which two organs are sympathetic & parasympathetic effects NOT simply antagonistic?", ["Heart and lungs", "Salivary glands and genital organs", "Stomach and bladder", "Pupil and bronchi"], 1, "Both secrete saliva (viscous vs watery); cooperate in genitals (erection/ejaculation)."],
      ["What is the anatomical origin of Sympathetic vs. Parasympathetic divisions?", ["Cranio-sacral vs. Thoraco-lumbar (T1–L2)", "Thoraco-lumbar (T1–L2) vs. Cranio-sacral", "Cervico-thoracic (C1–T6) vs. Lumbo-sacral (L1–S5)", "Thoraco-sacral (T1–S4) vs. Cervico-lumbar (C1–L2)"], 1, "Parasympathetic = cranial nerve III, VII, IX, X & S2–S4."],
      ["How do pre- and post-ganglionic fiber lengths compare?", ["Sympathetic: short pre, long post; Parasympathetic: long pre, short post", "Sympathetic: long pre, short post; Parasympathetic: short pre, long post", "Sympathetic: short pre, short post; Parasympathetic: long pre, long post", "Sympathetic: long pre, long post; Parasympathetic: short pre, short post"], 0, "Sympathetic ganglia lie near spine; parasympathetic lie in/near organs."],
      ["Parasympathetic vagal tone lowers resting sinoatrial node rate from ___ to ___ bpm.", ["200 to 120", "120 to 70–90", "70 to 30", "90 to 60"], 1, "Vagal tone conserves cardiac energy at rest."],
      ["Sympathetic eye stimulation causes ___; parasympathetic causes ___.", ["Miosis; Mydriasis", "Mydriasis; Miosis", "Ptosis; Mydriasis", "Accommodation; Miosis"], 1, "Mydriasis = pupil dilation (radial); Miosis = constriction (circular)."],
      ["What are sympathetic vs. parasympathetic effects on the Urinary Bladder?", ["Sympathetic contracts wall & relaxes internal urethral sphincter; Parasympathetic relaxes wall & contracts internal urethral sphincter", "Sympathetic relaxes wall & contracts internal urethral sphincter; Parasympathetic contracts wall & relaxes internal urethral sphincter", "Sympathetic contracts wall & contracts internal urethral sphincter; Parasympathetic relaxes wall & relaxes internal urethral sphincter", "Sympathetic relaxes wall & relaxes internal urethral sphincter; Parasympathetic contracts wall & contracts internal urethral sphincter"], 1, "Sympathetic retains urine; parasympathetic drives voiding."],
      ["Which neurotransmitter is released by ALL preganglionic autonomic neurons?", ["Norepinephrine", "Acetylcholine", "Epinephrine", "GABA"], 1, "Every preganglionic autonomic fiber is cholinergic."],
      ["Which receptor is blocked by Curare vs. Atropine?", ["Muscarinic vs. Nicotinic", "Nicotinic (Nm) vs. Muscarinic", "α1 vs. β1", "β2 vs. α2"], 1, "Curare blocks Nm at neuromuscular junction; Atropine blocks M1–M5 at effectors."],
      ["What are two clinical uses of Atropine?", ["Bradycardia and bronchoconstriction", "Fundus exam and colic relief", "Treating asthma only", "Blocking skeletal muscle"], 1, "Produces mydriasis for eye exam and antispasmodic relief of colic."],
      ["Where is Adrenaline (epinephrine) exclusively released from?", ["Sympathetic postganglionic nerve endings", "Adrenal medulla chromaffin cells", "Parasympathetic terminal ganglia", "Somatic neuromuscular motor end plates"], 1, "Chromaffin cells in the adrenal medulla release epinephrine."],
      ["Which receptor excites the heart and which blocker treats hypertension/arrhythmia?", ["α2; Phentolamine", "β1; Propranolol", "β2; Atropine", "α1; Curare"], 1, "β1 blockers like propranolol reduce heart rate and blood pressure."],
      ["Why is a β2 adrenergic AGONIST used in bronchial asthma?", ["Causes bronchoconstriction", "Causes bronchodilation", "Blocks acetylcholine at neuromuscular junction", "Constricts blood vessels"], 1, "β2 receptors inhibit/relax bronchial smooth muscle."],
      ["Which adrenergic receptor sits on preganglionic neurons for inhibitory autoregulation?", ["α1", "α2", "β1", "β2"], 1, "α2 acts as a negative feedback autoreceptor."],
      ["Which drug blocks Alpha (α) adrenergic receptors?", ["Atropine", "Phentolamine", "Curare", "Nicotine"], 1, "Phentolamine blocks α receptors; propranolol blocks β receptors."]
    ], 6, [
      ["Compare Sympathetic and Parasympathetic across function, origin, ganglia, fiber length, and neurotransmitter.", "Sympathetic: catabolic, generalized, T1–L2, lateral/collateral ganglia, short pre/long post, norepinephrine (except acetylcholine at sweat/skeletal vessels). Parasympathetic: anabolic, localized, cranial nerve III, VII, IX, X & S2–S4, terminal ganglia, long pre/short post, acetylcholine.", [["Sympathetic details", ["catabolic", "thoraco", "t1", "lateral", "collateral", "short", "norepinephrine"]], ["Parasympathetic details", ["anabolic", "cranio", "terminal", "long", "acetylcholine", "ach"]]]],
      ["List all four Cholinergic sites and contrast Nicotinic vs. Muscarinic receptors.", "Sites: all preganglionic, all para postganglionic, sym to sweat/skeletal vessels, neuromuscular junction. Nicotinic (Nn/Nm): ganglia & neuromuscular junction, excitatory, blocked by curare/large-dose nicotine. Muscarinic (M1–M5): para effectors & sweat glands, blocked by atropine.", [["4 cholinergic sites", ["preganglionic", "parasympathetic", "sweat", "neuromuscular", "nmj"]], ["Nicotinic vs Muscarinic", ["nicotinic", "curare", "muscarinic", "atropine"]]]],
      ["Summarize α1, α2, β1, and β2 adrenergic receptors with sites, effects, and drugs.", "α1: vessels/sphincters/dilator pupillae, excitatory (Phentolamine). α2: preganglionic inhibitory autoreceptors. β1: heart, excitatory (Propranolol for hypertension/arrhythmia). β2: bronchi/viscera, inhibitory (β2 agonists for asthma).", [["α1 & α2", ["a1", "α1", "alpha 1", "a2", "α2", "alpha 2", "phentolamine"]], ["β1 & β2", ["b1", "β1", "beta 1", "b2", "β2", "beta 2", "asthma", "propranolol"]]]]
    ], [
      ["Compare Somatic vs. Autonomic nervous system and summarize Sympathetic vs. Parasympathetic effects on Eye, Heart, Lungs, gastrointestinal tract, and Bladder.", "Somatic: 1 neuron (anterior horn cell), skeletal, excitatory, acetylcholine, no ganglia. Autonomic nervous system: 2 neurons (LHC), smooth/cardiac/glands, regulatory, acetylcholine/norepinephrine, ganglia. Sympathetic dilates pupil/bronchi, ↑heart rate, relaxes gastrointestinal tract/bladder; Parasympathetic constricts pupil/bronchi, ↓heart rate, contracts gastrointestinal tract/bladder.", [["Somatic vs autonomic nervous system", ["somatic", "autonomic", "ahc", "lhc", "ganglia", "skeletal"]], ["Organ effects", ["mydriasis", "miosis", "heart", "broncho", "git", "bladder", "sphincter"]]]]
    ]);

    // --- LECTURE 11 ---
    addLecBatch(11, [
      ["In Standard Anatomical Position, palms face ___ and thumbs point ___.", ["Posteriorly; inward", "Forward; away from body", "Downward; backward", "Toward thighs; forward"], 1, "Erect, face/feet/palms forward, thumbs outward."],
      ["Lying face upward is ___; lying face downward is ___.", ["Prone; supine", "Supine; prone", "Lateral; medial", "Distal; proximal"], 1, "Supine = face up; Prone = face down."],
      ["Skin is ___ to muscles, and the big toe is on the ___ side of the foot.", ["Deep; lateral", "Superficial; medial", "Distal; posterior", "Inferior; dorsal"], 1, "Superficial = surface; Medial = closer to midline."],
      ["Movement AWAY from the midline is ___; TOWARD the midline is ___.", ["Adduction; abduction", "Abduction; adduction", "Flexion; extension", "Inversion; eversion"], 1, "Abduction moves away; Adduction pulls toward midline."],
      ["Forearm rotation turning palm posteriorly is ___; anteriorly is ___.", ["Supination; pronation", "Pronation; supination", "Inversion; eversion", "Circumduction; opposition"], 1, "Pronation = palm posterior; Supination = palm anterior."],
      ["Directing the sole of the foot inwards vs. outwards is:", ["Flexion vs. extension", "Inversion vs. eversion", "Pronation vs. supination", "Opposition vs. circumduction"], 1, "Inversion turns sole inward; Eversion turns sole outward."],
      ["The thumb touching the other four fingers is called:", ["Circumduction", "Opposition", "Abduction", "Rotation"], 1, "Opposition enables precision pinching and grasping."],
      ["Which plane divides the body into anterior and posterior sections?", ["Transverse", "Frontal (coronal)", "Sagittal", "Oblique"], 1, "Frontal/coronal = anterior & posterior."],
      ["In the nine abdominal regions, around the navel is ___, above is ___, below is ___.", ["Epigastric; umbilical; iliac", "Umbilical; epigastric; hypogastric", "Lumbar; hypochondriac; iliac", "Hypogastric; umbilical; epigastric"], 1, "Central column: Epigastric → Umbilical → Hypogastric."],
      ["Which structure separates thoracic & abdominopelvic cavities, and what is the Mediastinum?", ["Peritoneum; lung cavity", "Diaphragm; central thorax excluding lungs", "Sternum; pelvic cavity", "Pleura; abdominal cavity"], 1, "Mediastinum holds heart, trachea, esophagus, thymus & great vessels."],
      ["Match serous membranes: Pericardium, Pleura, Peritoneum.", ["Lungs; heart; abdomen", "Heart; lungs; abdomen", "Abdomen; lungs; heart", "Brain; heart; lungs"], 1, "Pericardium = heart; Pleura = lungs; Peritoneum = abdominopelvic."],
      ["Which bones belong to the AXIAL skeleton?", ["Clavicle, scapula, humerus, femur", "Skull, hyoid, spine & rib cage", "Pelvic girdle & lower limbs", "Carpals & tarsals"], 1, "Appendicular = girdles + limbs."],
      ["What is the function of the Epiphyseal Plate of cartilage?", ["Produces red blood cells", "Growth in bone length", "Diminishes tendon friction", "Voice resonance"], 1, "The epiphyseal plate drives longitudinal bone growth."],
      ["Carpal and tarsal bones are examples of:", ["Long bones", "Short bones", "Flat bones", "Pneumatic bones"], 1, "Carpals (hand) and tarsals (foot) are short bones."],
      ["Air-filled skull bones (paranasal sinuses) that reduce skull weight are:", ["Sesamoid bones", "Pneumatic bones", "Irregular bones", "Short bones"], 1, "Also aid voice resonance."],
      ["The Patella is an example of a(n):", ["Flat bone", "Sesamoid bone", "Pneumatic bone", "Long bone"], 1, "Embedded in tendon to diminish friction."],
      ["How many Cervical, Thoracic, and Lumbar vertebrae exist?", ["5, 12, 7", "7, 12, 5", "12, 7, 5", "7, 10, 5"], 1, "7C, 12T, 5L + 1 fused sacrum + 1 fused coccyx."],
      ["Joint types from immovable to freely movable are:", ["Synovial, cartilaginous, fibrous", "Fibrous, cartilaginous, synovial", "Flat, short, long", "Origin, belly, insertion"], 1, "Fibrous (skull) → Cartilaginous (spine/ribs) → Synovial (knee/shoulder)."]
    ], 6, [
      ["Define the six functions of the Skeleton and list its four components.", "Functions: framework, levers, organ protection, mineral storage, hemopoiesis (red blood cell synthesis), energy storage. Components: bones, cartilage, ligaments, tendons.", [["6 functions", ["framework", "lever", "protect", "mineral", "hemopoiesis", "energy"]], ["4 components", ["bone", "cartilage", "ligament", "tendon"]]]],
      ["Classify Bones by Shape (all 6 types) with one example each.", "Long (femur/humerus), Short (carpals/tarsals), Flat (skull roof/scapula/ribs), Pneumatic (maxilla/frontal sinus), Irregular (vertebrae), Sesamoid (patella).", [["Long, Short, Flat + examples", ["long", "short", "carpal", "flat", "scapula", "rib"]], ["Pneumatic, Irregular, Sesamoid + examples", ["pneumatic", "sinus", "irregular", "vertebra", "sesamoid", "patella"]]]],
      ["Define Origin vs. Insertion and compare the three types of Joints.", "Origin = most fixed muscle attachment; Insertion = most mobile. Joints: Fibrous (fixed, skull), Cartilaginous (partly movable, spine/ribs), Synovial (wide motion, knee/shoulder).", [["Origin vs Insertion", ["origin", "fixed", "insertion", "mobile"]], ["Fibrous, Cartilaginous, Synovial", ["fibrous", "skull", "cartilaginous", "vertebra", "synovial", "knee", "shoulder"]]]]
    ], [
      ["Explain Body Planes, Body Cavities, and Serous Membranes (including Parietal vs. Visceral).", "Planes: Median, Sagittal, Frontal/Coronal, Transverse, Oblique. Diaphragm divides Thoracic (central Mediastinum excludes lungs) and Abdominopelvic. Serosae: outer Parietal wall, inner Visceral organ layer, serous fluid between — Pericardium (heart), Pleura (lungs), Peritoneum (abdomen).", [["Planes", ["median", "sagittal", "frontal", "coronal", "transverse", "oblique"]], ["Cavities & mediastinum", ["diaphragm", "thoracic", "mediastinum", "abdominopelvic"]], ["Serosae (parietal, visceral, 3 names)", ["parietal", "visceral", "pericardium", "pleura", "peritoneum"]]]]
    ]);

    // --- LECTURE 12 ---
    addLecBatch(12, [
      ["Medical terminology derives primarily from which two languages?", ["French and German", "Greek and Latin", "Arabic and English", "Spanish and Italian"], 1, "Built from Greek & Latin roots, prefixes, and suffixes."],
      ["In 'Bradycarditis', what does each component mean?", ["Fast + lung + removal", "Slow + heart + inflammation", "Over + joint + pain", "Between + vessel + repair"], 1, "brady- (slow) + cardi- (heart) + -itis (inflammation)."],
      ["What does 'Osteoarthritis' literally decode to?", ["Porous bone condition", "Inflammation of bone joints", "Death of bone tissue", "Softening of cartilage"], 1, "osteo- (bone) + arthr- (joint) + -itis (inflammation)."],
      ["Which combining forms mean Kidney and Blood respectively?", ["Hepat/o and Gastr/o", "Ren/o or Nephr/o & Hem/o", "Cyt/o and My/o", "Arthr/o and Cephal/o"], 1, "Ren/o & Nephr/o = kidney; Hem/o & Hemat/o = blood."],
      ["What does 'Cephalalgia' mean?", ["Chest incision", "Headache", "Joint inflammation", "Nerve disease"], 1, "cephal/o (head) + -algia (pain)."],
      ["What does the prefix 'Dys-' mean in 'Dysphagia' and 'Dyspnea'?", ["Slow", "Fast", "Abnormal or difficult", "Over or excessive"], 2, "Difficulty swallowing / difficulty breathing."],
      ["What do the prefixes 'epi-' and 'inter-' mean?", ["Under; inside", "On/over; Between", "Slow; fast", "Without; excessive"], 1, "Epicardium = outer layer; Interatrial = between atria."],
      ["What do '-ectomy', '-graphy', and '-plasty' mean respectively?", ["Inflammation; study; disease", "Removal; imaging; repair", "Rupture; suture; pain", "Death; breathing; viewing"], 1, "Surgical removal, recording/imaging, surgical repair."],
      ["What does 'Osteonecrosis' mean?", ["Bone formation", "Death of bone tissue", "Porous bones", "Joint repair"], 1, "-necrosis = tissue death (avascular necrosis)."],
      ["Match: Cardiorrhaphy, Cardiorrhexis, Cardiodynia.", ["Pain; rupture; suture", "Suture; rupture; pain", "Enlarged; slow; study", "Imaging; removal; repair"], 1, "-rrhaphy = suture, -rrhexis = rupture, -dynia = pain."],
      ["What does 'Cardiomegaly' mean?", ["Heart muscle disease", "Enlarged heart", "Surgical suturing of heart", "Electrical heart recording"], 1, "cardi/o (heart) + -megaly (enlargement)."],
      ["What does 'Chondromalacia' mean?", ["Bone formation", "Cartilage softening", "Muscle inflammation", "Joint repair"], 1, "chondr/o (cartilage) + -malacia (softening)."],
      ["What does 'Cholecystectomy' mean?", ["Colon examination", "Gallbladder removal", "Stomach inflammation", "Liver inflammation"], 1, "Surgical removal of the gallbladder."],
      ["What does '-crine' mean and what is 'Adrenalectomy'?", ["Study; thyroid inflammation", "Secrete; adrenal removal", "Pain; pancreas inflammation", "Repair; hormone study"], 1, "adren/o + -ectomy = adrenal gland removal."],
      ["Drugs acting together with increased effect are ___; opposing actions are ___.", ["Acute; chronic", "Synergistic; antagonistic", "Signs; symptoms", "Diagnosis; prognosis"], 1, "Synergistic amplifies effect; antagonistic opposes."],
      ["Which distinction between Sign and Symptom is correct?", ["Sign = internal; Symptom = external", "Sign = objective/external; Symptom = subjective/internal", "Both are subjective", "Both are lab tests"], 1, "Rash/heart rate = sign; pain/nausea/fatigue = symptom."],
      ["Disease identification is ___, while predicted course/outcome is ___.", ["Prognosis; diagnosis", "Diagnosis; prognosis", "Prescription; treatment", "Acute; chronic"], 1, "Diagnosis = what you have; Prognosis = expected outcome."],
      ["Correct ascending order of Structural Units of the Body:", ["Organ → Tissue → Cell → System → Organism", "Cell → Tissue → Organ → System → Organism", "System → Organ → Tissue → Cell → Organism", "Tissue → Cell → System → Organ → Organism"], 1, "Cell → Tissue → Organ → Organ system → Organism."]
    ], 6, [
      ["Decode: Hyperthyroidism, Osteoporosis, Cardiopulmonary, Electroencephalogram.", "1. Hyperthyroidism: hyper- + thyroid + -ism (overactive thyroid). 2. Osteoporosis: oste/o + por + -osis (brittle porous bones). 3. Cardiopulmonary: cardi/o + pulmon + -ary (heart & lung). 4. Electroencephalogram: electr/o + encephal/o + -gram (brain electrical recording).", [["Hyperthyroidism & Osteoporosis", ["hyper", "thyroid", "osteo", "por", "osis", "brittle"]], ["Cardiopulmonary & EEG", ["cardi", "pulmon", "electr", "brain", "gram", "recording"]]]],
      ["Distinguish: (1) Sign vs. Symptom, (2) Diagnosis vs. Prognosis, (3) Acute vs. Chronic.", "Sign (objective/external: rash, temp, heart rate) vs Symptom (subjective/internal: pain, fatigue, dizziness, nausea). Diagnosis (disease identification) vs Prognosis (predicted outcome). Acute (sudden/severe/short) vs Chronic (long-lasting/recurring).", [["Sign vs Symptom", ["sign", "external", "rash", "symptom", "subjective", "pain", "fatigue"]], ["Diagnosis vs Prognosis", ["diagnosis", "identif", "prognosis", "predict", "outcome"]], ["Acute vs Chronic", ["acute", "sudden", "chronic", "long", "recurring"]]]],
      ["Define Prescription vs. Treatment and list the four Structural Units of the Body.", "Prescription: written medication order (dosage, route, frequency). Treatment: care to cure condition (meds, surgery, lifestyle). Units: Cell → Tissue → Organ → System.", [["Prescription vs Treatment", ["prescription", "written", "dosage", "treatment", "cure", "surgery", "lifestyle"]], ["Cell → Tissue → Organ → System", ["cell", "tissue", "organ", "system"]]]]
    ], [
      ["Provide two combining forms and examples for Cardiovascular, Pulmonary, Nervous, Musculoskeletal, and Digestive systems.", "Cardiovascular: Cardi/o, Angi/o. Pulmonary: Pulmon/o, Bronch/o. Nervous: Neur/o, Cerebr/o. Musculoskeletal: Oste/o, Arthr/o, Chondr/o. Digestive: Gastr/o, Hepat/o, Enter/o, Col/o.", [["Cardiovascular & Pulmonary", ["cardi", "angi", "pulmon", "bronch", "pnea", "thorac"]], ["Nervous & Musculoskeletal", ["neur", "cerebr", "synap", "osteo", "arthr", "chondr"]], ["Digestive", ["gastr", "hepat", "col", "enter", "cholecystectomy"]]]]
    ]);

    // Scaled expansions helper
    function appendScaledQuestions(targetArr, lecId, idPrefix, mcqs, matchCount, shorts, longs) {
      let c = targetArr.filter(q => q.lec === lecId).length + 1;
      (mcqs || []).forEach(m => targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "mcq", pts: 1, prompt: m[0], options: m[1], answer: m[2], explanation: m[3] }));
      for (let i = 0; i < (matchCount || 0); i++) {
        targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "tf", pts: 1, prompt: "", answer: true, explanation: "" });
      }
      (shorts || []).forEach(s => targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "short", pts: 3, prompt: s[0], modelAnswer: s[1], rubric: s[2].map(r => ({ label: r[0], keys: r[1] })) }));
      (longs || []).forEach(l => targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "long", pts: 5, prompt: l[0], modelAnswer: l[1], rubric: l[2].map(r => ({ label: r[0], keys: r[1] })) }));
    }

    appendScaledQuestions(QUESTIONS, 1, "L1", [
      ["Which discipline studies functional changes in response to disease or injury?", ["Anatomy", "Physiology", "Pathophysiology", "Histology"], 2, "Pathophysiology links disease/injury to altered body function."],
      ["Which tissue type is specialized for surface lining and exchange?", ["Muscle", "Nervous", "Connective", "Epithelial"], 3, "Epithelial tissue lines surfaces and mediates exchange."],
      ["Which organisms are classified as Eukaryotic?", ["Bacteria and archaea", "Animals, plants, fungi, and protists", "Cyanobacteria, viruses, and prions", "Archaea, bacteriophages, and viroids"], 1, "Eukaryotes are 10–100 µm with membrane-bound nuclei."],
      ["Peripheral membrane proteins function primarily in:", ["Forming lipid bilayers", "Anchoring cytoskeleton & cell signaling", "Storing glycogen", "Synthesizing rRNA"], 1, "They attach to the inner surface to anchor cytoskeleton and relay signals."],
      ["Which blood group system is formed by red blood cell surface glycoproteins?", ["Complement C3 system", "ABO blood group system", "Hemoglobin S chain", "HLA class II system"], 1, "ABO surface carbohydrates act as cellular identity markers."],
      ["What are the two classes of proteins in Facilitated Diffusion?", ["Histones and cohesins", "Channel and Carrier proteins", "Myosin and actin", "Keratin and desmin"], 1, "Channels form pores; carriers undergo conformational changes."],
      ["Which mitochondrial structure houses folded inner membrane projections and ATP synthase?", ["Cisternae", "Cristae", "Nucleolus", "Phagosome"], 1, "Cristae maximize surface area for oxidative phosphorylation."],
      ["What are Residual Bodies in the lysosomal pathway?", ["Primary lysosomes", "Remnants of digested materials", "Incoming Golgi vesicles", "Glycogen granules"], 1, "Indigestible remnants ejected via exocytosis."],
      ["Which intermediate filament protects epithelium vs. maintains muscle architecture?", ["Desmin; Keratin", "Keratin; Desmin", "Vimentin; Tubulin", "Actin; Myosin"], 1, "Keratin = epithelium; Desmin = muscle."],
      ["Which two barriers separate intracellular fluid, interstitial fluid, and plasma?", ["Nuclear envelope & Golgi", "Plasma membrane & blood vessel wall", "Mitochondrial membrane & endoplasmic reticulum", "Cell wall & glycocalyx"], 1, "Plasma membrane separates intracellular fluid/IF; capillary wall separates IF/plasma."],
      ["Average lean adult body fluid percentage in females vs. males:", ["55% vs. 60%", "60% vs. 55%", "80% vs. 80%", "30% vs. 30%"], 0, "Tortora figure: ~55% females, ~60% males."],
      ["During hemorrhage, falling blood pressure triggers vasoconstriction and fluid conservation. This is:", ["Positive feedback", "Negative feedback", "Feed-forward control", "Passive diffusion"], 1, "Opposes the drop in blood pressure to restore homeostasis."]
    ], 3, [
      ["Define Anatomy, Physiology, and Pathophysiology, and list the six Levels of Organization.", "Anatomy = structure; Physiology = function; Pathophysiology = functional changes in disease/injury. Levels: Chemical → Cellular → Tissue → Organ → Organ system → Organismal.", [["Anatomy, Physiology, Pathophysiology", ["structure", "function", "disease", "injury"]], ["6 levels in order", ["chemical", "cellular", "tissue", "organ", "system", "organism"]]]],
      ["List the four major tissue types and the primary function of each.", "Muscle (contraction/tension), Nervous (impulses), Connective (connect/support), Epithelial (surface lining/exchange).", [["Muscle & Nervous", ["muscle", "contract", "nervous", "impulse"]], ["Connective & Epithelial", ["connective", "support", "epithelial", "lining", "exchange"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 2, "L2", [
      ["Which statement about cell injury timing is TRUE?", ["Morphology changes before function", "Function is lost before biochemical/morphological changes", "Biochemical changes never occur", "All cells tolerate ischemia equally"], 1, "Functional loss precedes visible microscopic damage."],
      ["How does Cyanide show secondary effects from a single local injury?", ["Breaks plasma membrane directly", "Blocks ATP, shutting down Na+/K+-ATPase", "Mutates p53", "Activates telomerase"], 1, "ATP depletion impairs osmotic balance secondarily."],
      ["Phenylketonuria belongs under which cause of cell injury?", ["Nutritional defects", "Genetic defects", "Chemical agents", "Infections"], 1, "Inborn error of metabolism."],
      ["Cytosolic free Ca2+ is normally how much LOWER than extracellular fluid/store Ca2+?", ["10× lower", "100× lower", "10,000× lower", "Equal"], 2, "Maintained ~10,000-fold lower than extracellular fluid/endoplasmic reticulum stores."],
      ["Which structural change is seen in atrophic cells?", ["More mitochondria", "Fewer organelles & contractile proteins", "Ruptured lysosomes", "Chromatin dissolution"], 1, "Cells reduce organelles to match lower demand."],
      ["Which pathologic hyperplasia is driven by excess estrogen?", ["Benign prostatic hyperplasia", "Endometrial hyperplasia", "Acromegaly", "Left ventricular hypertrophy"], 1, "Estrogen → endometrial; androgen → benign prostatic hyperplasia; GH → acromegaly."],
      ["Which virus makes proteins that deactivate host apoptosis?", ["Influenza", "Epstein-Barr virus", "Rhinovirus", "Hepatitis A"], 1, "EBV keeps infected host cells alive by blocking apoptosis."],
      ["Antigen-stimulated apoptosis of T and B cells is vital for:", ["Causing necrosis", "Immune self-tolerance", "Triggering metaplasia", "Cell swelling"], 1, "Removes self-reactive lymphocytes."]
    ], 2, [
      ["List three examples of Pathologic Hyperplasia and the hormone driving each.", "Endometrial hyperplasia (estrogen), benign prostatic hyperplasia (androgen), Acromegaly (growth hormone).", [["Endometrial (estrogen)", ["endometrial", "estrogen"]], ["Benign prostatic hyperplasia (androgen) & Acromegaly (GH)", ["prostatic", "bph", "androgen", "acromegaly", "growth hormone"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 3, "L3", [
      ["Which technique helped Watson & Crick deduce DNA's 3D structure?", ["Electron microscopy", "X-ray diffraction", "PCR", "Gel electrophoresis"], 1, "Rosalind Franklin's X-ray diffraction revealed the helix."],
      ["Difference between a Nucleoside and a Nucleotide:", ["Nucleoside has phosphate", "Nucleotide adds a phosphate group", "Nucleoside is RNA only", "They are identical"], 1, "Nucleoside = sugar + base; Nucleotide = + phosphate."],
      ["Chemical groups at free 5' end vs. 3' end of a DNA strand:", ["OH at 5'; Phosphate at 3'", "Phosphate at 5'; OH at 3'", "Base at both", "Methyl at both"], 1, "Polarity runs 5'-phosphate to 3'-hydroxyl."],
      ["Alternating wider and narrower grooves on DNA's helix are:", ["Alpha and beta grooves", "Major and Minor grooves", "5' and 3' grooves", "Cis and trans grooves"], 1, "Major groove and minor groove."],
      ["Which statement about transcription copies is TRUE?", ["A single RNA copy is made before resetting", "Multiple RNA copies are transcribed simultaneously", "Transcription occurs exclusively during mitosis", "Both DNA strands yield identical mRNA copies"], 1, "Multiple RNA polymerases transcribe one gene simultaneously."],
      ["Which macromolecule–bond pairing is INCORRECT?", ["Polysaccharide – glycosidic", "Protein – peptide", "Nucleic acid backbone – hydrogen", "Phospholipid – phosphate"], 2, "The backbone is covalent phosphodiester bonds."],
      ["Which DNA function is required specifically for evolution?", ["Mutation", "Translation", "Splicing", "Capping"], 0, "Mutations generate heritable variation."],
      ["In eukaryotes, how do exons compare to introns?", ["Exons outnumber introns significantly", "Introns make up more DNA than exons", "Eukaryotic genes lack introns completely", "Exons and introns are equal in length"], 1, "Non-coding introns vastly exceed exons."],
      ["Why are introns NOT merely useless genetic load?", ["They encode ribosomal proteins directly", "They enable alternative splicing", "They halt premature DNA replication", "They assemble phospholipid membranes"], 1, "Allow multiple protein isoforms from one gene."],
      ["Which bacterial sequence aligns the ribosome on mRNA?", ["Poly-A tail", "Shine-Dalgarno sequence", "Promoter", "TATA box"], 1, "Aligns the prokaryotic 30S subunit."]
    ], 3, [
      ["Explain why Introns are NOT merely useless genetic load in eukaryotes.", "Although non-coding and spliced out, introns facilitate alternative splicing — combining exons differently to produce multiple proteins from one gene.", [["Non-coding / spliced out", ["non-coding", "removed", "splicing"]], ["Alternative splicing → multiple proteins", ["alternative", "multiple", "different", "protein"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 4, "L4", [
      ["Total meters of DNA across ~50 trillion human diploid cells:", ["2 m", "100 trillion m", "6 billion m", "3 million m"], 1, "50 trillion × 2 meters ≈ 100 trillion meters."],
      ["Two protein classes making up eukaryotic Chromatin:", ["Actin & myosin", "Histones & non-histones", "Keratin & desmin", "Tubulin & cohesin"], 1, "Basic histones package; non-histones regulate."],
      ["Which five Histone Modifications are listed in Lecture 4?", ["Replication, splicing, capping, tailing, folding", "Ac, Me, Ub, SU & Phosphorylation", "Glycolysis, lipolysis, osmosis, diffusion, pinocytosis", "Pyknosis, karyolysis, karyorrhexis, atrophy, hypertrophy"], 1, "Acetylation, Methylation, Ubiquitination, Sumoylation, Phosphorylation."],
      ["First sequenced autosome (1999) vs. smallest human autosome:", ["Chr 1 vs. X", "Chr 22 vs. 21", "Chr 21 vs. 22", "Chr 12 vs. 1"], 1, "Chr 22 sequenced Dec 1999; Chr 21 (trisomy 21 = Down syndrome) smallest."],
      ["Genome sequence difference between two human individuals:", ["~25%", "< 0.2%", "~15%", "> 50%"], 1, "Humans share >99.8% identical DNA."],
      ["Percentage of discovered human genes with unknown function:", ["< 5%", "> 50%", "10%", "100%"], 1, "Over half of discovered genes lack known functions."],
      ["How many distinct human chromosome types exist?", ["23 autosomes + 1 sex", "24 (22 autosomes + X + Y)", "46 distinct types", "20 autosomes + 4 sex"], 1, "24 distinct types; somatic cells hold 46 total."],
      ["Duration of Interphase vs. Mitosis (M stage):", ["1 hr vs. 10–22 hrs", "10–22 hrs vs. ~1 hr", "24 hrs each", "10 min each"], 1, "Interphase occupies ~90%+ of cell cycle duration."],
      ["What does 'G' stand for in G1 and G2?", ["Growth only", "Gap (check/recheck steps)", "Gene", "Gamete"], 1, "Gap checkpoints verify prior steps before proceeding."]
    ], 2, [
      ["List four major Goals of the Human Genome Project (1990–2003).", "Map/identify all genes, determine gene functions, sequence 3 billion bp, store in public databases with analysis tools.", [["Map genes & functions", ["map", "identify", "function"]], ["3 billion bp & public databases", ["3 billion", "sequence", "database", "tool"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 5, "L5", [
      ["Study of heritable phenotype changes without DNA sequence changes:", ["Genomics", "Epigenetics", "Proteomics", "Cytology"], 1, "Independent of DNA base sequence."],
      ["Protein binding 5-methylcytosine clusters keeps a gene OFF via:", ["Translation", "Methylation", "Enhancer expression", "Splicing"], 1, "CpG cytosine methylation silences promoters."],
      ["During which mitosis stage is a chromosome THICKEST?", ["Interphase", "Prophase", "Metaphase", "Anaphase"], 2, "Peak condensation occurs at metaphase."],
      ["Which of the following is NOT a non-coding RNA?", ["mRNA", "tRNA", "rRNA", "miRNA"], 0, "mRNA codes for proteins; others are non-coding."],
      ["How many distinct disease forms fall under 'Cancer'?", ["~10", "> 100", "~25", "~40"], 1, "Over 100 diseases sharing core genetic mechanisms."],
      ["Two microenvironment actions required by cancer cells:", ["Stop mitosis & shorten telomeres", "Recruit support cells & evade immunity", "Increase contact inhibition & adhesion", "Activate Rb and p53"], 1, "Tumors recruit normal stroma and suppress immune attack."],
      ["Immune/inflammatory chemicals stimulating the cell cycle:", ["Histones", "Cytokines", "Phospholipids", "Telomerases"], 1, "Cytokines and growth factors stimulate division."],
      ["How do activated normal genes prevent runaway signaling?", ["Delete their DNA", "Feedback proteins modulate each step", "Destroy plasma membrane", "Halt transcription forever"], 1, "Feedback fine-tunes receptor → 2nd messenger → nucleus."],
      ["Petri-dish cell sorting demonstrates:", ["Random blending forever", "Like cells clustering via adhesion cues", "Immediate necrosis", "Fusion into one neuron"], 1, "Cell adhesion molecules sort like cells together."],
      ["Fate of a rare normal cell dividing past threshold telomere length:", ["Becomes a neuron", "Self-destructs from chromosome breakage", "Regrows telomeres automatically", "Enters G0"], 1, "Uncapped chromosomes fuse and break chaotically."],
      ["How do autonomous cancer cells grow in vitro?", ["Flat single contact-inhibited monolayer", "Disorderly multi-layered cell piles", "Synchronized alternating G0 clusters", "Non-dividing polarized epithelial sheets"], 1, "Loss of contact inhibition produces multi-layered piles."],
      ["Why are embryonic-looking anaplastic tumors aggressive?", ["Divide slower than neurons", "Poorly recognized by immune system", "Always self-destruct", "Secrete high p53"], 1, "Embryonic antigens trigger weak immune responses."],
      ["Additional Tumor Suppressor Genes besides Rb and p53:", ["Ras, Myc, Sis, Src, and ErbB", "BRCA1/2, APC, PTEN, WT-1, and NF-1", "Tubulin, Actin, Keratin, Desmin, and Lamin", "Cyclin D, CDK4, EGF, PDGF, and VEGF"], 1, "Slide 44 lists BRCA1/2, APC, PTEN, WT-1, NF-1, VHL, p15/p16."],
      ["Three signaling levels Proto-Oncogenes can stimulate:", ["Glycolysis, oxidative phosphorylation, and lipolysis", "Receptors, 2nd messengers, and transcription factors", "Apoptosis, autophagy, and lysosomal digestion", "Chromatin packing, splicing, and telomere shortening"], 1, "Act at surface, cytoplasm (Ras), and nucleus (Myc)."],
      ["Oncogenic Ras-GTP differs from normal Ras because it:", ["Works without any receptor", "Signals continuously without growth factors", "Blocks all kinases", "Activates p53"], 1, "Locked active state drives constant proliferation."]
    ], 4, [
      ["Distinguish Somatic Cells from Germ Cells (3 differences).", "Somatic: non-gamete body tissues, undergo mitosis. Germ: form sperm/egg gametes, undergo meiosis.", [["Somatic: tissues, mitosis", ["somatic", "tissue", "mitosis"]], ["Germ: gametes, meiosis", ["germ", "gamete", "meiosis"]]]],
      ["Explain the four Physiological Concepts of normal cells (Lectures 5 & 6).", "1. Cellular Reproduction. 2. Differentiation. 3. Recognition & Adhesion. 4. The Cell Clock (telomeres/contact inhibition).", [["Reproduction & Differentiation", ["reproduction", "differentiation", "specialized"]], ["Adhesion & Cell Clock", ["adhesion", "apoptosis", "telomere", "clock", "contact inhibition"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 7, "L7", [
      ["Which four environmental changes can act as a nerve stimulus?", ["Electrical, osmotic, gravitational, and magnetic", "Electrical, thermal, chemical, and mechanical", "Thermal, photonic, hormonal, and enzymatic", "Mechanical, acoustic, metabolic, and magnetic"], 1, "All four modalities can depolarize excitable membranes."],
      ["In a resting axon, which ion distribution is present OUTSIDE vs. INSIDE?", ["High K+ outside; High Na+ inside", "High Na+ outside; High K+ and negative organic anions inside", "High Cl- inside; High organic anions outside", "High Ca2+ inside; High K+ and Na+ outside"], 1, "High extracellular fluid Na+ vs high intracellular fluid K+ and negative organic ions."],
      ["Action potential propagation along an UNMYELINATED axon:", ["Saltatory conduction", "Point-to-point conduction", "Active transport only", "Via myelin sheaths"], 1, "Local currents spread sequentially along the membrane."],
      ["Thick myelinated fibers have ___ conduction velocity than thin unmyelinated fibers.", ["Significantly lower", "Significantly higher", "Approximately equal", "Variable depending on length"], 1, "Larger diameter + myelin maximize speed."]
    ], 1, [
      ["Define Stimulus, Rheobase, Utilization time, and Chronaxie.", "Stimulus = environmental change. Rheobase = minimal threshold current. Utilization time = time for rheobase. Chronaxie = time for double rheobase.", [["Stimulus & Rheobase", ["stimulus", "rheobase", "minimal", "threshold"]], ["Utilization time & Chronaxie (2×)", ["utilization", "chronaxie", "double"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 8, "L8", [
      ["When an action potential reaches the presynaptic motor terminal:", ["K+ channels open first", "Ca2+ channels open → acetylcholine release", "Myelin thickens", "Acetylcholinesterase is destroyed"], 1, "Ca2+ influx drives synaptic vesicle exocytosis."],
      ["Why does neuromuscular junction transmission fatigue after repeated stimulation?", ["Loss of myelin", "Exhaustion of acetylcholine", "Broken Z lines", "Lack of extracellular fluid Na+"], 1, "Neurotransmitter vesicles become depleted."],
      ["Why are skeletal muscle fibers multinucleated?", ["Rapid mitosis", "Fusion of embryonic myoblasts", "Absorb other organs", "No plasma membrane"], 1, "Fusion creates long fibers unable to divide by mitosis."],
      ["In an ISOTONIC contraction, muscle tension:", ["Increases sharply", "Remains constant while length changes", "Drops to zero", "Occurs only in rigor mortis"], 1, "Iso-tonic = same tension."]
    ], 1, [
      ["List five reasons transmission is delayed at the neuromuscular junction.", "1. Acetylcholine release, 2. cleft diffusion, 3. receptor binding, 4. ↑Na+ permeability, 5. Na+ influx to firing level.", [["Acetylcholine release, diffusion, binding", ["release", "cleft", "receptor"]], ["↑Na+ permeability & influx", ["na+", "permeability", "influx", "firing"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 9, "L9", [
      ["Distribution of the 31 spinal nerve pairs:", ["7C, 12T, 5L, 5S, 2Co", "8C, 12T, 5L, 5S, 1Co", "12C, 8T, 5L, 5S, 1Co", "8C, 10T, 7L, 5S, 1Co"], 1, "Note: 7 cervical vertebrae, 8 cervical nerves."],
      ["Four cerebral lobes and two main grooves:", ["Frontal, parietal, occipital, temporal; Central & Lateral", "Anterior, posterior, medial, lateral; Dura & Pia", "Cerebellum, pons, medulla, thalamus; Sulci only", "Cervical, thoracic, lumbar, sacral"], 0, "Separated by central and lateral sulci."],
      ["Three general categories of cerebral cortex activity:", ["Excitation, inhibition, fatigue", "Motor, Sensory & Associative", "Sympathetic, parasympathetic, somatic", "Fine, gross, skilled"], 1, "Associative areas integrate info into coordinated output."],
      ["Classic signs of Increased Intracranial Pressure:", ["Low blood pressure & fast breathing", "Headache, confusion, shallow breathing, ↑blood pressure, nausea", "Muscle hypertrophy", "Miosis only"], 1, "Intracranial pressure > 15 mm Hg compresses vital centers."],
      ["Trigger zone where neuronal action potentials originate:", ["Dendrites", "Axon hillock", "Synaptic cleft", "Nucleus"], 1, "Initial segment has highest Nav density."],
      ["Typical width of a Synaptic Cleft:", ["2–3 micrometers", "200–300 angstroms", "1–2 millimeters", "50–100 micrometers"], 1, "Narrow gap for rapid neurotransmitter diffusion."],
      ["Common causes of Peripheral Neuropathy include:", ["High cerebrospinal fluid pressure, sinusitis, myopia, and stress", "Diabetes, vitamin deficiency, trauma, alcohol, and immune disease", "Migraine, tension headache, anemia, and hypotension", "Muscle hypertrophy, vagal tone, sleep, and exercise"], 1, "Causes numbness, burning pain, foot ulcers, and falls."]
    ], 2, [
      ["Describe Peripheral Neuropathy with four causes and four symptoms.", "Disease of peripheral nerves. Causes: diabetes, leprosy, vitamin deficiency, trauma, ischemia, radiation, alcohol, immune disease. Symptoms: numbness/tingling, burning pain, ulcers, difficulty walking/falls.", [["4 causes", ["diabetes", "vitamin", "alcohol", "trauma", "ischemia", "immune"]], ["4 symptoms", ["numb", "tingl", "burning", "ulcer", "fall", "walking"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 10, "L10", [
      ["Three main functions of an Autonomic Ganglion:", ["ATP, mitosis, osmosis", "Relay, distributing center, drug action site", "Filtration, hormones, digestion", "Pain detection only"], 1, "Key site for ganglionic blockers."],
      ["What is 'Tonic Activity' in the autonomic nervous system?", ["Complete autonomic silence during rest", "Continuous mild baseline autonomic activity", "Periodic firing occurring strictly during sleep", "Voluntary motor tone in skeletal muscles"], 1, "Arteriolar tone maintains blood pressure; vagal tone slows sinoatrial node."],
      ["Sympathetic vs. Parasympathetic effect on Salivary Glands:", ["Watery/vasodilation vs. Viscous/vasoconstriction", "Viscous/vasoconstriction vs. Watery/vasodilation", "Stops secretion vs. dilates pupil", "Both watery"], 1, "Both stimulate saliva, differing in viscosity & blood flow."],
      ["Sympathetic vs. Parasympathetic effect on gastrointestinal tract & Gallbladder:", ["Sympathetic contracts & Parasympathetic relaxes", "Sympathetic relaxes wall/contracts sphincters; Parasympathetic opposite", "Both increase peristalsis", "Both inhibit digestion"], 1, "Parasympathetic drives rest-and-digest."],
      ["Sympathetic metabolic actions in the Liver:", ["Glycogenesis and bile secretion", "Glycogenolysis and lipolysis", "Protein synthesis and lipid storage", "Glucose uptake and glycogen storage"], 1, "Mobilizes energy during fight-or-flight."],
      ["Sympathetic vs. Parasympathetic on Genital Organs:", ["Sympathetic: erection (vasodilation); Parasympathetic: ejaculation (vasoconstriction)", "Sympathetic: ejaculation (vasoconstriction); Parasympathetic: erection (vasodilation)", "Sympathetic: vasodilation; Parasympathetic: vasodilation", "Sympathetic: vasoconstriction; Parasympathetic: vasoconstriction"], 1, "Cooperative rather than antagonistic."],
      ["Sympathetic exception in skeletal muscle blood vessels:", ["Cholinergic sympathetic fibers cause vasodilation", "Adrenergic fibers cause complete arterial occlusion", "Parasympathetic vagal fibers cause vasoconstriction", "Skeletal muscle vessels lack autonomic innervation"], 0, "Cholinergic sympathetic fibers dilate skeletal vessels."],
      ["Ganglionic blocker acting at Nicotinic (Nn) receptors:", ["Atropine", "Nicotine (large dose)", "Propranolol", "Phentolamine"], 1, "Small dose stimulates; large dose blocks."],
      ["Drugs acting similar vs. opposite to acetylcholine:", ["Sympathomimetics vs. lytics", "Parasympathomimetics vs. lytics", "β- vs. α-blockers", "Local anesthetics"], 1, "Atropine is the classic parasympatholytic."]
    ], 2, [
      ["Explain Sympathetic Tone and Parasympathetic Tone.", "Sympathetic tone: continuous partial arteriolar vasoconstriction maintaining blood pressure & blood glucose. Parasympathetic tone: vagal tone on sinoatrial node lowering intrinsic heart rate from 120 to 70–90 bpm plus gastrointestinal tract tone.", [["Sympathetic tone (blood pressure/glucose)", ["arteriole", "vasoconstriction", "blood pressure", "glucose"]], ["Vagal tone (120→70–90 bpm)", ["vagal", "san", "120", "70", "90", "git"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 11, "L11", [
      ["Gross anatomy studying area by area vs. system by system:", ["Surface vs. Regional", "Regional vs. Systemic", "Microscopic vs. Systemic", "Histology vs. Surface"], 1, "Regional = area; Systemic = organ system."],
      ["Synonyms for Superior and Inferior:", ["Ventral; Dorsal", "Cephalic; Caudal", "Proximal; Distal", "Medial; Lateral"], 1, "Cephalic/cranial = toward head; Caudal = away."],
      ["Synonyms for Anterior and Posterior:", ["Cranial; Caudal", "Ventral; Dorsal", "Superficial; Deep", "Medial; Lateral"], 1, "Ventral = front; Dorsal = back."],
      ["Bending ventral aspects together vs. straightening:", ["Abduction; Adduction", "Flexion; Extension", "Inversion; Eversion", "Pronation; Supination"], 1, "Flexion reduces joint angle; Extension widens it."],
      ["Combining flexion, extension, abduction & adduction in a circle:", ["Rotation", "Circumduction", "Opposition", "Pronation"], 1, "Distal limb traces a cone/circle."],
      ["Organ cuts along length, right angle, and non-right angle:", ["Transverse, Oblique, Longitudinal", "Longitudinal, Transverse, Oblique", "Coronal, Sagittal, Median", "Dorsal, Ventral, Lateral"], 1, "Standard anatomical slicing orientations."],
      ["Regions flanking the Epigastric region right and left:", ["Lumbar", "Hypochondriac", "Iliac", "Pelvic"], 1, "Top row: Rt. Hypochondriac – Epigastric – Lt. Hypochondriac."],
      ["Balloon-and-fist serosa analogy: fist, inner wall, outer wall:", ["Cavity; parietal; visceral", "Organ; visceral; parietal", "Blood; pleura; peritoneum", "Diaphragm; mediastinum; heart"], 1, "Serous fluid lubricates the gap between layers."],
      ["Bones forming the Pectoral (shoulder) girdle:", ["Sternum and ribs", "Clavicle and Scapula", "Humerus and Ulna", "Sacrum and Coxal"], 1, "Pelvic girdle = coxal bones + sacrum."],
      ["Forearm bones vs. lower leg bones:", ["Humerus/Femur; Carpals/Tarsals", "Ulna/Radius; Tibia/Fibula", "Clavicle/Scapula; Patella/Femur", "Metacarpals; Phalanges"], 1, "Arm = humerus; Thigh = femur."],
      ["ONLY freely movable skull jaw bone:", ["Maxilla", "Mandible", "Zygomatic", "Frontal"], 1, "Articulates with temporal bone."],
      ["Approximate skeletal muscle count in humans:", ["206", "~680 (~320 pairs)", "1,500", "50 pairs"], 1, "206 bones vs ~680 skeletal muscles."]
    ], 3, [
      ["List five Functions of the Vertebral Column and exact region counts.", "Weight support, cord protection, nerve exit, muscle attachment, movement. 7C, 12T, 5L, 1 Sacrum (5 fused), 1 Coccyx (4 fused).", [["5 functions", ["weight", "protect", "spinal cord", "exit", "muscle", "movement"]], ["7C, 12T, 5L, Sacrum, Coccyx", ["7", "12", "5", "sacrum", "coccyx"]]]]
    ], []);

    appendScaledQuestions(QUESTIONS, 12, "L12", [
      ["Three main building blocks of a medical term:", ["Cells, tissues, organs", "Roots, Prefixes & Suffixes", "Signs, symptoms, diagnoses", "Nouns, verbs, adjectives"], 1, "Root = core meaning; prefix/suffix modify it."],
      ["Combining forms for Skin, Cell, and Disease:", ["My/o, Oste/o, Neur/o", "Dermat/o, Cyt/o, Path/o", "Gastr/o, Hepat/o, Col/o", "Pulmon/o, Bronch/o, Thorac/o"], 1, "Dermatitis, cytology, pathology."],
      ["What does 'Thoracotomy' mean?", ["Chest pain", "Incision into the chest", "Removal of lung", "Viewing airway"], 1, "thorac/o + -tomy (surgical incision)."],
      ["Difference between 'Myopathy' and 'Myositis':", ["Both bone fracture", "Muscle disease vs. inflammation", "Repair vs. removal", "Both heart enlargement"], 1, "-pathy = disease; -itis = inflammation."],
      ["What does 'Nasoplasty' mean?", ["Nose inflammation", "Surgical repair of nose", "Nose removal", "Study of nose"], 1, "-plasty = surgical repair."],
      ["Meaning of 'Tension' in Hypertension / Hypotension:", ["Slow heartbeat", "Increased stretch / pressure", "Vessel rupture", "Electrical recording"], 1, "Hyper- = high blood pressure; Hypo- = low blood pressure."]
    ], 1, [
      ["Distinguish Synergistic vs. Antagonistic drugs and give two Signs vs. two Symptoms.", "Synergistic = increased combined effect; Antagonistic = opposing. Signs (rash, heart rate, temp); Symptoms (pain, fatigue, dizziness, nausea).", [["Synergistic vs Antagonistic", ["synergistic", "together", "increased", "antagonistic", "opposing"]], ["Signs vs Symptoms", ["rash", "thermometer", "heart rate", "pain", "fatigue", "dizziness", "nausea"]]]]
    ], []);

    // =========================================================================
    // 3B. IBS REVISION 1–12 QUESTION BANK (SLIDES 2–103)
    // =========================================================================
    const REVISION_QUESTIONS = [];
    function addRevisionBatch(revId, mcqs, tfs, shorts, longs) {
      let c = REVISION_QUESTIONS.filter(q => q.lec === revId).length + 1;
      mcqs.forEach(m => REVISION_QUESTIONS.push({ id: `${revId}-Q${c++}`, lec: revId, type: "mcq", pts: 1, prompt: m[0], options: m[1], answer: m[2], explanation: m[3] }));
      tfs.forEach(t => REVISION_QUESTIONS.push({ id: `${revId}-Q${c++}`, lec: revId, type: "tf", pts: 1, prompt: t[0], answer: t[1], explanation: t[2] }));
      shorts.forEach(s => REVISION_QUESTIONS.push({ id: `${revId}-Q${c++}`, lec: revId, type: "short", pts: 3, prompt: s[0], modelAnswer: s[1], rubric: s[2].map(r => ({ label: r[0], keys: r[1] })) }));
      longs.forEach(l => REVISION_QUESTIONS.push({ id: `${revId}-Q${c++}`, lec: revId, type: "long", pts: 5, prompt: l[0], modelAnswer: l[1], rubric: l[2].map(r => ({ label: r[0], keys: r[1] })) }));
    }

    // --- REV 1 (Slides 2–31) ---
    addRevisionBatch("rev-1", [
      ["Which group lists ONLY non-membranous organelles?", ["Mitochondria, Golgi, Lysosomes, endoplasmic reticulum", "Ribosomes, Microtubules, Centrioles, Cilia", "Endosomes, Lysosomes, Plasma membrane", "Nucleus, Mitochondria, Smooth endoplasmic reticulum"], 1, "Rev Slide 2: Non-membranous include ribosomes, microtubules, filaments, centrioles, cilia, flagella."],
      ["Which group lists ONLY membranous organelles?", ["Ribosomes, centrioles, cilia, flagella", "Mitochondria, endoplasmic reticulum, Golgi, Lysosomes", "Microfilaments, microtubules, glycogen", "Chromatin, nucleolus, centrioles"], 1, "Rev Slide 2: Also plasma membrane and endosomes."],
      ["What are the three major chemical components of the plasma membrane?", ["DNA, RNA, phospholipids", "Lipids, Proteins & Carbohydrates", "Collagen, keratin, cholesterol", "Actin, tubulin, glycogen"], 1, "Rev Slide 3: Phospholipid bilayer, integral/peripheral proteins, glycolipids/glycoproteins."],
      ["The fuzzy sugar coat seen on the outer plasma membrane under electron microscopy is the:", ["Phospholipid core", "Glycocalyx", "Cytoskeleton", "Nuclear pore"], 1, "Rev Slide 4: Oligosaccharides linked to membrane lipids/proteins; aids recognition & protection."],
      ["Each phospholipid molecule in the bilayer consists of:", ["Two polar heads and one nonpolar tail", "One polar head and two nonpolar tails", "Three hydrophobic cholesterol rings", "One carbohydrate head and one protein tail"], 1, "Rev Slide 5: Hydrophilic head faces water; hydrophobic tails face inward."],
      ["Which molecules cross the membrane by Simple Diffusion?", ["Large proteins & polysaccharides", "H2O, O2, CO2 & steroids", "Charged Na+ and K+ ions", "Entire bacteria"], 1, "Rev Slide 7: Small uncharged or lipid-soluble molecules move down gradient."],
      ["Which process moves polar/charged solutes down gradient using channel or carrier proteins?", ["Simple diffusion", "Facilitated diffusion", "Active pump transport", "Exocytosis"], 1, "Rev Slide 9: Passive carrier/channel transport without ATP."],
      ["In the Na+/K+ pump (Rev Slide 10), how many ions move per cycle?", ["2 Na+ out; 3 K+ in", "3 Na+ out; 2 K+ in", "3 K+ out; 2 Na+ in", "1 Na+ out; 1 K+ in"], 1, "Rev Slide 10: Active ATP-driven transport against concentration gradients."],
      ["Correct sequence of membrane steps during Endocytosis:", ["Exocytosis → fusion → release", "Invagination → pouch → vesicle", "Diffusion → channel → osmosis", "Replication → transcription → translation"], 1, "Rev Slide 11: Extracellular material is enclosed in an intracellular vesicle."],
      ["Which endocytosis type is 'cell eating' forming a phagosome?", ["Pinocytosis", "Phagocytosis", "Receptor-mediated", "Facilitated diffusion"], 1, "Rev Slides 12–13: Occurs in specialized cells like macrophages & neutrophils."],
      ["Which endocytosis uses coated pits for selective hormone uptake?", ["Phagocytosis", "Pinocytosis", "Receptor-mediated endocytosis", "Osmosis"], 2, "Rev Slide 15: Ligands bind specific receptors inside coated pits."],
      ["Which is an example of Exocytosis from Revision Lecture 1?", ["Engulfing pneumococci", "Pancreatic enzymes, insulin & dopamine release", "Water diffusion", "Coated-pit hormone uptake"], 1, "Rev Slide 16: Secretory vesicles fuse with the plasma membrane."],
      ["Mitochondria are abundant in ___ and mainly perform ___.", ["Red blood cells; phagocytosis", "Hepatocytes; ATP production", "Bacteria; osmosis", "Fat droplets; pigment storage"], 1, "Rev Slide 17: Membranous powerhouse with cristae, matrix, DNA & ATP synthase."],
      ["Secondary lysosome fusing with an ENDOCYTOSED phagosome:", ["Autophagosome", "Heterophagosome", "Residual body", "Golgi cisterna"], 1, "Rev Slide 19: Autophagosome digests worn-out internal organelles."],
      ["Proteins making up Microtubules and Microfilaments respectively:", ["Actin and Keratin", "Tubulin and Actin", "Myosin and Collagen", "Histones and Ribosomes"], 1, "Rev Slide 20: Third component is intermediate filaments."],
      ["Organelle lacking ribosomes for lipid/steroid synthesis & drug detox:", ["Rough endoplasmic reticulum", "Smooth endoplasmic reticulum", "Golgi complex", "Lysosome"], 1, "Rev Slide 23: Also glycogenesis, Ca2+ storage & HCl formation."],
      ["Golgi cisternae incoming face vs. outgoing face:", ["Trans; Cis", "Cis; Trans", "Apical; Basal", "Rough; Smooth"], 1, "Rev Slide 24: Transport vesicles enter cis and exit trans."],
      ["Normal homeostasis values cited in Revision Slide 25:", ["35°C; pH 6.8", "37°C; pH 7.3–7.4", "39°C; pH 8.0", "36°C; pH 7.0"], 1, "Rev Slide 25: Reproductive system is the main non-homeostatic exception."],
      ["When plasma glucose falls, which pancreatic cells respond?", ["Beta cells secrete insulin", "Alpha cells secrete glucagon", "Macrophages secrete dopamine", "Hepatocytes secrete HCl"], 1, "Rev Slide 27: Glucagon raises glucose via gluconeogenesis, glycogenolysis & lipolysis."],
      ["Human body fluid intracellular fluid vs. Extracellular fluid percentages and major cations:", ["Intracellular fluid 55% (K+) | extracellular fluid 45% (Na+)", "Intracellular fluid 45% (Na+) | extracellular fluid 55% (K+)", "Intracellular fluid 80% (Cl-) | extracellular fluid 20% (Ca2+)", "Intracellular fluid 70% (Na+) | extracellular fluid 30% (K+)"], 0, "Rev Slides 30–31: Total fluids ≈ 70% of body weight."]
    ], [
      ["Osmosis", true, "Rev Slide 8"], ["Pinocytosis", false, "Rev Slides 13–14"], ["Pigments", true, "Rev Slide 21"], ["Reproductive", true, "Rev Slide 25"],
      ["Lysosomes", true, "Rev Slide 18"], ["Rough endoplasmic reticulum", true, "Rev Slide 23"], ["Feedback", false, "Rev Slides 26 & 28"], ["Extracellular fluid anions", true, "Rev Slide 31"]
    ], [
      ["List the four functions of the Glycocalyx (Rev Slide 4).", "1. Attachment to extracellular matrix. 2. Binding antigens/enzymes. 3. Cell-cell recognition. 4. Protection from injury.", [["Attachment to extracellular matrix", ["attachment", "extracellular matrix", "ecm"]], ["Binding antigens & enzymes", ["antigen", "enzyme"]], ["Recognition & protection", ["recognition", "protect", "injury"]]]],
      ["Compare Negative Feedback, Positive Feedback, and Feed-Forward with one example each.", "Negative opposes change (insulin/glucagon). Positive enhances stimulus (oxytocin in labor). Feed-forward anticipates change (salivation at smell of food; exercise respiratory rise).", [["Negative (glucose)", ["oppos", "negative", "insulin", "glucagon", "glucose"]], ["Positive (oxytocin)", ["enhance", "strengthen", "positive", "oxytocin", "childbirth", "labor"]], ["Feed-forward (salivation/exercise)", ["anticipate", "before", "salivation", "exercise"]]]],
      ["State major functions of Rough endoplasmic reticulum, Smooth endoplasmic reticulum, and Lysosomes.", "Rough endoplasmic reticulum: secretory proteins & folding/glycosylation. Smooth endoplasmic reticulum: lipid/steroid synthesis, drug detox, Ca2+ storage, HCl. Lysosomes: hydrolytic enzymes (auto-/heterophagosomes).", [["Rough endoplasmic reticulum", ["secretory", "ribosom", "folding", "glycosylation", "sulfation"]], ["Smooth endoplasmic reticulum", ["lipid", "steroid", "detox", "calcium", "hcl"]], ["Lysosomes", ["hydrolytic", "autophagosome", "heterophagosome", "macrophage"]]]],
      ["Distinguish Cytoplasmic Inclusions from the Cytoskeleton with examples.", "Inclusions: non-living stored food (glycogen, lipid) & pigments (Hb, melanin, dust, tattoo). Cytoskeleton: living network — microtubules (tubulin), microfilaments (actin), intermediate filaments.", [["Inclusions", ["non-living", "glycogen", "lipid", "hemoglobin", "melanin", "carotene", "tattoo"]], ["Cytoskeleton", ["tubulin", "actin", "intermediate", "morphology", "motion"]]]],
      ["List the 4 Homeostatic Control components and explain pancreas response to HIGH glucose.", "Variable → Sensor/Receptor → Control Center → Effector. High glucose → Beta cells secrete insulin → ↑uptake, ↑glycogen synthesis, ↓gluconeogenesis.", [["4 components", ["variable", "sensor", "receptor", "control center", "integrating", "effector"]], ["Beta cells → insulin", ["beta", "insulin", "uptake", "glycogen", "gluconeogenesis"]]]]
    ], [
      ["Explain Passive (3 types), Active, and Bulk Transport across the plasma membrane.", "Passive: simple diffusion, osmosis, facilitated diffusion. Active: ATP against gradient (Na+/K+ pump). Bulk: Endocytosis (phagocytosis, pinocytosis, receptor-mediated) & Exocytosis (enzymes, insulin, dopamine).", [["Passive (3)", ["simple diffusion", "osmosis", "facilitated", "channel", "carrier"]], ["Active & pump", ["active", "against", "atp", "pump"]], ["Endo/Exocytosis", ["phagocytosis", "pinocytosis", "receptor", "exocytosis", "insulin", "dopamine"]]]],
      ["Compare Membranous vs. Non-membranous organelles and roles of Mitochondria, endoplasmic reticulum, Golgi, Lysosomes.", "Non-membranous: ribosomes, microtubules, filaments, centrioles, cilia, flagella. Membranous: membrane, mitochondria (ATP), rough endoplasmic reticulum, smooth endoplasmic reticulum, Golgi (cis/trans), lysosomes.", [["Membranous vs non-membranous", ["membranous", "non-membranous", "ribosom", "centriole", "mitochondria"]], ["Mitochondria & Lysosomes", ["atp", "hepatocyte", "hydrolytic", "autophagosome", "heterophagosome"]], ["Rough endoplasmic reticulum, smooth endoplasmic reticulum, Golgi", ["rer", "ser", "detox", "golgi", "cis", "trans"]]]]
    ]);

    // --- REV 2 (Slides 32–45) ---
    addRevisionBatch("rev-2", [
      ["Distinction between Hypoxia and Ischemia:", ["Blood flow deficiency vs. oxygen deficiency", "Oxygen deficiency vs. blood flow deficiency", "Chemical toxicity vs. radiation injury", "Reversible swelling vs. apoptotic shrinkage"], 1, "Rev Slide 33: Hypoxia = ↓O2; Ischemia = ↓blood flow."],
      ["Anaphylaxis and autoimmune disease fall under which injury cause?", ["Infections", "Immunological reactions", "Physical agents", "Aging"], 1, "Rev Slide 33: Loss of immune tolerance causes autoimmune disease."],
      ["HbS (sickle cell) and inborn errors of metabolism fall under:", ["Chemical agents", "Genetic defects", "Nutritional defects", "Physical agents"], 1, "Rev Slide 33: Inherited genetic abnormalities."],
      ["Obesity → T2DM and fat → atherosclerosis fall under:", ["Chemical agents", "Nutritional defects", "Immunological reactions", "Physical agents"], 1, "Rev Slide 33: Also includes vitamin deficiencies."],
      ["Direct result of Na+ pump failure during ATP depletion:", ["Na+/Ca2+ out; K+ in", "Na+/Ca2+/H2O in; K+ out & swelling", "Increased protein synthesis", "Decreased lactic acid"], 1, "Rev Slides 34–35: Causes endoplasmic reticulum/cell swelling, loss of microvilli, blebs."],
      ["Anaerobic glycolysis during ischemic ATP depletion causes:", ["↑Glycogen & ↑pH", "↓Glycogen, ↑lactic acid & ↓pH", "↑Protein synthesis", "Na+/Ca2+ efflux"], 1, "Rev Slides 34–35: Lower pH clumps nuclear chromatin."],
      ["How does ATP depletion impair protein synthesis?", ["↑Ribosome binding", "Detachment of ribosomes", "Doubles mRNA", "Activates telomerase"], 1, "Rev Slides 34–35: Detached ribosomes drop protein output."],
      ["Mitochondrial Permeability Transition leads to:", ["↑ATP production", "Cytochrome c release → apoptosis", "Immediate hyperplasia", "Ribosome attachment"], 1, "Rev Slide 36: Triggered by ↑Ca2+, oxidative stress, lipid peroxidation."],
      ["TWO intracellular stores releasing Ca2+ during injury:", ["Lysosomes and Golgi", "Mitochondria and endoplasmic reticulum", "Ribosomes and nucleolus", "Peroxisomes and cilia"], 1, "Rev Slide 37: Plus Ca2+ influx from extracellular fluid."],
      ["Ca2+-activated enzyme degrading membrane phospholipids:", ["ATPase", "Phospholipase", "Protease", "Endonuclease"], 1, "Rev Slide 37: Reduces membrane phospholipid content."],
      ["Ca2+-activated enzyme disrupting membrane & cytoskeletal proteins:", ["ATPase", "Phospholipase", "Protease", "Endonuclease"], 2, "Rev Slide 37: Breaks structural proteins."],
      ["Ca2+-activated enzyme causing nuclear chromatin damage:", ["ATPase", "Phospholipase", "Protease", "Endonuclease"], 3, "Rev Slide 37: ATPase lowers ATP; Endonuclease damages DNA."],
      ["Three Toxic reactive oxygen species named in Revision Lecture 2:", ["O2, CO2, H2O", "Superoxide, hydroxyl, H2O2", "Lactic acid, phosphate, sulfate", "Na+, K+, Ca2+"], 1, "Rev Slide 38: Often generated by radiation and chemicals."],
      ["Cause of Altered Cell Membrane Permeability (Mechanism 4):", ["Excess intracellular ATP accumulation", "Decreased energy and membrane distortion", "Increased glycogen synthesis and storage", "Compensatory mitotic hyperplasia"], 1, "Rev Slide 38: Worsens ionic leaks."],
      ["Decrease in cell size/function (bed rest, menopause, starvation):", ["Hypertrophy", "Atrophy", "Hyperplasia", "Metaplasia"], 1, "Rev Slides 39 & 41: Adaptive shrinkage."],
      ["Exercise muscle, single kidney enlargement & left ventricular in hypertension:", ["Atrophy", "Hypertrophy", "Metaplasia", "Dysplasia"], 1, "Rev Slide 41: Physiologic, compensatory, and pathologic hypertrophy."],
      ["Hyperplasia is vital in which physiological processes?", ["Denervation & starvation", "Wound healing & vessel proliferation", "Programmed cell death", "Neuron replication"], 1, "Rev Slide 42: Only occurs in mitotic cells."],
      ["Monocytes migrating into inflamed tissue becoming macrophages:", ["Pathologic metaplasia", "Physiologic metaplasia", "Dysplasia", "Necrosis"], 1, "Rev Slide 44: Normal, transient switch."],
      ["Airway ciliated columnar replaced by stratified squamous:", ["Physiologic hypertrophy", "Pathologic metaplasia", "Atrophy", "Apoptosis"], 1, "Rev Slide 44: Response to extrinsic toxin/stressor."],
      ["TWO most common anatomical sites of Dysplasia:", ["Heart and skeletal muscle", "Respiratory tract and Cervix", "Liver and kidney", "Brain and bone"], 1, "Rev Slide 45: Metaplastic squamous airway & HPV cervix."]
    ], [
      ["Mild injury", true, "Rev Slide 39"], ["Necrosis", false, "Rev Slide 40"], ["Hyperplasia", false, "Rev Slide 42"], ["Metaplasia", true, "Rev Slide 44"],
      ["Aging", true, "Rev Slide 33"], ["Irreversible", true, "Rev Slide 40"], ["Cancer", false, "Rev Slide 43"], ["Dysplasia", true, "Rev Slide 45"]
    ], [
      ["Name all four enzymes activated by increased cytosolic Ca2+ and their effects (Rev Slide 37).", "ATPases (↓ATP), Phospholipases (↓phospholipids), Proteases (membrane/cytoskeleton disruption), Endonucleases (nuclear chromatin damage). Sources: Extracellular fluid influx, mitochondria, endoplasmic reticulum.", [["Ca2+ sources", ["mitochondria", "endoplasmic", "er", "influx"]], ["ATPase & Phospholipase", ["atpase", "phospholipase", "phospholipid"]], ["Protease & Endonuclease", ["protease", "cytoskelet", "endonuclease", "chromatin", "dna"]]]],
      ["Trace the 3 branches of Ischemic ATP Depletion (Rev Slides 34–35).", "1. ↓Na+ pump → swelling, blebs, loss of microvilli. 2. ↑Anaerobic glycolysis → ↓glycogen, ↑lactic acid, ↓pH, chromatin clumping. 3. Ribosome detachment → ↓protein synthesis.", [["Na+ pump branch", ["na+", "swelling", "microvilli", "bleb"]], ["Anaerobic branch", ["anaerobic", "lactic", "ph", "chromatin"]], ["Ribosome branch", ["ribosom", "protein synthesis"]]]],
      ["List 3 Atrophy examples and contrast Physiologic vs. Pathologic Metaplasia.", "Atrophy: bed rest/denervation, menopause breasts, starvation. Physiologic metaplasia: monocytes→macrophages. Pathologic: airway columnar→squamous.", [["Atrophy examples", ["bed rest", "denervation", "menopause", "malnourish", "starv"]], ["Physiologic metaplasia", ["monocyte", "macrophage", "transient"]], ["Pathologic metaplasia", ["squamous", "columnar", "respiratory", "toxin"]]]],
      ["Compare Hypertrophy and Hyperplasia.", "Hypertrophy = ↑size (exercise, single kidney, left ventricular). Hyperplasia = ↑number via mitosis in mitotic cells (liver, kidney, wound healing).", [["Hypertrophy", ["size", "exercise", "kidney", "ventricular"]], ["Hyperplasia", ["number", "mitosis", "liver", "connective", "wound"]]]],
      ["Define Dysplasia and its relationship to cancer (Rev Slide 45).", "Abnormal size, shape & appearance due to chronic irritation; not yet cancerous, possibly reversible, can progress to cancer (respiratory tract, HPV cervix).", [["Abnormal cells / irritation", ["abnormal", "size", "shape", "chronic", "irritation"]], ["Reversible / pre-cancerous", ["not cancer", "reversible", "cancerous", "malignant"]], ["Common sites", ["respiratory", "cervix", "hpv"]]]]
    ], [
      ["Outline cell injury causes, common mechanisms, and Reversible vs. Irreversible outcomes.", "Causes: hypoxia/ischemia, chemical, physical, immune, infections, genetic, nutritional, aging. Mechanisms: ATP depletion, mitochondrial permeability transition, Ca2+ overload, permeability, reactive oxygen species. Reversible → adaptation; Irreversible → Necrosis/Apoptosis.", [["Causes", ["hypoxia", "ischemia", "chemical", "physical", "immun", "genetic", "nutritional", "aging"]], ["Mechanisms", ["atp", "lactic", "mpt", "cytochrome", "phospholipase", "protease", "endonuclease", "ros"]], ["Reversible vs Irreversible", ["reversible", "irreversible", "necrosis", "apoptosis"]]]],
      ["Compare Atrophy, Hypertrophy, Hyperplasia, Metaplasia, and Dysplasia with one example each.", "Atrophy (bed rest), Hypertrophy (left ventricular/exercise), Hyperplasia (wound healing/benign prostatic hyperplasia), Metaplasia (airway squamous), Dysplasia (HPV cervix).", [["Atrophy & Hypertrophy", ["atrophy", "hypertrophy", "bed rest", "exercise", "ventricular"]], ["Hyperplasia & Metaplasia", ["hyperplasia", "mitosis", "metaplasia", "squamous", "macrophage"]], ["Dysplasia", ["dysplasia", "abnormal", "respiratory", "cervix", "hpv"]]]]
    ]);

    // --- REV 3 (Slides 46–61) ---
    addRevisionBatch("rev-3", [
      ["Central Dogma process preserving DNA → DNA across generations:", ["Transcription", "Replication", "Translation", "Alternative splicing"], 1, "Rev Slide 47: Genome duplication."],
      ["Process transferring DNA → RNA (sometimes reversible):", ["Replication", "Transcription", "Translation", "Splicing"], 1, "Rev Slide 47: Translation (RNA→protein) is irreversible."],
      ["Locations of Transcription vs. Translation in eukaryotes:", ["Cytoplasm vs. Nucleus", "Nucleus vs. Cytoplasmic ribosomes", "Both in nucleolus", "Both in lysosomes"], 1, "Rev Slide 47: mRNA exits nuclear envelope to ribosomes."],
      ["Phosphate attaches to carbon ___ and nitrogenous base to carbon ___ on pentose:", ["C-1; C-5", "C-5; C-1", "C-2; C-3", "C-3; C-4"], 1, "Rev Slide 48: Nucleotide architecture."],
      ["Which two nitrogenous bases are Purines?", ["Cytosine & Thymine", "Adenine & Guanine", "Uracil & Cytosine", "Thymine & Uracil"], 1, "Rev Slide 48: C, T, U are pyrimidines."],
      ["Structural difference distinguishing 2-Deoxyribose from Ribose:", ["6 carbons", "Lacks -OH on 2' carbon", "No phosphate site", "Contains uracil"], 1, "Rev Slide 49: Has -H at C-2' instead of -OH."],
      ["Direction of carbon numbering on the pentose sugar ring:", ["Counter-clockwise (5'→1')", "Clockwise (1'→5')", "Alternating odd then even", "From phosphate inward (5'→2')"], 1, "Rev Slide 49."],
      ["Covalent phosphodiester bond on DNA backbone links:", ["C-1' to C-2'", "3'-C to 5'-C", "A directly to T", "Two phosphates"], 1, "Rev Slide 50."],
      ["Hydrogen bonds holding C–G vs. A–T together:", ["C–G: 2; A–T: 3", "C–G: 3; A–T: 2", "C–G: 4; A–T: 2", "C–G: 3; A–T: 1"], 1, "Rev Slide 51."],
      ["Locally unwound DNA region where transcription occurs:", ["Replication fork", "Transcription bubble", "Nucleosome core", "Poly-A tail"], 1, "Rev Slide 53."],
      ["Enzyme copying DNA into pre-mRNA/mRNA:", ["DNA ligase", "RNA polymerase", "Telomerase", "Phospholipase"], 1, "Rev Slides 52 & 55."],
      ["Newly synthesized RNA is complementary to ___ and matches ___ (U for T):", ["Coding; Template", "Template; Coding", "5' untranslated region; 3' untranslated region", "Antiparallel; Poly-A"], 1, "Rev Slide 54."],
      ["For Coding strand 5'-ATGATCTCGTAA-3', what is the mRNA and Start/Stop?", ["5'-AUGAUCUCGUAA-3' (AUG, UAA)", "5'-TACTAGAGCATT-3' (TAC, ATT)", "5'-UACUAGAGCAUU-3' (UAC, AUU)", "5'-AUGAUCUCGUAG-3' (AUC, UAG)"], 0, "Rev Slides 53–54 & 60: Replace T→U on coding strand; Start = AUG, Stop = UAA."],
      ["DNA region where RNA polymerase binds to start transcription:", ["Terminator", "Promoter", "3' untranslated region", "Intron"], 1, "Rev Slide 55."],
      ["Mature mRNA region recognized by ribosome to initiate translation:", ["3' untranslated region", "5' untranslated region", "Poly-A tail", "Intron"], 1, "Rev Slide 57: 3' untranslated region is critical for termination."],
      ["Primary outcome of Alternative Splicing:", ["Destroys mRNA", "One gene codes for multiple proteins", "Replicates DNA twice", "Prevents ribosome binding"], 1, "Rev Slide 58: Produces Protein A, B, C."],
      ["Codon totals: amino acid codons, STOP codons, START codon:", ["64; 0; UAA", "61; 3; AUG", "20; 3; UGA", "61; 1; AUG"], 1, "Rev Slide 60: Stops are UAA, UAG, UGA; AUG = Met."],
      ["RNA type made by the nucleolus that assembles amino acids:", ["mRNA", "rRNA", "tRNA", "miRNA"], 1, "Rev Slide 61."],
      ["RNA type transporting a specific amino acid to the ribosome:", ["mRNA", "rRNA", "tRNA", "siRNA"], 2, "Rev Slide 61."],
      ["Small RNAs regulating which genes get expressed:", ["mRNA & rRNA", "siRNA & miRNA", "tRNA & rRNA", "mRNA & tRNA"], 1, "Rev Slide 61."]
    ], [
      ["DNA helix", true, "Rev Slide 51"], ["Promoter/Term", true, "Rev Slides 55–56"], ["Alt splicing", true, "Rev Slide 58"], ["Read dir", false, "Rev Slide 60"],
      ["Translation irrev", true, "Rev Slide 47"], ["H-bond", false, "Rev Slide 51"], ["Untranslated regions", false, "Rev Slide 57"], ["Stop codons", true, "Rev Slide 60"]
    ], [
      ["From Coding 5'-TACGCTGCCCAAGCA-3' (Rev Slide 56), write the RNA sequence and explain.", "5'-UACGCUGCCCAAGCA-3'. Matches coding strand with U replacing T; complementary to template.", [["5'-UACGCUGCCCAAGCA-3'", ["uacgcugcccaagca"]], ["Template/coding + U for T", ["template", "coding", "uracil", "u", "t"]]]],
      ["List the 4 steps of Transcription and roles of Promoter, Bubble, and Terminator.", "Initiation, Elongation, Termination, Post-transcriptional mod. Bubble = unwound DNA; Promoter = start; Terminator = stop.", [["4 steps", ["initiation", "elongation", "termination", "modification"]], ["Bubble", ["bubble", "unwind"]], ["Promoter & Terminator", ["promoter", "terminator"]]]],
      ["Explain the 5 parts of mature mRNA and roles of 5' and 3' untranslated regions (Rev Slide 57).", "5' Cap, 5' untranslated region (ribosome binding/initiation), CDS, 3' untranslated region (termination), 3' Poly-A tail.", [["5 parts", ["cap", "5' utr", "cds", "coding", "3' utr", "poly"]], ["5' & 3' untranslated region roles", ["ribosome", "initiation", "termination"]]]],
      ["Describe DNA vs. RNA nucleotide differences and the two stabilizing bonds.", "2-deoxyribose + T vs Ribose + U. Covalent 3'-5' phosphodiester backbone & H-bonds (A-T 2, G-C 3).", [["Sugar & bases", ["deoxyribose", "ribose", "2'", "uracil", "thymine"]], ["Bonds", ["phosphodiester", "hydrogen", "3", "2"]]]],
      ["Distinguish mRNA, rRNA, tRNA, siRNA, and miRNA (Rev Slide 61).", "mRNA carries code; rRNA (nucleolus) assembles amino acids; tRNA transports amino acids; siRNA & miRNA regulate gene expression.", [["mRNA, rRNA, tRNA", ["mrna", "rrna", "nucleolus", "trna", "amino acid"]], ["siRNA & miRNA", ["sirna", "mirna", "regulat", "expression"]]]]
    ], [
      ["Explain the Central Dogma and outline key steps of Transcription and Translation.", "Replication (DNA→DNA), Transcription (DNA→RNA, promoter→terminator, splicing/cap/poly-A), Translation (ribosomes, 5'→3', AUG start, UAA/UAG/UGA stop, tRNA).", [["Central Dogma", ["replication", "transcription", "translation"]], ["Transcription", ["promoter", "rna polymerase", "template", "terminator"]], ["Translation", ["ribosome", "aug", "stop", "trna"]]]],
      ["Compare Transcription and Translation (location, machinery, signals, products).", "Transcription: nucleus, RNA pol, promoter/terminator, mRNA. Translation: cytoplasm/ribosome, AUG/stop codons, tRNA, polypeptide.", [["Transcription", ["nucleus", "rna polymerase", "promoter", "terminator", "mrna"]], ["Translation", ["cytoplasm", "ribosome", "aug", "stop", "trna", "polypeptide"]]]]
    ]);

    // --- REV 4 (Slides 62–77) ---
    addRevisionBatch("rev-4", [
      ["Primary function of Chromatin:", ["Synthesizing mRNA", "Packaging DNA compactly", "Translating polypeptides", "Degrading lysosomes"], 1, "Rev Slide 62: Prevents long DNA strands from tangling."],
      ["Why do histones form ionic bonds with DNA?", ["Rich in negative phosphates", "Positive lysine/arginine bind negative DNA", "DNA contains lysine", "Histones are lipids"], 1, "Rev Slide 63: Basic proteins at physiological pH."],
      ["How are Epigenetic phenomena defined (Rev Slide 66)?", ["Permanent DNA sequence changes", "Gene expression changes independent of DNA sequence", "Chromosome loss in meiosis", "Ribosome errors"], 1, "Rev Slide 66: Non-genetic influence on chromatin & expression."],
      ["In Interphase, which phase immediately follows S phase to prepare for mitosis?", ["G0 phase", "G1 phase", "G2 phase", "Telophase"], 2, "Rev Slide 71: Order is G1 → S → G2 → M."],
      ["Effect of DNA methylation vs. demethylation on a gene promoter:", ["ON vs. OFF", "OFF (silenced) vs. ON (activated)", "Both delete the gene", "Neither has an effect"], 1, "Rev Slide 64."],
      ["Three Histone Modifications illustrated in Rev Slide 64:", ["Replication, transcription, translation", "Methylation, Acetylation & Phosphorylation", "Glycolysis, lipolysis, osmosis", "Pyknosis, karyolysis, karyorrhexis"], 1, "Rev Slide 64."],
      ["How do 21–25 nt RNAi fragments reduce gene expression?", ["Mutate DNA bases", "Tag complementary mRNA for degradation", "Stop mitosis", "Methylate histones"], 1, "Rev Slide 65."],
      ["Three core mechanisms of epigenetic regulation (Rev Slide 67):", ["Replication, transcription, translation", "Histone mod, RNAi & DNA methylation", "Crossing over, assortment, mitosis", "Atrophy, hypertrophy, hyperplasia"], 1, "Rev Slide 67."],
      ["Alternate gene versions at the same locus on homologous chromosomes:", ["Codons", "Alleles", "Histones", "Introns"], 1, "Rev Slide 68: e.g., Brown vs. Blue eye color allele."],
      ["Difference between Diploid (2n) and Haploid (n):", ["1 set per chromosome vs. 2 sets", "2 homologous sets vs. 1 set", "4 homologous sets vs. 2 sets", "23 total chromosomes vs. 46 total"], 1, "Rev Slide 69: Human 2n = 46; n = 23."],
      ["Genotype vs. Phenotype definitions (Rev Slide 70):", ["Observable outlook vs. DNA sequence", "DNA genetic info vs. observable outlook", "RNA transcript vs. protein folding", "Chromatin packing vs. epigenetic silencing"], 1, "Rev Slide 70."],
      ["TWO main parts of the Cell Cycle:", ["Meiosis I and II", "Interphase and Mitosis", "Transcription and Translation", "Atrophy and Hypertrophy"], 1, "Rev Slide 71: Interphase = G0/G1/S/G2; M = P/M/A/T."],
      ["During which Interphase stage does DNA Replication occur?", ["G0", "G1", "S phase", "G2"], 2, "Rev Slide 71."],
      ["Germ cells undergoing Meiosis to produce gametes:", ["Hepatocytes & neurons", "Primary oocytes & spermatocytes", "Macrophages & neutrophils", "Skeletal muscle fibers"], 1, "Rev Slide 72."],
      ["Daughter cells and chromosomes produced by Meiosis:", ["2 diploid (46)", "4 haploid (23)", "1 diploid (46)", "4 diploid (46)"], 1, "Rev Slide 72."],
      ["Proteins holding chromosomes together near crossover site:", ["Keratin", "Cohesin proteins", "Hemoglobin", "Tubulin"], 1, "Rev Slide 73."],
      ["Two meiotic events generating genetic diversity:", ["Mitosis & cytokinesis", "Crossing over & Independent assortment", "Methylation & splicing", "Transcription & translation"], 1, "Rev Slide 73."],
      ["MOST common type of DNA mutation:", ["Whole-chromosome deletion", "Point mutation", "Polyploidy", "Telomere duplication"], 1, "Rev Slide 75: Single base substitution."],
      ["DNA change CAA → CAT still encoding Valine (Rev Slide 76):", ["Silent mutation", "Missense mutation", "Nonsense mutation", "Frameshift mutation"], 0, "Rev Slide 76: Code degeneracy prevents amino acid change."],
      ["Changing ATG-GAA (Glu) to ATG-TAA (STOP) (Rev Slide 77):", ["Silent mutation", "Missense mutation", "Nonsense mutation", "Epigenetic change"], 2, "Rev Slide 77: Yields truncated/non-functional protein."]
    ], [
      ["Nucleosome", true, "Rev Slide 63"], ["Epigenetics", false, "Rev Slide 66"], ["Meiosis I/II", true, "Rev Slide 72"], ["Mutation", true, "Rev Slide 74"],
      ["Salt dissoc", true, "Rev Slide 63"], ["Crossover", true, "Rev Slide 73"], ["Proofreading", false, "Rev Slide 74"], ["Missense", false, "Rev Slide 77"]
    ], [
      ["Explain the three epigenetic mechanisms in Revision Lecture 4 (Slides 64–67).", "DNA methylation (silences CpG promoters), histone modifications (Ac, Me, P), RNAi (21–25 nt miRNA/siRNA degrades complementary mRNA).", [["DNA methylation", ["methylation", "silenc", "off", "demethyl"]], ["Histone mods", ["histone", "acetylation", "phosphorylation"]], ["RNAi", ["rnai", "mirna", "sirna", "degrad"]]]],
      ["Describe Nucleosome structure and Histone–DNA binding (Rev Slide 63).", "Positive lysine/arginine histones bind negative DNA phosphates. Nucleosome (~200 bp w/ linker) wraps 146 bp around H2A, H2B, H3, H4 octamer.", [["Charge & binding", ["positive", "lysine", "arginine", "ionic", "phosphate"]], ["Octamer + 146 bp", ["octamer", "h2a", "h2b", "h3", "h4", "146", "200"]]]],
      ["Define Homologous Chromosomes, Diploid, Haploid, Genotype, and Phenotype.", "Homologs carry alleles at same locus. Diploid (2n) = 2 sets; Haploid (n) = 1 set. Genotype = DNA info; Phenotype = outlook.", [["Homologs/alleles", ["homologous", "allele", "locus"]], ["Diploid vs Haploid", ["diploid", "haploid", "two", "one"]], ["Genotype vs Phenotype", ["genotype", "phenotype", "outlook", "dna"]]]],
      ["Contrast Meiosis I vs. Meiosis II and explain genetic diversity.", "Meiosis I separates homologous pairs; Meiosis II separates sister chromatids → 4 haploid (23). Diversity: crossing over & independent assortment.", [["Meiosis I vs II", ["meiosis i", "homologous", "meiosis ii", "chromatid", "haploid"]], ["Diversity", ["crossing over", "recombination", "independent assortment", "metaphase i"]]]],
      ["Compare Silent, Missense, and Nonsense point mutations with examples.", "Silent (CAA→CAT, Val — no change), Missense (TGG→TGT, Trp→Cys — changes amino acid), Nonsense (GAA→TAA — premature STOP).", [["Silent", ["silent", "degenerate", "same", "val"]], ["Missense", ["missense", "amino acid", "change"]], ["Nonsense", ["nonsense", "stop", "non-functional", "nonfunctional"]]]]
    ], [
      ["Describe Chromatin packaging, the Cell Cycle, and Meiosis.", "Chromatin (histone octamer H2A-H4, 146 bp). Cell cycle: Interphase (G0, G1, S, G2) & Mitosis (P, M, A, T). Meiosis: 4 haploid gametes via crossing over & independent assortment.", [["Chromatin", ["chromatin", "histone", "octamer", "146", "lysine"]], ["Cell cycle", ["interphase", "g0", "g1", "s", "g2", "mitosis"]], ["Meiosis", ["meiosis", "haploid", "23", "crossing over", "independent assortment"]]]],
      ["Define Epigenetics (3 mechanisms) and contrast with Point Mutations.", "Epigenetics changes expression without altering DNA sequence (methylation, histone mods, RNAi). Point mutations alter base sequence (silent, missense, nonsense).", [["Epigenetics def", ["epigenetic", "independent", "sequence"]], ["3 mechanisms", ["methylation", "histone", "acetylation", "rnai", "mirna"]], ["Point mutations", ["silent", "missense", "nonsense", "stop"]]]]
    ]);

    // --- REV 5 & 6 (Slides 78–103) ---
    addRevisionBatch("rev-5", [
      ["Distinction between Germline and Somatic mutations:", ["Germline only in breast; nonheritable", "Germline in gametes; heritable", "Somatic passed to all offspring", "Somatic only in gametes"], 1, "Rev Slide 79: Germline affects all offspring cells."],
      ["Percentages of Sporadic, Familial & Hereditary cancer:", ["5–10%; 10–20%; 70–85%", "70–85%; 10–20%; 5–10%", "10–20%; 70–85%; 5–10%", "50–60%; 25–30%; 15–20%"], 1, "Rev Slide 80."],
      ["Familial cancer (10–20%) clustering is caused by:", ["Germline mutations only", "Genes or shared environment/diet/lifestyle", "Purely viral infections", "Telomerase deficiency"], 1, "Rev Slide 80."],
      ["FOUR principal regulatory gene classes targeted in cancer:", ["Histones, ribosomes, lysosomes, and gap junctions", "Proto-oncogenes, tumor suppressor genes, apoptosis, and DNA repair", "Ras, Myc, cyclins, and telomerases", "mRNA, tRNA, rRNA, and miRNA genes"], 1, "Rev Slide 82."],
      ["TWO broad gene categories controlling the cell cycle:", ["Histones & Endonucleases", "Tumor suppressor genes & Proto-Oncogenes", "rRNA & tRNA", "Keratins & Desmin"], 1, "Rev Slide 84."],
      ["How do physical cues help neighboring normal cells?", ["Mutate p53", "Local chemicals & Gap Junctions", "Secrete telomerase", "Destroy receptors"], 1, "Rev Slide 86."],
      ["Normal function of cytoplasmic Ras protein:", ["Digests organelles", "Relays growth-factor receptor signals", "Acts as master brake", "Shortens telomeres"], 1, "Rev Slide 87: 2nd messenger signaling to nuclear transcription."],
      ["First human oncogene Ras discovery & tumor fraction:", ["Colorectal; 75%", "Bladder cancer; ~1/4 of tumors", "Osteosarcoma; 70%", "Lung; 50%"], 1, "Rev Slide 88."],
      ["How do Tumor Suppressor Genes oppose 2nd messengers?", ["Produce excess cyclins", "Slow/stop Ras & signal cascade", "Activate Myc constantly", "Secrete ectopic antidiuretic hormone"], 1, "Rev Slide 89."],
      ["Rb locus mutations occur in up to 70% of:", ["Colorectal cancer", "Osteosarcoma", "Melanoma", "Leukemia"], 1, "Rev Slide 90: Also retinoblastoma, bladder, breast, SCLC, pancreas."],
      ["p53 mutations occur in ___ colorectal & ___ all tumor types:", ["10%; 5%", "75%; 50%", "50%; 75%", "100%; 90%"], 1, "Rev Slide 91: Most common genetic cause of human cancer."],
      ["What proteins do Myc proto-oncogenes encode?", ["Cell adhesion molecules", "Transcription factors", "Hydrolytic enzymes", "Membrane phospholipids"], 1, "Rev Slide 93: Active only with growth factors normally."],
      ["Identified oncogenes count & when they become problematic:", ["5; foreign viral genes", "~70; normal genes damaged by carcinogens", "500; gametes only", "10; neurons only"], 1, "Rev Slide 94."],
      ["MORE likely vs. UNLIKELY cells to turn cancerous:", ["Neurons vs. skin and mucosal cells", "Skin and mucosal cells vs. neurons", "Cardiac myocytes vs. intestinal epithelium", "Skeletal myocytes vs. bone marrow"], 1, "Rev Slide 97."],
      ["Surface proteins anchoring like cells together:", ["Gap junctions", "Cell Adhesion Molecules", "Cyclins", "Telomerases"], 1, "Rev Slide 98."],
      ["Two tumor suppressor gene proteins halting division after telomere shortening:", ["Ras & Myc", "Rb & p53", "Insulin & Glucagon", "Actin & Myosin"], 1, "Rev Slide 99."],
      ["Why is cancer cells occupying S & M stages important?", ["Prevents metastasis", "Vital when selecting treatment", "Restores gap junctions", "Stops telomerase"], 1, "Rev Slide 101."],
      ["Term for cancer cells becoming independent of growth controls:", ["Atrophy", "Autonomy", "Homeostasis", "Differentiation"], 1, "Rev Slide 101."],
      ["Ectopic hormones frequently secreted by anaplastic lung cancer:", ["Insulin & glucagon", "Antidiuretic hormone or parathormone", "Estrogen & testosterone", "Oxytocin"], 1, "Rev Slide 102."],
      ["How does Telomerase contribute to immortality?", ["Degrades cyclins", "Replaces shortened telomeres", "Activates Rb & p53", "Restores differentiation"], 1, "Rev Slide 103."]
    ], [
      ["Germline", true, "Rev Slide 79"], ["Cyclins", true, "Rev Slide 94"], ["Neurons", false, "Rev Slide 97"], ["Telomere", true, "Rev Slide 99"],
      ["Rb brake", true, "Rev Slide 90"], ["Myc normal", false, "Rev Slide 93"], ["Anaplasia", true, "Rev Slide 102"], ["Derangement", true, "Rev Slide 100"]
    ], [
      ["Compare Hereditary, Familial, and Sporadic cancer percentages and causes (Rev Slides 79–80).", "Hereditary 5–10% (germline). Familial 10–20% (genes/shared diet/lifestyle). Sporadic 70–85% (chance/somatic mutations).", [["Hereditary 5–10%", ["5", "10", "hereditary", "germline", "inherited"]], ["Familial 10–20%", ["10", "20", "familial", "diet", "lifestyle", "environment"]], ["Sporadic 70–85%", ["70", "85", "sporadic", "somatic", "chance"]]]],
      ["List 5 normal controls of Cellular Reproduction and explain Ras & Myc.", "Hormones/GF, gap junctions, 2nd messengers (Ras), tumor suppressor genes (Rb/p53), proto-oncogenes (Myc).", [["5 controls", ["hormone", "gap junction", "second messenger", "suppressor", "proto-oncogene"]], ["Ras (bladder, 1/4)", ["ras", "bladder", "1/4", "25%"]], ["Myc (TF)", ["myc", "transcription factor", "growth factor"]]]],
      ["Compare Rb and p53 Tumor Suppressor Genes (Rev Slides 90–91).", "Rb = master brake (retinoblastoma, 70% osteosarcoma). p53 = pause/apoptosis (75% colorectal, 50% all cancers).", [["Rb details", ["rb", "master brake", "retinoblastoma", "osteosarcoma", "70"]], ["p53 mechanism", ["p53", "pause", "apoptosis"]], ["p53 %", ["75", "50", "colorectal"]]]],
      ["Explain how Carcinogens turn Proto-Oncogenes into Oncogenes (Rev Slide 94).", "DNA damage overstimulates (~70) normal genes → excess cyclins interfere with tumor suppressor genes → lost balance.", [["~70 normal genes", ["70", "normal", "embryonic"]], ["Carcinogen → cyclins", ["carcinogen", "cyclin", "overstimulat"]], ["Disrupts tumor suppressor gene balance", ["suppressor", "balance"]]]],
      ["Explain the four Pathophysiological Concepts of Cancer (Rev Slides 100–103).", "Autonomy (S & M stages), Anaplasia (ectopic antidiuretic hormone/parathyroid hormone), Loss of Cell Clock (Telomerase → immortality), Nuclear/Cytoplasmic derangement.", [["Autonomy", ["autonomy", "independent", "s stage", "m stage"]], ["Anaplasia", ["anaplasia", "differentiation", "ectopic", "adh", "parathormone"]], ["Telomerase + derangement", ["telomerase", "telomere", "immortal", "nuclear", "cytoplasmic"]]]]
    ], [
      ["Contrast normal regulation (Differentiation, Adhesion, Clock) with Autonomy, Anaplasia & Telomerase.", "Normal: specialized, anchored via CAMs, Rb/p53 halt at short telomeres. Cancer: autonomous (S/M), anaplastic (ectopic antidiuretic hormone/parathyroid hormone), telomerase-immortal.", [["Normal controls", ["differentiation", "adhesion", "telomere", "rb", "p53"]], ["Autonomy & Anaplasia", ["autonomy", "anaplasia", "ectopic", "adh"]], ["Telomerase", ["telomerase", "immortal"]]]],
      ["Explain roles and mutation frequencies of Ras, Myc, Rb, and p53.", "Ras (bladder, 1/4 tumors), Myc (TF, excess cyclins), Rb (70% osteosarcoma), p53 (75% colorectal, 50% all).", [["Ras & Myc", ["ras", "bladder", "1/4", "myc", "cyclin"]], ["Rb", ["rb", "master brake", "70", "osteosarcoma", "retinoblastoma"]], ["p53", ["p53", "apoptosis", "75", "50", "colorectal"]]]]
    ]);

    // Scaled Revision Expansions
    appendScaledQuestions(REVISION_QUESTIONS, "rev-1", "rev-1", [
      ["Membrane protein spanning the bilayer forming solute channels:", ["Peripheral protein", "Integral / Channel protein", "Glycogen granule", "Cholesterol"], 1, "Rev Slide 3."],
      ["Location of Cholesterol in the plasma membrane:", ["Free in cytoplasm", "Within both phospholipid leaflets", "Exterior glycocalyx only", "Inside nucleus"], 1, "Rev Slide 5."],
      ["Passive vs. Active in the hill-and-ball diagram (Rev Slide 6):", ["Uphill w/ ATP vs. downhill free", "Downhill free vs. uphill w/ ATP", "Both need ATP", "Neither uses proteins"], 1, "Rev Slide 6."],
      ["In Osmosis, net water movement goes toward:", ["Higher water / lower solute", "Lower water / higher solute", "Zero solute", "Higher lipid"], 1, "Rev Slide 8."],
      ["Cell extending a pseudopod to engulf pneumococci (Rev Slide 13):", ["Hepatocyte", "Neutrophil", "Neuron", "Erythrocyte"], 1, "Rev Slide 13 Fig B."],
      ["Structure formed during Pinocytosis:", ["Phagosome", "Pinocytotic vesicle", "Residual body", "Autophagosome"], 1, "Rev Slide 14."],
      ["Organelle with own DNA, ribosomes, cristae & ATP synthase:", ["Golgi complex", "Lysosome", "Mitochondrion", "Smooth endoplasmic reticulum"], 2, "Rev Slide 17."],
      ["Secondary lysosome digesting worn-out organelles:", ["Heterophagosome", "Autophagosome", "Pinocytotic vesicle", "Coated pit"], 1, "Rev Slide 19."],
      ["Inclusion category for Glycogen and Lipid droplets:", ["Endogenous pigments", "Exogenous pigments", "Stored food", "Non-membranous organelles"], 2, "Rev Slide 21."],
      ["Insulin's action in liver & muscle (Rev Slide 27):", ["↑Gluconeogenesis & glycogenolysis", "↑Glycogen synthesis & ↓gluconeogenesis", "Stimulates adipose lipolysis", "↑Plasma glucose"], 1, "Rev Slide 27."]
    ], 3, [
      ["Explain how the Na+/K+ pump maintains intracellular fluid vs. Extracellular fluid ions (Rev Slides 10 & 31).", "ATP pumps 3 Na+ out (extracellular fluid) & 2 K+ in (intracellular fluid) against gradients.", [["3 Na+ out, 2 K+ in, ATP", ["3 na", "2 k", "atp", "against"]], ["High extracellular fluid Na+, high intracellular fluid K+", ["na+", "ecf", "k+", "icf"]]]],
      ["Describe primary lysosome pathway through Autophagy, Heterophagy & Residual body.", "Golgi → primary → autophagosome (organelle) / heterophagosome (endocytosed) → residual body → exocytosis.", [["Auto/heterophagosome", ["golgi", "primary", "autophagosome", "heterophagosome"]], ["Residual body exocytosis", ["residual", "exocytosis"]]]]
    ], []);

    appendScaledQuestions(REVISION_QUESTIONS, "rev-2", "rev-2", [
      ["Two Physical Agents causing cell injury (Rev Slide 33):", ["Drugs and alcohol", "Trauma and heat", "Vitamins and obesity", "Bacteria and viruses"], 1, "Rev Slide 33: Chemical = drugs & alcohol."]
    ], 0, [], []);

    appendScaledQuestions(REVISION_QUESTIONS, "rev-3", "rev-3", [
      ["Central Dogma terms for DNA, RNA, and Proteins (Rev Slide 47):", ["Proteome, Genome, Transcriptome", "Genome, Transcriptome, Proteome", "Exon, Intron, Codon", "Nucleoside, Nucleotide, Polypeptide"], 1, "Rev Slide 47."],
      ["Flanking immediately before 5' untranslated region and after 3' untranslated region (Rev Slide 57):", ["Start & Stop codons", "5' Cap & 3' Poly-A tail", "Promoter & Terminator", "Exon 1 & Exon 5"], 1, "Rev Slide 57."]
    ], 1, [], []);

    appendScaledQuestions(REVISION_QUESTIONS, "rev-4", "rev-4", [
      ["Structures separating in Meiosis I vs. Meiosis II:", ["Sister chromatids vs. Homologous pairs", "Homologous pairs vs. Sister chromatids", "Sex chromosomes vs. Autosomes", "Centromeres vs. Telomeres"], 1, "Rev Slide 72."],
      ["Four ordered stages of Mitosis (Rev Slide 71):", ["G0, G1, S, G2", "Prophase, Metaphase, Anaphase, Telophase", "Init, Elong, Term, Splice", "Rep, Trans, Transl, Fold"], 1, "Rev Slide 71."],
      ["Stage where chromosomes align for Independent Assortment:", ["Metaphase I", "G0", "Telophase II", "S phase"], 0, "Rev Slide 73."],
      ["DNA change TAT-TGG (Trp) → TAT-TGT (Cys) (Rev Slide 77):", ["Silent", "Missense", "Nonsense", "Epigenetic"], 1, "Rev Slide 77: Changes one amino acid."],
      ["DNA wrapped around histone octamers with linker DNA:", ["Double helix only", "Beads-on-a-string chromatin", "Metaphase plate", "Transcription bubble"], 1, "Rev Slide 63."]
    ], 1, [
      ["Explain two outcomes when a DNA mistake is found vs. permanent mutation (Rev Slide 74).", "Proofreading repairs it OR apoptosis; NOT repaired AND NO apoptosis → mutation.", [["Repair or apoptosis", ["proofreading", "repair", "correct", "apoptosis"]], ["Unrepaired → mutation", ["not repaired", "mutation"]]]]
    ], []);

    appendScaledQuestions(REVISION_QUESTIONS, "rev-5", "rev-5", [
      ["When do most cancer mutations occur (Rev Slide 81)?", ["During resting G0 phase", "During mitosis and DNA replication", "During cytoplasmic exocytosis", "During mature erythrocyte circulation"], 1, "Rev Slide 81."],
      ["Four Physiological Concepts (Rev Slides 83 & 95):", ["Atrophy, hypertrophy, hyperplasia, metaplasia", "Reproduction, Differentiation, Adhesion, Cell Clock", "Diffusion, osmosis, endo, exo", "Rep, trans, splice, transl"], 1, "Rev Slides 83 & 95."],
      ["Where activated Ras relays its growth signal:", ["Lysosomes", "Nuclear transcription proteins", "Extracellular fluid", "Gap junctions"], 1, "Rev Slide 87."],
      ["Cancers listed with Rb mutations (Rev Slide 90):", ["Melanoma, basal cell, thyroid, and pituitary", "Retinoblastoma, bone, bladder, pancreas, SCLC, and breast", "Colorectal, gastric, hepatic, renal, and prostate", "Leukemia, lymphoma, myeloma, and glioma"], 1, "Rev Slide 90."],
      ["TRUE statement about p53 (Rev Slide 91):", ["Oncogene in bladder", "Pauses cell or triggers apoptosis", "Mutated in 5%", "Replaces telomeres"], 1, "Rev Slide 91."],
      ["Normal state of Proto-Oncogenes after embryonic life:", ["Constantly hyperactive", "Off or tightly controlled", "Deleted", "Turned into histones"], 1, "Rev Slide 94."],
      ["Like-cell recognition besides Cell Adhesion Molecules:", ["Secreting telomerase", "Chemical cues & matching receptors", "Anaplasia", "Lost gap junctions"], 1, "Rev Slide 98."],
      ["Why normal cells stop after predictable divisions:", ["Out of phospholipids", "Short telomeres activate Rb & p53", "No ribosomes", "Secrete telomerase"], 1, "Rev Slide 99."],
      ["Two cell-cycle stages where Cancer Cells spend most time:", ["G0 and G1 stages", "S and M stages", "G1 and G2 stages", "G0 and G2 stages"], 1, "Rev Slide 101."],
      ["Second advantage of Telomerase besides immortality:", ["Restores contact inhibition", "Time to accumulate more mutations", "Activates Rb & p53", "Forms neurons"], 1, "Rev Slide 103."],
      ["Tumor making hormones from a different organ (e.g., lung → antidiuretic hormone):", ["Homeostasis", "Ectopic hormone production", "Contact inhibition", "Physiologic metaplasia"], 1, "Rev Slide 102."]
    ], 3, [
      ["Why are Somatic mutations nonheritable vs. Germline causing syndromes?", "Germline in gametes → all offspring cells. Somatic in body tissues (e.g., breast) → not inherited.", [["Germline", ["germline", "egg", "sperm", "heritable", "all cells", "syndrome"]], ["Somatic", ["somatic", "non-germline", "nongermline", "nonheritable", "breast"]]]],
      ["Why are skin/mucosal cells more cancer-prone than neurons?", "Higher differentiation = fewer divisions (neurons stop); skin/mucosa proliferate frequently.", [["Neurons", ["differentiated", "neuron", "reproduce", "rarely"]], ["Skin/mucosa", ["skin", "mucosal", "proliferat", "frequently"]]]]
    ], [
      ["Trace 5 normal controls and how failed DNA repair / tumor suppressor genes / oncogenes drive tumors.", "Hormones/GF, gap junctions, Ras, tumor suppressor genes (Rb/p53), proto-oncogenes (Myc) → failures yield autonomy, anaplasia & telomerase immortality.", [["5 normal controls", ["hormone", "gap junction", "ras", "suppressor", "proto-oncogene"]], ["4 targets & repair failure", ["dna repair", "apoptosis", "rb", "p53", "myc", "cyclin"]], ["Outcomes", ["autonomy", "anaplasia", "telomerase"]]]]
    ]);

    // =========================================================================
    // 3C. 1–2 WORD RAPID-RECALL QUESTIONS
    // =========================================================================
    function addQuickQuestions(targetArr, lecId, idPrefix, items) {
      let c = targetArr.filter(q => q.lec === lecId).length + 1;
      items.forEach(it => {
        targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "quick", pts: 1, prompt: it[0], modelAnswer: it[1], accepted: it[2], explanation: it[3] });
      });
    }

    addQuickQuestions(REVISION_QUESTIONS, "rev-1", "rev-1", [
      ["Name the fuzzy sugar coat on the outer surface of the plasma membrane (1 word).", "Glycocalyx", ["glycocalyx"], "Rev Slide 4: Outer oligosaccharide sugar coat."],
      ["Passive diffusion of water across a selectively permeable membrane (1 word).", "Osmosis", ["osmosis"], "Rev Slide 8: Moves low → high solute."],
      ["Type of endocytosis known as 'cell drinking' (1 word).", "Pinocytosis", ["pinocytosis"], "Rev Slides 12 & 14: Occurs in all cell types."],
      ["Organelle known as the powerhouse of the cell for ATP (1 word).", "Mitochondria", ["mitochondria", "mitochondrion"], "Rev Slide 17: Abundant in hepatocytes."],
      ["Protein forming cytoskeletal microfilaments (1 word).", "Actin", ["actin"], "Rev Slide 20: Microtubules = tubulin."],
      ["Hormone intensifying labor contractions via positive feedback (1 word).", "Oxytocin", ["oxytocin"], "Rev Slide 29."]
    ]);
    addQuickQuestions(REVISION_QUESTIONS, "rev-2", "rev-2", [
      ["Term meaning blood flow deficiency causing cell injury (1 word).", "Ischemia", ["ischemia", "ischaemia"], "Rev Slide 33."],
      ["Pro-apoptotic protein leaking during mitochondrial permeability transition (2 words).", "Cytochrome c", ["cytochrome c", "cytochromec"], "Rev Slide 36."],
      ["Ca2+-activated enzyme causing nuclear chromatin damage (1 word).", "Endonuclease", ["endonuclease", "endonucleases"], "Rev Slide 37."],
      ["Adaptation increasing cell SIZE due to workload (1 word).", "Hypertrophy", ["hypertrophy"], "Rev Slides 39 & 41."],
      ["Adaptation increasing cell NUMBER via mitosis (1 word).", "Hyperplasia", ["hyperplasia"], "Rev Slides 39 & 42."],
      ["Cell death type that is ALWAYS pathological (1 word).", "Necrosis", ["necrosis"], "Rev Slide 40."]
    ]);
    addQuickQuestions(REVISION_QUESTIONS, "rev-3", "rev-3", [
      ["5-carbon sugar in DNA nucleotides (1–2 words).", "Deoxyribose", ["deoxyribose", "2-deoxyribose", "2 deoxyribose"], "Rev Slides 48–49."],
      ["Covalent bond linking DNA backbone nucleotides (1–2 words).", "Phosphodiester bond", ["phosphodiester", "phosphodiester bond", "phosphodiester linkage"], "Rev Slide 50."],
      ["DNA region where RNA polymerase binds to start transcription (1 word).", "Promoter", ["promoter"], "Rev Slide 55."],
      ["Universal 3-letter START codon encoding Methionine (1 word).", "AUG", ["aug"], "Rev Slide 60."],
      ["RNA type transporting amino acids to the ribosome (1–2 words).", "tRNA", ["trna", "transfer rna"], "Rev Slide 61."],
      ["Nuclear structure that makes ribosomal RNA (1 word).", "Nucleolus", ["nucleolus"], "Rev Slide 61."]
    ]);
    addQuickQuestions(REVISION_QUESTIONS, "rev-4", "rev-4", [
      ["Positively charged proteins forming nucleosomes (1 word).", "Histones", ["histone", "histones"], "Rev Slide 63."],
      ["Epigenetic modification silencing a gene promoter (1–2 words).", "DNA methylation", ["methylation", "dna methylation"], "Rev Slide 64."],
      ["Observable outlook of an organism (1 word).", "Phenotype", ["phenotype"], "Rev Slide 70."],
      ["Single-letter Interphase stage for DNA replication (1–2 words).", "S phase", ["s", "s phase", "s stage"], "Rev Slide 71."],
      ["Proteins holding chromosomes near crossover site (1–2 words).", "Cohesin", ["cohesin", "cohesins", "cohesin proteins"], "Rev Slide 73."],
      ["Point mutation introducing a premature STOP codon (1–2 words).", "Nonsense mutation", ["nonsense", "nonsense mutation"], "Rev Slide 77."]
    ]);
    addQuickQuestions(REVISION_QUESTIONS, "rev-5", "rev-5", [
      ["Heritable mutation occurring in egg or sperm (1–2 words).", "Germline mutation", ["germline", "germline mutation", "germ line", "germ-line"], "Rev Slide 79."],
      ["Tumor suppressor gene protein nicknamed the 'Master Brake' (1–2 words).", "Rb protein", ["rb", "rb protein", "rb gene", "retinoblastoma"], "Rev Slide 90."],
      ["Tumor suppressor gene mutated in 50% of all human tumor types (1–2 words).", "p53", ["p53", "p53 gene", "p53 protein", "tp53"], "Rev Slide 91."],
      ["Cancer cells becoming independent of growth signals (1 word).", "Autonomy", ["autonomy"], "Rev Slide 101."],
      ["Structural change with loss of differentiation (1 word).", "Anaplasia", ["anaplasia"], "Rev Slide 102."],
      ["Enzyme replacing shortened telomeres in cancer (1 word).", "Telomerase", ["telomerase"], "Rev Slide 103."]
    ]);

    addQuickQuestions(QUESTIONS, 1, "L1", [
      ["Basic structural and functional unit of life (1 word).", "Cell", ["cell", "the cell"], "Lecture 1."],
      ["Most abundant cation in extracellular fluid (1–2 words).", "Sodium (Na+)", ["na+", "na", "sodium", "sodium ion"], "Lecture 1."],
      ["Most abundant cation in intracellular fluid (1–2 words).", "Potassium (K+)", ["k+", "k", "potassium", "potassium ion"], "Lecture 1."],
      ["Organelle sorting & packaging macromolecules (1–2 words).", "Golgi apparatus", ["golgi", "golgi apparatus", "golgi complex", "golgi body"], "Lecture 1."],
      ["Maintaining a stable internal environment (1 word).", "Homeostasis", ["homeostasis"], "Lecture 1."]
    ]);
    addQuickQuestions(QUESTIONS, 2, "L2", [
      ["Term meaning oxygen deficiency causing injury (1 word).", "Hypoxia", ["hypoxia"], "Lecture 2."],
      ["Dead nucleus shrinking into dense basophilic mass (1 word).", "Pyknosis", ["pyknosis"], "Lecture 2."],
      ["Dead nucleus breaking into scattered fragments (1 word).", "Karyorrhexis", ["karyorrhexis"], "Lecture 2."],
      ["Chromatin dissolution by lysosomal DNAases (1 word).", "Karyolysis", ["karyolysis"], "Lecture 2."],
      ["Programmed cell death without inflammation (1 word).", "Apoptosis", ["apoptosis"], "Lecture 2."]
    ]);
    addQuickQuestions(QUESTIONS, 3, "L3", [
      ["Nitrogenous base replacing Thymine in RNA (1 word).", "Uracil", ["uracil", "u"], "Lecture 3."],
      ["Non-coding sequences spliced out of pre-mRNA (1 word).", "Introns", ["intron", "introns"], "Lecture 3."],
      ["Enzyme synthesizing RNA from DNA template (2 words).", "RNA polymerase", ["rna polymerase"], "Lecture 3."],
      ["Decoding mRNA into a polypeptide chain (1 word).", "Translation", ["translation"], "Lecture 3."],
      ["RNA carrying the genetic code to ribosomes (1–2 words).", "mRNA", ["mrna", "messenger rna"], "Lecture 3."]
    ]);
    addQuickQuestions(QUESTIONS, 4, "L4", [
      ["Compact complex of DNA and proteins (1 word).", "Chromatin", ["chromatin"], "Lecture 4."],
      ["Short arm of a chromosome (1–2 words).", "p arm", ["p", "p arm", "short arm"], "Lecture 4."],
      ["Chromosomes in a human haploid gamete (1–2 words).", "23", ["23", "23 chromosomes"], "Lecture 4."],
      ["Abbreviation for single-base differences every ~1,000 bp (1 word).", "SNPs", ["snp", "snps"], "Lecture 4."],
      ["Point mutation leaving amino acid unchanged (1–2 words).", "Silent mutation", ["silent", "silent mutation"], "Lecture 4."]
    ]);
    addQuickQuestions(QUESTIONS, 5, "L5", [
      ["Nickname for Tumor Suppressor Genes (1 word).", "Gatekeepers", ["gatekeeper", "gatekeepers"], "Lectures 5 & 6."],
      ["Nickname for DNA repair genes (1 word).", "Caretakers", ["caretaker", "caretakers"], "Lectures 5 & 6."],
      ["First human oncogene found in bladder cancer (1–2 words).", "Ras", ["ras", "ras protein", "ras gene"], "Lectures 5 & 6."],
      ["Chromosome end caps shortening each division (1 word).", "Telomeres", ["telomere", "telomeres"], "Lectures 5 & 6."],
      ["Normal crowded cells halting division upon contact (2 words).", "Contact inhibition", ["contact inhibition"], "Lectures 5 & 6."]
    ]);
    addQuickQuestions(QUESTIONS, 7, "L7", [
      ["Normal nerve Resting Membrane Potential in mV (1–2 words).", "-70 mV", ["-70", "-70 mv", "-70mv", "minus 70", "minus 70 mv"], "Lecture 7."],
      ["Minimal threshold strength to excite a nerve (1–2 words).", "Rheobase", ["rheobase", "rheobase current"], "Lecture 7."],
      ["Time needed by DOUBLE rheobase strength (1 word).", "Chronaxie", ["chronaxie"], "Lecture 7."],
      ["Rapid jumping conduction along myelinated axons (2 words).", "Saltatory conduction", ["saltatory", "saltatory conduction"], "Lecture 7."],
      ["Ion entering axon to depolarize to +30 mV (1–2 words).", "Sodium (Na+)", ["na+", "na", "sodium", "sodium ion", "sodium ions"], "Lecture 7."]
    ]);
    addQuickQuestions(QUESTIONS, 8, "L8", [
      ["Neurotransmitter released at the neuromuscular junction (1–2 words).", "Acetylcholine", ["ach", "acetylcholine"], "Lecture 8."],
      ["Enzyme destroying acetylcholine at motor end plate (1 word).", "Acetylcholinesterase", ["acetylcholinesterase", "ache", "cholinesterase"], "Lecture 8."],
      ["Contractile unit between two Z lines (1 word).", "Sarcomere", ["sarcomere"], "Lecture 8."],
      ["Thin-filament protein binding Ca2+ (1 word).", "Troponin", ["troponin"], "Lecture 8."],
      ["Thick-filament protein forming cross-bridges (1 word).", "Myosin", ["myosin"], "Lecture 8."]
    ]);
    addQuickQuestions(QUESTIONS, 9, "L9", [
      ["Bundle connecting left & right cerebral hemispheres (2 words).", "Corpus callosum", ["corpus callosum"], "Lecture 9."],
      ["Outermost toughest meningeal layer (2 words).", "Dura mater", ["dura", "dura mater"], "Lecture 9."],
      ["Pain-sensitive free nerve endings (1 word).", "Nociceptors", ["nociceptor", "nociceptors"], "Lecture 9."],
      ["Abbreviation for Excitatory Postsynaptic Potential (1 word).", "Excitatory postsynaptic potential", ["epsp"], "Lecture 9."],
      ["Result of either upper motor neuron or lower motor neuron lesion (1 word).", "Paralysis", ["paralysis"], "Lecture 9."]
    ]);
    addQuickQuestions(QUESTIONS, 10, "L10", [
      ["Term for sympathetic pupil dilation (1 word).", "Mydriasis", ["mydriasis"], "Lecture 10."],
      ["Term for parasympathetic pupil constriction (1 word).", "Miosis", ["miosis"], "Lecture 10."],
      ["Classic muscarinic blocker for eye exam & colic (1 word).", "Atropine", ["atropine"], "Lecture 10."],
      ["Classic nicotinic (Nm) neuromuscular junction blocker (1 word).", "Curare", ["curare"], "Lecture 10."],
      ["Adrenergic receptor exciting the heart (1–2 words).", "Beta 1 (β1)", ["b1", "β1", "beta 1", "beta1", "beta-1"], "Lecture 10."]
    ]);
    addQuickQuestions(QUESTIONS, 11, "L11", [
      ["Position lying face UPWARD (1 word).", "Supine", ["supine", "supine position"], "Lecture 11."],
      ["Position lying face DOWNWARD (1 word).", "Prone", ["prone", "prone position"], "Lecture 11."],
      ["Movement carrying a limb AWAY from midline (1 word).", "Abduction", ["abduction"], "Lecture 11."],
      ["Serous membrane covering lungs & thorax (1 word).", "Pleura", ["pleura"], "Lecture 11."],
      ["Sesamoid bone in knee tendon reducing friction (1 word).", "Patella", ["patella", "kneecap"], "Lecture 11."]
    ]);
    addQuickQuestions(QUESTIONS, 12, "L12", [
      ["Medical prefix meaning 'slow' (1 word).", "Brady-", ["brady", "brady-"], "Lecture 12."],
      ["Medical suffix meaning 'surgical removal' (1 word).", "-ectomy", ["ectomy", "-ectomy"], "Lecture 12."],
      ["Medical term meaning 'headache' (1 word).", "Cephalalgia", ["cephalalgia"], "Lecture 12."],
      ["Medical term meaning 'enlarged heart' (1 word).", "Cardiomegaly", ["cardiomegaly"], "Lecture 12."],
      ["Predicted course & outcome of a disease (1 word).", "Prognosis", ["prognosis"], "Lecture 12."]
    ]);

    // =========================================================================
    // 3D. DEFINITION QUESTIONS (64 TOTAL)
    // =========================================================================
    function addDefQuestions(targetArr, lecId, idPrefix, items) {
      let c = targetArr.filter(q => q.lec === lecId).length + 1;
      items.forEach(it => {
        targetArr.push({ id: `${idPrefix}-Q${c++}`, lec: lecId, type: "def", pts: 2, prompt: it[0], modelAnswer: it[1], rubric: it[2].map(r => ({ label: r[0], keys: r[1] })), slide: it[3] || "" });
      });
    }

    addDefQuestions(REVISION_QUESTIONS, "rev-1", "rev-1", [
      ["Define Glycocalyx, stating where it is located and what it is chemically composed of.", "Sugar coat on the outer surface of the plasma membrane made of oligosaccharides linked to membrane proteins and lipids.", [["Outer sugar coat on membrane", ["sugar coat", "outer", "surface", "membrane"]], ["Oligosaccharides linked to proteins/lipids", ["oligosaccharide", "carbohydrate", "protein", "lipid", "glycoprotein", "glycolipid"]]], "Slide 4"],
      ["Define Osmosis, specifying the direction of water movement across a selectively permeable membrane.", "Passive diffusion of water across a selectively permeable membrane from low solute (high water) to high solute (low water) concentration.", [["Passive water diffusion", ["water", "diffuse", "diffusion", "membrane"]], ["Low → high solute gradient", ["low solute", "high solute", "high water", "gradient"]]], "Slide 8"],
      ["Define Homeostasis and state one normal physiological parameter (e.g., temperature or blood pH) it maintains.", "Maintenance of a stable internal environment (e.g., 37°C, pH 7.3–7.4).", [["Stable internal environment", ["stable", "internal", "environment", "maintain"]], ["Example parameter", ["37", "7.3", "7.4", "temperature", "ph"]]], "Slide 25"],
      ["Define Cytoplasmic Inclusions and state the two main categories they contain.", "Non-living cell products or metabolites including stored food (glycogen, lipids) and pigments.", [["Non-living products/metabolites", ["non-living", "nonliving", "product", "metabolite"]], ["Stored food & pigments", ["glycogen", "lipid", "pigment", "food"]]], "Slide 21"]
    ]);
    addDefQuestions(REVISION_QUESTIONS, "rev-2", "rev-2", [
      ["Define Atrophy and give one physiological or pathological cause/example.", "Adaptive decrease in the size and function of cells (e.g., bed rest, denervation, menopause, starvation).", [["Decrease in cell size & function", ["decrease", "size", "function", "shrink"]], ["Adaptive cause", ["disuse", "bed rest", "denervation", "menopause", "malnourish", "starv", "adapt"]]], "Slides 39 & 41"],
      ["Define Metaplasia and state the primary stimulus that triggers it.", "Replacement of one mature cell type by another better able to endure chronic irritation or inflammation.", [["Replacement of one cell type", ["replace", "one cell type", "another"]], ["Due to chronic irritation/stress", ["irritation", "inflammation", "stress", "toxin", "adapt"]]], "Slides 39 & 43"],
      ["Define Dysplasia, describing how affected cells look and its clinical relationship to cancer.", "Abnormal differentiation/growth producing cells abnormal in size, shape, and appearance from chronic irritation; possibly reversible, can turn cancerous.", [["Abnormal size, shape & appearance", ["abnormal", "size", "shape", "appearance", "derangement", "differentiation"]], ["Pre-cancerous / reversible", ["chronic", "irritation", "cancer", "reversible"]]], "Slide 45"],
      ["Define Apoptosis, stating how it is controlled and whether it causes inflammation.", "Mainly physiological programmed cell death via an internal suicide program without inflammation.", [["Programmed / suicide death", ["programmed", "suicide", "internal", "death"]], ["Physiological / orderly", ["physiological", "orderly", "no inflammation"]]], "Slide 40"]
    ]);
    addDefQuestions(REVISION_QUESTIONS, "rev-3", "rev-3", [
      ["Define Transcription, naming the enzyme involved and its cellular location in eukaryotes.", "First step of gene expression copying a DNA template strand into mRNA via RNA polymerase.", [["DNA → RNA/mRNA", ["dna", "rna", "mrna", "copied", "gene expression"]], ["RNA polymerase", ["rna polymerase", "template", "nucleus"]]], "Slide 52"],
      ["Define Alternative Splicing and explain what it enables a single gene to produce.", "Regulated post-transcriptional exon joining letting one gene encode multiple different proteins.", [["Exon splicing", ["regulated", "post-transcriptional", "exon", "splicing"]], ["One gene → multiple proteins", ["single gene", "one gene", "multiple", "different protein"]]], "Slide 58"],
      ["Define Translation, stating where it takes place and what molecules are decoded.", "Irreversible decoding of mRNA codons by ribosomes into a specific amino acid sequence.", [["mRNA → amino acids", ["decode", "mrna", "amino acid", "protein", "polypeptide"]], ["At ribosomes", ["ribosome", "codon", "trna"]]], "Slide 59"],
      ["Define Untranslated Regions on mature mRNA and state the role of both the 5' untranslated region and 3' untranslated region.", "Two untranslated flanks around mRNA CDS: 5' untranslated region (ribosome binding/initiation) and 3' untranslated region (termination).", [["5' & 3' untranslated flanks", ["untranslated", "flank", "5'", "3'", "coding"]], ["Initiation & termination", ["ribosome", "initiat", "terminat"]]], "Slide 57"]
    ]);
    addDefQuestions(REVISION_QUESTIONS, "rev-4", "rev-4", [
      ["Define Chromatin, stating what it is composed of and its main structural purpose.", "Complex of DNA and proteins packaging long DNA compactly to prevent tangling.", [["DNA + protein complex", ["dna", "protein", "histone"]], ["Compact packaging", ["package", "compact", "dense", "tangl"]]], "Slide 62"],
      ["Define Epigenetics, clearly stating whether it alters the underlying DNA base sequence.", "Changes in gene expression and chromatin configuration independent of DNA sequence.", [["Expression/chromatin changes", ["gene expression", "chromatin"]], ["Independent of DNA sequence", ["independent", "without", "sequence", "non-genetic"]]], "Slide 66"],
      ["Define RNA Interference (RNAi), stating the approximate fragment length and its effect on target mRNA.", "21–25 nt fragments (siRNA/miRNA) binding complementary mRNA to tag it for degradation.", [["21–25 nt complementary RNA", ["21", "25", "complementary", "mrna", "mirna", "sirna"]], ["Tags mRNA for degradation", ["degrad", "silence", "block"]]], "Slide 65"],
      ["Define Point Mutation and name its three subtypes.", "Single nucleotide base substitution in DNA (silent, missense, or nonsense).", [["Single nucleotide substitution", ["single", "base substitution", "nucleotide", "replaced"]], ["Silent / missense / nonsense", ["silent", "missense", "nonsense", "common"]]], "Slide 75"]
    ]);
    addDefQuestions(REVISION_QUESTIONS, "rev-5", "rev-5", [
      ["Define Proto-Oncogenes, stating their normal role in the cell cycle and what they become when mutated.", "Normal genes promoting controlled cell-cycle growth; become oncogenes when overactivated.", [["Normal growth-promoting genes", ["normal", "stimulate", "cell cycle", "growth", "proliferation"]], ["Become oncogenes when mutated", ["oncogene", "overactive", "mutat", "carcinogen"]]], "Slides 92–93"],
      ["Define Autonomy in cancer cells, explaining how they behave relative to normal external growth signals.", "Uncontrolled reproduction independent of normal external growth control signals.", [["Uncontrolled reproduction", ["uncontrolled", "reproduction", "division", "proliferation"]], ["Independent of growth controls", ["independent", "growth", "control", "signal"]]], "Slide 101"],
      ["Define Anaplasia, stating what cancer cells lose in terms of differentiation and original function.", "Structural change with loss of differentiation and original function.", [["Loss of differentiation", ["structure", "loss", "differentiation"]], ["Loss of original function", ["function", "resemblance", "tissue of origin", "ectopic"]]], "Slide 102"],
      ["Define Telomeres and Telomerase, contrasting their roles in normal cell aging vs. cancer cell immortality.", "Telomeres shorten each division (cell clock); telomerase rebuilds them for cancer immortality.", [["Telomeres shorten each division", ["telomere", "end", "shorten", "clock"]], ["Telomerase → immortality", ["telomerase", "replace", "immortal"]]], "Slides 99 & 103"]
    ]);

    // =========================================================================
    // 3E. FINAL REVISION 6–12 DECK (LECTURES 7–12 — 111 SLIDES, 218 NEW QS)
    // =========================================================================

    // --- REV 7: Nerve Physiology (Final Rev ~Slides 2–22) — 37 Qs ---
    addRevisionBatch("rev-7", [
      ["Which components make up a Motor Unit?", ["A sensory neuron and skin receptors", "A motor neuron, its branches, and the muscle fibers it supplies", "Two interneurons and the brain stem", "A tendon and bone attachment"], 1, "A motor unit pairs a motor neuron and all skeletal muscle fibers its axon branches innervate."],
      ["Which pair of tissues are classified as excitable tissues?", ["Epithelial and connective", "Nerve and muscle", "Bone and cartilage", "Adipose and blood"], 1, "Nerve and muscle respond to stimuli by changing the electrical properties of their cell membranes."],
      ["In a spinal cord cross-section, sensory fibers enter through the ___ root and motor fibers leave through the ___ root.", ["Ventral; dorsal", "Dorsal; ventral", "Lateral; dorsal", "Ventral; lateral"], 1, "Sensory nerves enter via the dorsal root; motor nerves exit via the ventral root to skeletal muscle."],
      ["Which four functional regions make up a typical neuron?", ["Dendrite, myelin, node, capillary", "Cell body, axon hillock, axon, axon terminal", "Soma, sarcomere, Z-line, T-tubule", "Dura, arachnoid, pia, cerebrospinal fluid"], 1, "Typical neuron regions: cell body, axon hillock, axon, and axon terminal."],
      ["Which nerve property states that nerve fibers are not readily fatigued by repeated stimulation?", ["Excitability", "Conductivity", "Infatiguability", "Refractoriness"], 2, "Excitability = respond to stimulus; Conductivity = propagate impulse; Infatiguability = resist fatigue."],
      ["Under the All-or-None Law, what occurs when a suprathreshold stimulus excites a nerve?", ["No action potential is generated", "A taller action potential is generated", "An action potential with the same amplitude, duration, and form results", "A decremental graded potential results"], 2, "Any threshold or suprathreshold stimulus triggers an identical full action potential."],
      ["Which term describes the time needed by a stimulus of DOUBLE rheobase strength to excite a nerve?", ["Utilization time", "Chronaxie", "Latency period", "Absolute refractory period"], 1, "Utilization time uses 1× rheobase; Chronaxie uses 2× rheobase."],
      ["What is the Resting Membrane Potential of a nerve fiber?", ["+30 mV inside positive", "-55 mV inside negative", "-70 mV inside negative", "-90 mV inside positive"], 2, "Under resting conditions, the inside of a nerve membrane is -70 mV relative to the outside."],
      ["What accounts for 93% vs. 7% of the Resting Membrane Potential?", ["93% Na+/K+ pump; 7% diffusion", "93% passive selective permeability & anions; 7% active Na+/K+ pump", "93% voltage-gated Na+ channels; 7% Cl- leak", "93% Ca2+ stores; 7% K+ leak"], 1, "High resting K+ permeability and impermeable intracellular proteins/phosphates/sulfates provide 93%; Na+/K+ pump provides 7%."],
      ["A decrease in membrane potential negativity (moving toward zero and positive) is called:", ["Polarization", "Depolarization", "Hyperpolarization", "Repolarization"], 1, "Depolarization reduces membrane negativity; hyperpolarization increases negativity."],
      ["Which ionic event drives the depolarization phase of an action potential?", ["K+ efflux through voltage-gated K+ channels", "Na+ entry through voltage-gated Na+ channels", "Delayed closure of K+ channels", "Active extrusion of Na+ by ATP"], 1, "Opening of voltage-gated Na+ activation gates drives rapid Na+ influx toward +30 mV."],
      ["What causes the hyperpolarization phase following repolarization?", ["Rapid closing of Na+ activation gates", "Delayed closure of voltage-gated K+ channels", "Influx of Ca2+ ions", "Opening of non-voltage-gated Cl- channels"], 1, "Voltage-gated K+ channels stay open slightly too long, causing prolonged K+ exit."],
      ["During the voltage-gated Na+ channel cycle shown in the revision deck, when is Na+ entry halted at peak depolarization?", ["When the activation gate stays closed", "When the inactivation gate plugs the channel pore", "When the phospholipid bilayer dissolves", "When K+ flows into the cell"], 1, "After rapid opening of the activation gate, the ball-and-chain inactivation gate closes the pore."],
      ["Which two advantages make saltatory conduction superior to point-to-point conduction?", ["Uses more ATP and travels slower", "Travels faster and is more economical", "Occurs only in unmyelinated fibers and reverses direction", "Decreases in amplitude and requires no Nodes of Ranvier"], 1, "Jumping between Nodes of Ranvier makes saltatory conduction both faster and more energy-efficient."],
      ["Which combination of factors DECREASES nerve conduction velocity?", ["Warming and thick myelin", "Cooling, pressure, hypoxia, and local anesthetics", "Increasing fiber diameter and warming", "Myelination and saltatory jumping"], 1, "Thick myelin and warming increase speed; cooling, pressure, hypoxia, and local anesthetics slow it."],
      ["Which drugs reversibly block voltage-gated sodium channels (Nav) to inhibit nerve transmission?", ["Atropine, curare, nicotine", "Lidocaine, mepivacaine, prilocaine", "Propranolol, phentolamine, epinephrine", "Acetylcholine, GABA, glycine"], 1, "Common local anesthetics (lidocaine, mepivacaine, prilocaine) reversibly bind Nav channels."]
    ], [
      ["Excitable / resting membrane potential", true, "Final Rev • Nerve"],
      ["Action Potential Phases", true, "Final Rev • Nerve"],
      ["Refractory Periods", true, "Final Rev • Nerve"],
      ["Saltatory / Conduction", true, "Final Rev • Nerve"],
      ["Graded vs Action Potential", true, "Final Rev • Nerve"]
    ], [
      ["Compare the four properties of nerves, focusing on the All-or-None Law.", "Excitability: respond to adequate stimulus. Conductivity: conduct impulse. Infatiguability: not readily fatigued. All-or-None: subthreshold → no action potential; threshold or suprathreshold → action potential with identical amplitude, duration, and form.", [["Excitability, conductivity, infatiguability", ["excitability", "conductivity", "infatiguability", "fatigue"]], ["All-or-None (sub/threshold/supra)", ["subthreshold", "threshold", "suprathreshold", "same", "amplitude"]]]],
      ["Explain how passive (93%) and active (7%) forces establish the -70 mV nerve resting membrane potential.", "Passive (93%): membrane is more permeable to K+ than Na+ at rest and impermeable to intracellular negatively charged proteins, organic phosphates, and sulfates. Active (7%): energy-requiring Na+/K+ pump.", [["Passive 93%: K+ > Na+ & impermeable anions", ["93", "k+", "potassium", "protein", "phosphate", "sulfate"]], ["Active 7%: Na+/K+ pump", ["7", "pump", "energy", "atp"]]]],
      ["Distinguish Absolute Refractory Period from Relative Refractory Period.", "Absolute: neuron is completely resistant to any stimulus with no change in membrane potential. Relative: neuron can generate a new action potential during late repolarization, but requires a stronger stimulus to reach threshold.", [["Absolute: completely resistant", ["absolute", "completely", "resistant", "no"]], ["Relative: stronger stimulus needed", ["relative", "stronger", "threshold"]]]],
      ["List the four factors affecting nerve conduction velocity and state how each acts.", "1. Nerve type: thick myelinated faster than thin unmyelinated. 2. Physical: cooling decreases, warming increases. 3. Mechanical: pressure decreases. 4. Chemical: hypoxia and local anesthetics decrease.", [["Type/myelin & physical (temp)", ["myelin", "thick", "cool", "warm"]], ["Pressure & chemical (hypoxia/LAs)", ["pressure", "hypoxia", "anesthetic"]]]]
    ], [
      ["Describe the ionic bases and phases of an Action Potential, including Na+ channel gates and refractory periods.", "Resting (-70 mV) → threshold (-55 to -60 mV) → Depolarization: Na+ activation gates open causing rapid Na+ influx to peak (+30 mV), then inactivation gate closes. Repolarization: voltage-gated K+ channels open causing K+ efflux. Hyperpolarization: delayed closure of K+ channels. Absolute refractory period = completely unexcitable; Relative = needs stronger stimulus.", [["Depolarization & Na+ gates", ["depolarization", "activation", "inactivation", "na+", "30", "threshold"]], ["Repolarization & Hyperpolarization (K+)", ["repolarization", "hyperpolarization", "delayed", "k+"]], ["Refractory periods", ["absolute", "relative", "stronger"]]]],
      ["Compare Graded (Local) Potentials and Action Potentials across distance, magnitude, initiation site, and direction of change.", "Graded: short-distance, stimulus-dependent, decremental, non-voltage-gated channels, point-to-point, at synapses/neuromuscular junction/receptors, depolarization OR hyperpolarization. Action potential: long-distance, constant (all-or-none), non-decremental, saltatory or local current flow, at axon hillock, depolarization only.", [["Distance & magnitude", ["short-distance", "long-distance", "stimulus dependent", "all-or-none", "constant", "decrease"]], ["Sites & polarity", ["synapse", "neuromuscular", "receptor", "axon hillock", "hyperpolarization", "depolarization"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-7", "rev-7", [
      ["Minimal threshold current strength needed to excite a nerve (1 word).", "Rheobase", ["rheobase", "rheobase current"], "Final Rev • Nerve: Minimal threshold strength."],
      ["Time needed by DOUBLE rheobase strength to excite a nerve (1 word).", "Chronaxie", ["chronaxie"], "Final Rev • Nerve: Uses 2× rheobase."],
      ["Normal nerve Resting Membrane Potential in millivolts (1–2 words).", "-70 mV", ["-70", "-70 mv", "-70mv", "minus 70"], "Final Rev • Nerve: Inside negative relative to outside."],
      ["Type of conduction jumping across Nodes of Ranvier (2 words).", "Saltatory conduction", ["saltatory", "saltatory conduction"], "Final Rev • Nerve: Faster and more economical."],
      ["Voltage-gated channel blocked by lidocaine and prilocaine (1–2 words).", "Nav (Na+) channel", ["nav", "na+ channel", "sodium channel", "voltage-gated sodium channel", "na+"], "Final Rev • Nerve: Reversibly inhibits nerve transmission."],
      ["Trigger region where action potentials initiate (2 words).", "Axon hillock", ["axon hillock", "initial segment"], "Final Rev • Nerve: Contrasts with graded potentials at synapses/receptors."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-7", "rev-7", [
      ["Define Excitable Tissues and name the two tissue types classified under this group.", "Tissues able to respond to a stimulus by changing the electrical properties of their cell membrane (nerve and muscle).", [["Change membrane electrical properties", ["stimulus", "electrical", "membrane"]], ["Nerve & muscle", ["nerve", "muscle"]]], "Final Rev 6–12 • Nerve Physiology"],
      ["Define Resting Membrane Potential and state its normal value and polarity in a resting nerve fiber.", "Potential difference between outer and inner membrane surfaces of excitable cells at rest (-70 mV in nerves; inside negative).", [["Difference outer vs inner at rest", ["difference", "outer", "inner", "rest"]], ["-70 mV inside negative", ["-70", "negative"]]], "Final Rev 6–12 • Nerve Physiology"],
      ["Define Action Potential, specifying the type of stimulus required to trigger it.", "Transient reversal in membrane polarity of an excitable cell in response to a threshold stimulus.", [["Transient polarity reversal", ["transient", "reversal", "polarity"]], ["Threshold stimulus", ["threshold", "stimulus", "excitable"]]], "Final Rev 6–12 • Nerve Physiology"],
      ["Define Graded (Local) Potential, stating which channels generate it and how far it travels.", "Small depolarizing or hyperpolarizing current from non-voltage-gated channels producing short-distance, stimulus-dependent local signals.", [["Non-voltage-gated / depol or hyperpol", ["depolarizing", "hyperpolarizing", "non voltage", "non-voltage"]], ["Short-distance / stimulus-dependent", ["short", "local", "stimulus"]]], "Final Rev 6–12 • Nerve Physiology"]
    ]);

    // --- REV 8: Muscle Physiology (Final Rev ~Slides 23–39) — 33 Qs ---
    addRevisionBatch("rev-8", [
      ["Which two structures sit directly on the post-junctional muscle membrane of the Neuromuscular Junction?", ["Myosin heads and Z-lines", "Acetylcholine receptors and acetylcholinesterase", "T-tubules and dihydropyridine receptors", "Ryanodine receptors and mitochondria"], 1, "Presynaptic terminals hold acetylcholine vesicles and mitochondria; postsynaptically sit nicotinic acetylcholine receptors and high acetylcholinesterase."],
      ["Which presynaptic ion entry triggers acetylcholine vesicle release during neuromuscular junction transmission?", ["K+ efflux", "Ca2+ influx via voltage-gated channels", "Cl- influx", "Na+ efflux"], 1, "Motor neuron action potential opens presynaptic voltage-gated Ca2+ channels, causing acetylcholine release."],
      ["Binding of acetylcholine to nicotinic receptors at the motor end plate produces which local potential?", ["Resting potential", "End Plate Potential", "After-hyperpolarization", "Inhibitory postsynaptic potential"], 1, "Increased Na+ and K+ permeability produces the local End Plate Potential (end-plate potential)."],
      ["Why is acetylcholine rapidly destroyed by acetylcholinesterase?", ["To increase calcium storage", "To prevent re-excitation of the muscle fiber", "To detach myosin from actin", "To synthesize more tropomyosin"], 1, "Rapid acetylcholine breakdown returns the membrane to rest and stops prolonged firing."],
      ["Why does neuromuscular transmission fatigue after repeated stimulation?", ["Breakdown of myelin", "Exhaustion of neurotransmitters", "Loss of Z lines", "Closure of T-tubules"], 1, "Repeated firing exhausts presynaptic acetylcholine vesicles."],
      ["Which muscle type is non-striated, involuntary, and located in hollow visceral organs and blood vessels?", ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Myocardial muscle"], 2, "Smooth muscle produces peristaltic movement and tonic contraction."],
      ["Which hierarchy correctly orders skeletal muscle structural components from largest to smallest?", ["Myofibril → Muscle fiber → Muscle → Myofilament", "Muscle → Muscle fiber → Myofibril → Thick & Thin filaments", "Sarcomere → Muscle → Actin → Fiber", "Thick filament → Z-line → Muscle fiber → Muscle"], 1, "Muscle → Muscle Fiber → Myofibril → Thick (myosin) and Thin (actin, troponin, tropomyosin) filaments."],
      ["The smallest functional contractile unit of skeletal muscle lies between two:", ["M lines", "Z lines", "H zones", "T tubules"], 1, "A sarcomere spans the region from one Z line to the next."],
      ["Which three proteins compose the thin filaments of skeletal muscle?", ["Myosin, keratin, desmin", "Actin, tropomyosin, troponin", "Tubulin, dynein, actin", "Dihydropyridine, ryanodine receptor, ATPase"], 1, "Thick filaments = myosin; thin filaments = actin, tropomyosin, and troponin (C, I, T)."],
      ["How does sarcoplasmic Ca2+ concentration change from rest to muscle contraction in the revision diagram?", ["Stays constant at 1×10⁻⁷ M", "Rises from 1×10⁻⁷ M to 1×10⁻⁵ M", "Drops from 1×10⁻⁵ M to 1×10⁻⁷ M", "Rises from 1 M to 10 M"], 1, "At 1×10⁻⁷ M tropomyosin blocks binding; at 1×10⁻⁵ M Ca2+ binds troponin to uncover actin sites."],
      ["Where are dihydropyridine receptors vs. ryanodine receptors located in skeletal muscle?", ["Ryanodine receptors in T-tubule; Dihydropyridine in sarcoplasmic reticulum", "Dihydropyridine in T-tubule; Ryanodine receptors in sarcoplasmic reticulum", "Both in sarcolemma", "Both inside mitochondria"], 1, "Dihydropyridine voltage sensors in T-tubules trigger ligand-gated ryanodine receptor Ca2+ release channels in the sarcoplasmic reticulum."],
      ["During the cross-bridge cycle, what directly releases energy to pull the thin filament during the power stroke?", ["New ATP binding", "Release of ADP and Pi", "Breakdown of acetylcholine", "Closing of ryanodine receptor channels"], 1, "Releasing ADP and inorganic phosphate (Pi) triggers the power stroke; new ATP causes detachment."],
      ["Which event is required to detach the myosin cross-bridge from actin?", ["Calcium release", "Attachment of a new ATP molecule to myosin", "Hydrolysis of ADP", "Tropomyosin breakdown"], 1, "New ATP puts myosin in a low-energy state so it releases actin; hydrolysis then repositions it."],
      ["Which clinical condition is characterized by flaccid paralysis due to blocked presynaptic acetylcholine release?", ["Myasthenia gravis", "Botulinum toxin poisoning", "Osteoporosis", "Peripheral neuropathy"], 1, "Botulinum toxin (Botox) blocks acetylcholine release; myasthenia gravis destroys postsynaptic acetylcholine receptors."]
    ], [
      ["Neuromuscular junction & Transmission", true, "Final Rev • Muscle"],
      ["Muscle Tissue Types", true, "Final Rev • Muscle"],
      ["Sarcomere & Triad", true, "Final Rev • Muscle"],
      ["Cross-Bridge Cycle", true, "Final Rev • Muscle"],
      ["Relaxation & Clinical", true, "Final Rev • Muscle"]
    ], [
      ["List the five reasons transmission is delayed at the Neuromuscular Junction.", "1. Release of acetylcholine. 2. Passage across synaptic cleft. 3. Combination with receptors. 4. Increased muscle membrane permeability to Na+. 5. Na+ influx until firing level is reached.", [["Release, cleft diffusion, receptor binding", ["release", "cleft", "receptor"]], ["↑Na+ permeability & influx to threshold", ["na+", "permeability", "influx", "firing"]]]],
      ["Compare Skeletal, Cardiac, and Smooth muscle across location, striations, control, and function.", "Skeletal: bones/skin, striated, voluntary, joint movement. Cardiac: heart walls, striated, involuntary, pumping heart. Smooth: hollow viscera/vessels, non-striated, involuntary, peristalsis & tonic contraction.", [["Skeletal", ["skeletal", "striated", "voluntary", "joint"]], ["Cardiac", ["cardiac", "heart", "involuntary", "pump"]], ["Smooth", ["smooth", "non-striated", "viscer", "peristal", "tonic"]]]],
      ["Explain how dihydropyridine receptors, Ryanodine receptors, and a Triad coordinate Ca2+ release.", "A triad consists of one T-tubule flanked by two sarcoplasmic reticulum terminal cisternae. Action potential travels down the T-tubule activating voltage-sensing dihydropyridine receptors, which open ligand-gated ryanodine receptor Ca2+ release channels in the sarcoplasmic reticulum wall to flood sarcoplasm with Ca2+.", [["Triad structure", ["t-tubule", "t tubule", "sarcoplasmic", "sr", "cisternae"]], ["Dihydropyridine → ryanodine receptor → Ca2+ outpouring", ["dhp", "voltage", "ryanodine", "ryr", "ca"]]]]
    ], [
      ["Trace Neuromuscular Transmission through Cross-Bridge Cycling and Active Relaxation.", "Motor action potential triggers acetylcholine release → binds nicotinic receptors → ↑Na+/K+ → end-plate potential → propagated muscle action potential → T-tubule dihydropyridine opens sarcoplasmic reticulum ryanodine receptors → Ca2+ binds troponin, shifting tropomyosin off actin. Cross-bridge cycle: (1) attach (ADP+Pi), (2) power stroke (release ADP+Pi), (3) detach (new ATP), (4) reposition (ATP hydrolysis). Relaxation actively pumps Ca2+ back into sarcoplasmic reticulum so tropomyosin re-covers actin.", [["Neuromuscular junction to Ca2+ release", ["ach", "nicotinic", "epp", "dhp", "ryr", "troponin", "tropomyosin"]], ["4 cross-bridge steps", ["attach", "power stroke", "adp", "new atp", "detach", "hydrolysis"]], ["Active relaxation", ["pump", "sr", "cover", "passive"]]]],
      ["Contrast Myasthenia Gravis and Botulinum Toxin (Botox) at the neuromuscular junction, including mechanism and effects.", "Myasthenia gravis: autoimmune disorder causing antibody-mediated loss of postsynaptic acetylcholine receptors in the neuromuscular junction → progressive muscle weakness. Botulinum toxin (Botox): blocks presynaptic release of acetylcholine from axon endings → flaccid paralysis (botulism) or localized muscle relaxation (forehead smoothing, eyebrow/mouth droop).", [["Myasthenia gravis", ["autoimmune", "antibody", "receptor", "weakness"]], ["Botulinum toxin / Botox", ["botulinum", "release", "flaccid", "paralysis", "botox"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-8", "rev-8", [
      ["Alternative name for the Neuromuscular Junction (3 words max — write 2–3).", "Motor end plate", ["motor end plate", "end plate", "nmj"], "Final Rev • Muscle: Motor neuron meets skeletal muscle."],
      ["Protein making up thick filaments (1 word).", "Myosin", ["myosin"], "Final Rev • Muscle: Thin filaments = actin, troponin, tropomyosin."],
      ["Voltage-sensor receptor in T-tubule walls (1–2 words).", "Dihydropyridine receptor", ["dhp", "dhp receptor", "dihydropyridine", "dihydropyridine receptor"], "Final Rev • Muscle: Coupled to sarcoplasmic reticulum ryanodine receptor channels."],
      ["Ca2+ release channel in sarcoplasmic reticulum wall (1–2 words).", "Ryanodine receptor", ["ryr", "ryanodine", "ryanodine receptor", "ryrs"], "Final Rev • Muscle: Permits Ca2+ outpouring into sarcoplasm."],
      ["Autoimmune neuromuscular junction disease destroying acetylcholine receptors (2 words).", "Myasthenia gravis", ["myasthenia gravis", "myasthenia"], "Final Rev • Muscle: Causes progressive muscle weakness."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-8", "rev-8", [
      ["Define Neuromuscular Junction and name the key neurotransmitter and enzyme found there.", "Place where terminal portions of a motor neuron axon meet a muscle cell membrane (vesicles/mitochondria presynaptically; Acetylcholine receptors & acetylcholinesterase postsynaptically).", [["Motor axon meets muscle membrane", ["motor", "axon", "muscle", "membrane"]], ["Acetylcholine / acetylcholinesterase components", ["acetylcholine", "ach", "esterase", "receptor"]]], "Final Rev 6–12 • Muscle Physiology"],
      ["Define Sarcomere and state the two anatomical boundaries that mark its ends.", "Smallest functional contractile unit within skeletal muscle, spanning the area between two Z lines.", [["Smallest contractile unit", ["smallest", "contractile", "functional"]], ["Between two Z lines", ["z line", "two z"]]], "Final Rev 6–12 • Muscle Physiology"],
      ["Define a Triad in skeletal muscle by naming the exact structures that compose it.", "One T-tubule with a segment (terminal cisterna) of sarcoplasmic reticulum on either side of it.", [["T-tubule", ["t-tubule", "t tubule"]], ["Two sarcoplasmic reticulum segments", ["sarcoplasmic", "sr", "two", "either side", "cisternae"]]], "Final Rev 6–12 • Muscle Physiology"],
      ["Define End Plate Potential (end-plate potential), stating what triggers it and which ions change permeability.", "Local depolarization of the motor end plate caused by acetylcholine binding nicotinic receptors (↑Na+ and K+ permeability).", [["Local depolarization", ["local", "depolarization", "end plate"]], ["Acetylcholine / Na+ / K+", ["ach", "nicotinic", "na+", "k+"]]], "Final Rev 6–12 • Muscle Physiology"]
    ]);

    // --- REV 9: Central & Peripheral Nervous System (Final Rev ~Slides 40–69) — 42 Qs ---
    addRevisionBatch("rev-9", [
      ["Anatomically, how many cranial and spinal nerve pairs compose the peripheral nervous system?", ["10 cranial; 30 spinal", "12 cranial; 31 spinal", "12 cranial; 24 spinal", "8 cranial; 31 spinal"], 1, "Peripheral nervous system has 12 cranial pairs and 31 spinal pairs (8C, 12T, 5L, 5S, 1Co)."],
      ["How thick is the cerebral cortex grey matter layer, and what is its approximate surface area?", ["10 mm; 1.2 m²", "2–4 mm; ~0.12 m²", "0.5 mm; 0.01 m²", "2 cm; 2 m²"], 1, "Outer grey matter cortex is 2–4 mm thick (~0.12 m² surface area) containing neuron cell bodies."],
      ["Which two main grooves divide each cerebral hemisphere, and how many lobes are formed?", ["Central & lateral sulcus; 4 lobes", "Coronal & sagittal; 3 lobes", "Dorsal & ventral; 5 lobes", "Midbrain & pons; 2 lobes"], 0, "Central and lateral sulci divide each hemisphere into frontal, parietal, occipital, and temporal lobes."],
      ["Which three general categories classify cerebral cortex activities?", ["Sympathetic, parasympathetic, somatic", "Motor, sensory, and associative", "Fine, gross, and skilled", "Organic, emotional, and special"], 1, "Associative areas integrate info to initiate coordinated responses."],
      ["Which meningeal layer is delicate, vascular, and adheres directly to brain and spinal cord?", ["Dura mater", "Arachnoid layer", "Pia mater", "Corpus callosum"], 2, "Dura = outermost 'hard mother'; Arachnoid = spider web; Pia = inner vascular 'tender mother'."],
      ["Where does cerebrospinal fluid (150 ml) flow, and what is its diagnostic value?", ["Above dura; measures glucose", "Between pia & arachnoid; lumbar puncture detects meningitis", "Inside white matter; detects stroke", "Inside skull bone; detects fractures"], 1, "Cerebrospinal fluid flows in the subarachnoid space and is sampled by lumbar puncture for central nervous system infections."],
      ["Normal intracranial pressure is 5–15 mm Hg. Which set lists classic causes of Increased intracranial pressure?", ["Exercise, dehydration, anemia, fasting", "Tumor growth, edema, excess cerebrospinal fluid, hemorrhage", "Hypotension, sleep, cold, fasting", "Low glucose, asthma, bradycardia"], 1, "Increased intracranial pressure signs: headache, confusion, shallow breathing, increased blood pressure, and nausea."],
      ["Which clinical sign is typically seen with Increased intracranial pressure?", ["Decreased blood pressure", "Shallow breathing, confusion, and increased blood pressure", "Improved vision and alertness", "Muscle hypertrophy"], 1, "Increased intracranial pressure presents with headache, confusion, increased blood pressure, shallow breathing, and nausea."],
      ["What percentage of blood pumped by the heart supplies the brain?", ["2–5%", "15–20%", "40–50%", "65–70%"], 1, "Brain receives 15–20% of cardiac output; interruption causes unconsciousness and irreversible injury."],
      ["Which four cellular/structural elements appear in the revision Blood-Brain Barrier cross-section?", ["Myosin, actin, troponin, collagen", "Endothelial cell, tight junction, pericyte, astrocyte", "Pia, dura, cerebrospinal fluid, neuron", "Axon, dendrite, myelin, Schwann"], 1, "Blood-brain barrier is a highly selective barrier critical to consider during central nervous system drug development."],
      ["What is the typical width of the synaptic cleft labeled in the revision slide?", ["2–3 micrometers", "200–300 angstroms", "1–2 millimeters", "50–100 micrometers"], 1, "Neurotransmitters diffuse rapidly across the 200–300 angstrom synaptic cleft."],
      ["Which ion shift produces an Inhibitory Postsynaptic Potential?", ["Opening Na+ channels", "Opening Cl- or K+ channels", "Closing all K+ channels", "Opening voltage-gated Ca2+ channels"], 1, "Inhibitory postsynaptic potential hyperpolarizes the postsynaptic membrane away from threshold (GABA, glycine, serotonin, endorphins)."],
      ["Which central nervous system level houses cranial nerve nuclei III to XII and controls respiration, circulation, and digestion?", ["Cerebral cortex", "Brainstem", "Spinal cord", "Cerebellum"], 1, "Cerebrum = highest cognition; Brainstem = cranial nerve III–XII & vital centers; Spinal cord = reflexes."],
      ["Thirst and hunger belong to which category of sensations?", ["Special sensations", "General sensations", "Organic sensations", "Emotional sensations"], 2, "General = somatic/visceral; Special = vision/hearing/taste/smell; Organic = thirst/hunger; Emotional = fear/sadness."],
      ["Which three types of pain-sensitive free nerve endings (nociceptors) exist?", ["Optic, auditory, olfactory", "Mechanosensitive, chemosensitive, thermosensitive", "Alpha, beta, gamma", "Motor, sensory, associative"], 1, "Nociceptors detect unpleasant pain sensation via mechanical, chemical, and thermal stimuli."],
      ["In which group of tissues are nociceptors ABSENT?", ["Skin, arteries, periosteum", "Brain, bone, liver parenchyma, lung alveoli, visceral serous membranes", "Deep muscles and joint surfaces", "All hollow viscera"], 1, "Pain receptors are absent in brain, bone, liver parenchyma, lung alveoli, and visceral serous layer."],
      ["What percentage of headaches are extra-cranial vs. intra-cranial?", ["5–10% vs. 90–95%", "90–95% vs. 5–10%", "50% vs. 50%", "70% vs. 30%"], 1, "Extra-cranial (tension, spasm, sinusitis, eye, tooth, anemia); Intra-cranial (meningeal, tumor, loss of cerebrospinal fluid, migraine, hypertension)."],
      ["Which symptom appears on the revision Peripheral Neuropathy infographic?", ["Increased bone density", "Ulcers, burning pain, numbness, trouble sleeping & increased falls", "Pupil dilation and tachycardia", "Muscle hypertrophy"], 1, "Also sensitivity to touch, lack of sensation, and difficulty walking; commonly caused by diabetes."],
      ["Drawing and painting use distal limb muscles and are classified as ___ movements.", ["Gross", "Fine", "Skilled", "Reflex"], 1, "Fine = distal (drawing); Gross = axial/proximal (standing/walking); Skilled = mixed."],
      ["Where are Lower Motor Neuron cell bodies located?", ["Cerebral cortex only", "Anterior horn cells & cranial nerve motor nuclei", "Dorsal root ganglia", "Lateral horn cells (LHCs)"], 1, "A lesion in either upper motor neuron or lower motor neuron causes paralysis."]
    ], [
      ["Central nervous system / Meninges / blood-brain barrier", true, "Final Rev • Nervous system"],
      ["Synapses / excitatory postsynaptic potential / inhibitory postsynaptic potential", true, "Final Rev • Nervous system"],
      ["Sensations & Pain", true, "Final Rev • Nervous system"],
      ["Headache & Neuropathy", true, "Final Rev • Nervous system"],
      ["Reflex Arc", true, "Final Rev • Nervous system"],
      ["Motor / upper motor neuron / lower motor neuron", true, "Final Rev • Nervous system"]
    ], [
      ["Describe Meninges, cerebrospinal fluid volume/location, and two roles of cerebrospinal fluid.", "Outer Dura mater ('hard mother'), middle Arachnoid (spider web), inner vascular Pia mater ('tender mother'). Cerebrospinal fluid (150 ml) flows between pia and arachnoid. Roles: protective cushion & diagnostic (lumbar puncture for meningitis).", [["3 layers outer→inner", ["dura", "arachnoid", "pia"]], ["150 ml, subarachnoid", ["150", "pia", "arachnoid"]], ["Protective & diagnostic", ["protect", "lumbar", "meningitis"]]]],
      ["Compare excitatory postsynaptic potential and inhibitory postsynaptic potential with ionic changes and two neurotransmitter examples each.", "Excitatory postsynaptic potential: local depolarization bringing neuron closer to threshold (Na+/K+ channels; Norepinephrine, epinephrine, acetylcholine). Inhibitory postsynaptic potential: local hyperpolarization driving away from threshold (Cl- or K+; GABA, glycine, serotonin, endorphins).", [["Excitatory postsynaptic potential + neurotransmitters", ["epsp", "depolarization", "na+", "norepinephrine", "epinephrine", "ach"]], ["Inhibitory postsynaptic potential + neurotransmitters", ["ipsp", "hyperpolarization", "cl-", "gaba", "glycine", "serotonin", "endorphin"]]]],
      ["Classify Headache causes into Extra-cranial (90–95%) and Intra-cranial (5–10%) with three examples each.", "Extra-cranial (90–95%): tension headache, muscle spasm, eye diseases, sinusitis, toothache, anemia. Intra-cranial (5–10%): meningeal irritation, brain tumor, loss of cerebrospinal fluid, migraine, hypertension.", [["Extra-cranial 90–95% + 3", ["90", "95", "tension", "spasm", "sinusitis", "eye", "toothache", "anemia"]], ["Intra-cranial 5–10% + 3", ["5", "10", "meningeal", "tumor", "loss of csf", "migraine", "hypertension"]]]],
      ["Distinguish Fine, Gross, and Skilled voluntary movements and list the 5 components of a Reflex Arc.", "Fine (distal, drawing/painting), Gross (axial/proximal, standing/walking), Skilled (mixed). Reflex arc: Receptor → Afferent neuron → Integration center (interneuron) → Efferent neuron → Effector organ.", [["Fine, Gross, Skilled", ["fine", "distal", "gross", "proximal", "skilled", "mixed"]], ["5 reflex arc parts", ["receptor", "afferent", "integration", "efferent", "effector"]]]]
    ], [
      ["Describe the anatomical protection of the central nervous system (Meninges, cerebrospinal fluid, increased intracranial pressure, and Blood-Brain Barrier).", "Protected by skull/spine, 3 meninges (dura, arachnoid, pia), 150 ml cerebrospinal fluid (protective & lumbar puncture), normal intracranial pressure 5–15 mm Hg (increased intracranial pressure from tumor/edema/excess cerebrospinal fluid/hemorrhage → headache, confusion, shallow breathing, ↑blood pressure, nausea). Blood-brain barrier (endothelial cells, tight junctions, pericytes, astrocytes) restricts entry and impacts central nervous system drug development.", [["Meninges & cerebrospinal fluid", ["dura", "arachnoid", "pia", "150", "lumbar"]], ["Increased intracranial pressure range, causes, signs", ["5-15", "5–15", "tumor", "edema", "hemorrhage", "confusion", "shallow"]], ["Blood-brain barrier components & drug relevance", ["endothelial", "tight junction", "pericyte", "astrocyte", "drug"]]]],
      ["Explain Pain Sensation (nociceptors & distribution), Peripheral Neuropathy, and upper motor neuron vs. Lower motor neuron.", "Pain uses mechano-, chemo-, and thermosensitive nociceptors; widely distributed (skin, arteries, periosteum, joints, viscera, muscles) but absent in brain, bone, liver parenchyma, lung alveoli, visceral serosa. Peripheral neuropathy affects motor/sensory/autonomic nerves (diabetes → ulcers, burning, numbness, falls). Upper motor neuron = cortex/brainstem descending tracts; Lower motor neuron = anterior horn cells/cranial motor nuclei; lesion in either → paralysis.", [["Nociceptors & absent sites", ["mechano", "chemo", "thermo", "absent", "brain", "bone", "liver", "alveoli"]], ["Peripheral neuropathy", ["diabetes", "ulcer", "burning", "numb", "fall"]], ["Upper motor neuron vs lower motor neuron & paralysis", ["umn", "lmn", "anterior horn", "paralysis"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-9", "rev-9", [
      ["Massive fiber bundle connecting left & right cerebral hemispheres (2 words).", "Corpus callosum", ["corpus callosum"], "Final Rev • Nervous system: Bridges both hemispheres."],
      ["Normal cerebrospinal fluid total volume in milliliters (1–2 words).", "150 ml", ["150", "150 ml", "150ml"], "Final Rev • Nervous system: Flows between pia and arachnoid."],
      ["Normal intracranial pressure range in mm Hg (1–2 words).", "5–15 mm Hg", ["5-15", "5–15", "5-15 mm hg", "5–15 mm hg"], "Final Rev • Nervous system: Higher values indicate increased intracranial pressure."],
      ["Selective capillary barrier separating blood from central nervous system (2–3 words).", "Blood-brain barrier", ["bbb", "blood-brain barrier", "blood brain barrier"], "Final Rev • Nervous system: Key factor in central nervous system drug development."],
      ["Specific free nerve endings detecting pain (1 word).", "Nociceptors", ["nociceptor", "nociceptors"], "Final Rev • Nervous system: Mechano-, chemo-, and thermosensitive."],
      ["Clinical outcome of either an upper motor neuron or lower motor neuron lesion (1 word).", "Paralysis", ["paralysis"], "Final Rev • Nervous system: Loss of motor output to effector muscles."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-9", "rev-9", [
      ["Define Synapse and briefly state how signals pass from the presynaptic to the postsynaptic neuron.", "Junction between two neurons where neurotransmitters diffuse across the synaptic cleft to bind postsynaptic receptors (excitatory or inhibitory).", [["Junction between two neurons", ["junction", "two neurons", "presynaptic", "postsynaptic"]], ["Neurotransmitter diffusion & receptors", ["neurotransmitter", "cleft", "receptor"]]], "Final Rev 6–12 • Nervous System"],
      ["Define Headache and state the percentage split between its extra-cranial and intra-cranial causes.", "Pain referred to the surface of the head from deep head structures (90–95% extra-cranial; 5–10% intra-cranial).", [["Referred pain to head surface", ["referred", "surface", "head", "deep"]], ["Extra vs intra-cranial", ["extra", "intra", "90", "5"]]], "Final Rev 6–12 • Nervous System"],
      ["Define Peripheral Neuropathy, stating which nerve types it affects and its most common cause.", "General term describing disease affecting peripheral motor, sensory, or autonomic nerves (commonly due to diabetes).", [["Disease of peripheral nerves", ["disease", "peripheral", "motor", "sensory", "autonomic"]], ["Common cause", ["diabetes"]]], "Final Rev 6–12 • Nervous System"],
      ["Define Reflex using its three key characteristics, and name the neural pathway that mediates it.", "Rapid, involuntary, predictable response brought about by a sensory stimulus (mediated via the reflex arc).", [["Rapid, involuntary, predictable", ["rapid", "involuntary", "predictable"]], ["Sensory stimulus / arc", ["stimulus", "reflex arc"]]], "Final Rev 6–12 • Nervous System"]
    ]);

    // --- REV 10: Autonomic Nervous System (Final Rev ~Slides 70–90) — 38 Qs ---
    addRevisionBatch("rev-10", [
      ["Which spinal cord site gives rise to Autonomic vs. Somatic efferent neurons?", ["Anterior horn cells vs. Lateral horn cells (LHCs)", "Lateral horn cells (LHCs) vs. Anterior horn cells", "Dorsal horn cells vs. Ventral horn cells", "Dorsal root ganglia vs. Lateral horn cells (LHCs)"], 1, "Autonomic nervous system originates in LHCs (2 neurons); Somatic originates in anterior horn cells (1 neuron)."],
      ["Which role comparison distinguishes Autonomic from Somatic nervous system?", ["Autonomic initiates (always excitatory); Somatic regulates", "Autonomic regulates (excitatory/inhibitory); Somatic initiates (always excitatory)", "Autonomic is always inhibitory; Somatic is excitatory or inhibitory", "Both divisions strictly initiate voluntary contractions"], 1, "Autonomic nervous system supplies smooth/cardiac muscle and exocrine glands; Somatic supplies skeletal muscle only."],
      ["Which three functions describe an Autonomic Ganglion?", ["ATP synthesis, mitosis, excretion", "Site of relay, distributing center, site of action of drugs", "Pain reception, reflex center, cerebrospinal fluid flow", "Muscle contraction, bone growth, hormone storage"], 1, "Four types: lateral, collateral, terminal, and adrenal gland."],
      ["Which five organs ('5S') receive SYMPATHETIC innervation ONLY?", ["Stomach, Salivary, Spine, Sinus, Septum", "Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal gland", "Heart, Lungs, Liver, Bladder, Eye", "Salivary, Genitals, Heart, Gut, Lungs"], 1, "Remember the 5 S's: Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal."],
      ["On which two organs are sympathetic and parasympathetic effects NOT simply opposite?", ["Eye and heart", "Salivary glands and genital organs", "Lungs and urinary bladder", "Stomach and intestines"], 1, "Salivary glands secrete viscous vs. watery saliva; genitals cooperate."],
      ["Compare the anatomical origin of Sympathetic vs. Parasympathetic divisions.", ["Cranio-sacral vs. Thoraco-lumbar", "Thoraco-lumbar (T1–L2) vs. Cranio-sacral (cranial nerve III, VII, IX, X & S2–S4)", "C1–C8 vs. L1–L5", "T1–T6 vs. S1–S5"], 1, "Sympathetic = T1–L2; Parasympathetic = cranial nerve III, VII, IX, X and S2–S4."],
      ["Which statement correctly contrasts Sympathetic vs. Parasympathetic ganglia and fibers?", ["Sympathetic: terminal, long pre/short post; Parasympathetic: lateral, short pre/long post", "Sympathetic: lateral/collateral, short pre/long post; Parasympathetic: terminal, long pre/short post", "Sympathetic: lateral/collateral, long pre/short post; Parasympathetic: terminal, short pre/long post", "Sympathetic: terminal, short pre/long post; Parasympathetic: collateral, long pre/short post"], 1, "Both release acetylcholine at autonomic ganglia."],
      ["Parasympathetic vagal tone on the heart's sinoatrial node reduces intrinsic rate from ___ to ___ bpm.", ["160 to 100", "120 to 70–90", "90 to 40", "70 to 50"], 1, "Vagal tone preserves cardiac energy during rest; sympathetic arteriolar tone maintains blood pressure."],
      ["Which organ-chart pairing is CORRECT for Parasympathetic vs. Sympathetic action?", ["Eye: far vision vs. near vision", "Salivary: watery vs. viscous secretions", "Lungs: dilate bronchi vs. constrict bronchi", "Bladder: relax wall vs. contract wall"], 1, "Parasympathetic: near vision, watery saliva, ↓heart rate, constrict bronchi, contract bladder."],
      ["Which four sites contain Cholinergic neurons secreting acetylcholine?", ["All postganglionic sympathetic, adrenal medulla, cardiac vessels, and skin", "All preganglionic, all para postganglionic, sym to sweat/skeletal vessels, and neuromuscular junction", "Postganglionic sym to heart, bronchi, spleen, and pupil dilator", "Adrenal cortex, renal arterioles, hair follicles, and sensory roots"], 1, "All preganglionic autonomic fibers (sym and para) are cholinergic."],
      ["How many subtypes exist for Nicotinic vs. Muscarinic cholinergic receptors?", ["5 nicotinic; 2 muscarinic", "2 nicotinic (Nn, Nm); 5 muscarinic (M1–M5)", "4 nicotinic; 4 muscarinic", "1 nicotinic; 2 muscarinic"], 1, "Nicotinic (always excitatory) = ganglia & neuromuscular junction; Muscarinic (exc/inhib) = para effectors & sweat glands."],
      ["Which blocker inhibits Neuromuscular (Nm) nicotinic receptors vs. Muscarinic receptors?", ["Atropine vs. Curare", "Curare vs. Atropine", "Propranolol vs. Phentolamine", "Nicotine small dose vs. Acetylcholine"], 1, "Large-dose nicotine blocks Nn ganglia; curare blocks Nm; atropine blocks muscarinic."],
      ["What are two key clinical uses of Atropine?", ["Asthma and hypertension", "Fundus examination (mydriasis) and anti-spasmodic relief of colic", "Cardiac arrhythmia and skeletal paralysis", "Menstruation and diabetes"], 1, "Atropine is a parasympatholytic (cholinergic antagonist)."],
      ["From which structure is adrenaline (epinephrine) EXCLUSIVELY released?", ["Sympathetic postganglionic endings", "Adrenal medulla chromaffin cells", "Parasympathetic terminal ganglia", "Somatic motor nerve terminals"], 1, "Chromaffin cells of the adrenal medulla release epinephrine and norepinephrine into blood."],
      ["Which adrenergic receptor sits on preganglionic neurons for inhibitory autoregulation?", ["α1", "α2", "β1", "β2"], 1, "α2 inhibits neurotransmitter release; α1 excites vessels/sphincters/dilator pupillae."],
      ["Which drug-receptor match is CORRECT for clinical use?", ["β2 antagonist for asthma; α1 & β1 agonists for hypertension", "β2 agonist for bronchial asthma; α1 & β1 blockers for hypertension", "α2 agonist for bronchial asthma; curare for hypertension", "Propranolol for α1 blockade; phentolamine for β1 blockade"], 1, "β1 blockers (propranolol) also treat cardiac arrhythmia; phentolamine blocks α receptors."]
    ], [
      ["Autonomic vs Somatic", true, "Final Rev • Autonomic nervous system"],
      ["Ganglia & 5S", true, "Final Rev • Autonomic nervous system"],
      ["Sympathetic vs Parasympathetic Divisions", true, "Final Rev • Autonomic nervous system"],
      ["Tone & Organ Effects", true, "Final Rev • Autonomic nervous system"],
      ["Cholinergic System", true, "Final Rev • Autonomic nervous system"],
      ["Adrenergic System", true, "Final Rev • Autonomic nervous system"]
    ], [
      ["Compare Autonomic and Somatic nervous systems across 5 criteria.", "Efferent neurons (2 vs 1), organs (smooth/cardiac/glands vs skeletal), role (regulatory exc/inhib vs excitatory initiation), neurotransmitters (acetylcholine/norepinephrine vs acetylcholine only), ganglia (present vs absent), site (LHCs vs anterior horn cells).", [["2 vs 1 neuron & ganglia", ["two", "2", "one", "1", "ganglia", "lhc", "ahc"]], ["Organs, role & neurotransmitters", ["smooth", "cardiac", "skeletal", "regulat", "ach", "norepinephrine"]]]],
      ["Explain Tonic Activity (both sympathetic & parasympathetic) and list the 5S organs.", "Sympathetic tone: partial arteriolar vasoconstriction maintaining blood pressure and glucose. Parasympathetic tone: vagal tone on sinoatrial node lowering heart rate 120→70–90 bpm & gastrointestinal tract tone. 5S: Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal gland.", [["Sympathetic & Parasympathetic tone", ["arteriole", "blood pressure", "glucose", "vagal", "san", "120", "70", "90"]], ["5S organs", ["skin", "sweat", "spleen", "skeletal", "supra-renal", "adrenal"]]]],
      ["Contrast Nicotinic and Muscarinic receptors (sites, subtypes, effect, blockers).", "Nicotinic: ganglia & neuromuscular junction; 2 subtypes (Nn, Nm); excitatory; blocked by large-dose nicotine (Nn) & curare (Nm). Muscarinic: para effectors & sweat glands; 5 subtypes (M1–M5); excitatory/inhibitory; blocked by atropine.", [["Nicotinic", ["nicotinic", "ganglia", "nmj", "nn", "nm", "curare"]], ["Muscarinic", ["muscarinic", "m1", "m5", "sweat", "atropine"]]]],
      ["Summarize the clinical uses of Atropine, β2 agonists, α1 blockers, and β1 blockers.", "Atropine: fundus exam (mydriasis) & colic (anti-spasmodic). β2 agonist: bronchodilation for bronchial asthma. α1 & β1 blockers: antihypertensive. β1 blocker (propranolol): cardiac arrhythmia.", [["Atropine & β2 agonist", ["atropine", "fundus", "mydriasis", "colic", "b2", "β2", "asthma", "bronchodilat"]], ["α1 & β1 blockers", ["a1", "α1", "b1", "β1", "hypertens", "arrhythmia", "propranolol"]]]]
    ], [
      ["Compare Sympathetic and Parasympathetic divisions (metabolism, origin, ganglia, fibers, neurotransmitter, and organ effects).", "Sympathetic: catabolic (fight-or-flight), generalized, T1–L2, lateral/collateral, short pre/long post, norepinephrine; dilates pupil/bronchi, viscous saliva, ↑heart rate/contraction, inhibits stomach/intestines, glucose release, relaxes bladder/contracts sphincter. Parasympathetic: anabolic (rest-and-digest), localized, cranial nerve III/VII/IX/X & S2–S4, terminal, long pre/short post, acetylcholine; opposite actions.", [["Origins, ganglia, fibers, neurotransmitter", ["catabolic", "anabolic", "t1", "cranio", "lateral", "terminal", "short", "long"]], ["Organ actions", ["pupil", "saliv", "heart", "bronchi", "stomach", "liver", "bladder", "sphincter"]]]],
      ["Explain chemical transmission in the autonomic nervous system: Cholinergic sites, Adrenergic sites, and α1/α2/β1/β2 receptors.", "Cholinergic (acetylcholine): all preganglionic, all para postganglionic, sym to sweat/skeletal vessels, neuromuscular junction (nicotinic vs muscarinic). Adrenergic (norepinephrine; Epi ONLY from adrenal medulla): α1 (vessels/sphincters/dilator pupillae, exc, phentolamine), α2 (preganglionic autoregulation, inhib), β1 (heart, exc, propranolol), β2 (viscera/vessels/bronchi, inhib, β2 agonist).", [["Cholinergic & Adrenergic sites", ["preganglionic", "sweat", "nmj", "adrenal medulla", "epinephrine"]], ["α1, α2, β1, β2 + drugs", ["a1", "α1", "a2", "α2", "b1", "β1", "b2", "β2", "phentolamine", "propranolol"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-10", "rev-10", [
      ["Spinal cord region giving rise to autonomic efferent neurons (1–3 words).", "Lateral horn cells", ["lhc", "lhcs", "lateral horn", "lateral horn cells"], "Final Rev • Autonomic nervous system: Somatic originates in anterior horn cells."],
      ["Autonomic blocker used for fundus examination and colic (1 word).", "Atropine", ["atropine"], "Final Rev • Autonomic nervous system: Classic muscarinic antagonist."],
      ["Neuromuscular blocker acting on Nm nicotinic receptors (1 word).", "Curare", ["curare"], "Final Rev • Autonomic nervous system: Blocks skeletal muscle neuromuscular junction."],
      ["Alpha adrenergic receptor blocker named in the table (1 word).", "Phentolamine", ["phentolamine"], "Final Rev • Autonomic nervous system: Beta blocker is propranolol."],
      ["Beta adrenergic receptor blocker named in the table (1 word).", "Propranolol", ["propranolol"], "Final Rev • Autonomic nervous system: Used for hypertension and cardiac arrhythmia."],
      ["Gland acting as the ONLY source of adrenaline release (2 words).", "Adrenal medulla", ["adrenal medulla", "adrenal gland", "supra-renal gland"], "Final Rev • Autonomic nervous system: Modified sympathetic ganglion with chromaffin cells."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-10", "rev-10", [
      ["Define Autonomic Ganglion, stating where it is located and listing its three main functions.", "Collection of nerve cell bodies outside the central nervous system acting as a relay site, distributing center, and site of action of drugs.", [["Collection of nerve cells outside central nervous system", ["outside", "cns", "nerve cell", "collection"]], ["3 functions", ["relay", "distribut", "drug"]]], "Final Rev 6–12 • Autonomic nervous system"],
      ["Define Tonic Activity in the autonomic nervous system and give one physiological example.", "Continuous mild autonomic activity all the time (e.g., arteriolar blood pressure tone; vagal tone slowing sinoatrial node).", [["Continuous mild activity", ["continuous", "mild", "all the time"]], ["Example", ["arteriole", "bp", "blood pressure", "vagal", "san", "70"]]], "Final Rev 6–12 • Autonomic nervous system"],
      ["Define Cholinergic Agonist vs. Cholinergic Antagonist, including their alternative autonomic terms.", "Agonists (parasympathomimetics) mimic acetylcholine actions; antagonists (parasympatholytics, e.g., atropine) produce actions opposite to acetylcholine.", [["Agonist = parasympathomimetic", ["parasympathomimetic", "similar", "ach"]], ["Antagonist = parasympatholytic", ["parasympatholytic", "opposite", "atropine"]]], "Final Rev 6–12 • Autonomic nervous system"],
      ["Define Adrenergic Agonist vs. Adrenergic Antagonist, including their alternative autonomic terms.", "Agonists (sympathomimetics, e.g., β2 agonists) mimic catecholamines; antagonists (sympatholytics, e.g., α1/β1 blockers) oppose catecholamines.", [["Agonist = sympathomimetic", ["sympathomimetic", "similar", "catecholamine"]], ["Antagonist = sympatholytic", ["sympatholytic", "opposite", "blocker"]]], "Final Rev 6–12 • Autonomic nervous system"]
    ]);

    // --- REV 11: Anatomy — Terminology, Body Plan, Bones & Muscles (Final Rev ~Slides 91–107) — 36 Qs ---
    addRevisionBatch("rev-11", [
      ["Gross anatomy studied area by area vs. system by system is:", ["Surface vs. Microscopic", "Regional vs. Systemic", "Systemic vs. Regional", "Histology vs. Gross"], 1, "Surface anatomy studies external form and relation to deeper structures."],
      ["In Standard Anatomical Position, how is the body oriented?", ["Lying face upward, palms down", "Erect, face forward, feet together, palms forward", "Seated, palms facing thighs", "Prone, head turned laterally"], 1, "Supine = lying face upward; Prone = lying face downward."],
      ["Which directional pair means closest to vs. farthest from the point of limb attachment?", ["Superior vs. Inferior", "Proximal vs. Distal", "Medial vs. Lateral", "Superficial vs. Deep"], 1, "Cephalic/caudal = superior/inferior; Ventral/dorsal = anterior/posterior."],
      ["Approximation of two ventral aspects (bending) vs. straightening is:", ["Abduction vs. adduction", "Flexion vs. extension", "Inversion vs. eversion", "Pronation vs. supination"], 1, "Flexion bends ventral surfaces together; extension separates them."],
      ["Rotation of the forearm so the palm faces posteriorly vs. anteriorly:", ["Supination vs. pronation", "Pronation vs. supination", "Inversion vs. eversion", "Opposition vs. circumduction"], 1, "Pronation turns palm posteriorly; supination turns palm anteriorly."],
      ["Turning the sole of the foot inwards vs. outwards:", ["Flexion vs. extension", "Inversion vs. eversion", "Abduction vs. adduction", "Pronation vs. supination"], 1, "Inversion = sole inward; Eversion = sole outward."],
      ["Which movement combines flexion, extension, abduction, and adduction?", ["Opposition", "Circumduction", "Rotation", "Pronation"], 1, "Opposition brings the thumb into contact with the other 4 fingers."],
      ["A cut through an organ at a right angle to its length is a ___ plane.", ["Longitudinal", "Transverse / cross", "Oblique", "Sagittal"], 1, "Longitudinal = along length; Oblique = non-right angle."],
      ["Which structure separates the thoracic cavity from the abdominopelvic cavity?", ["Peritoneum", "Diaphragm", "Mediastinum", "Sternum"], 1, "Mediastinum holds all thoracic structures except the lungs."],
      ["Match the three serous membranes: Pericardium, Pleura, Peritoneum.", ["Lungs; heart; abdomen", "Heart; lungs/thorax; abdominopelvic cavity", "Brain; lungs; heart", "Thorax; abdomen; heart"], 1, "Double membrane secreting fluid for lubricated sliding movements."],
      ["Which bones belong to the AXIAL skeleton?", ["Clavicle, scapula, humerus, femur", "Skull, hyoid bone, vertebral column, thoracic cage", "Pelvic girdle and lower limbs", "Carpals, metacarpals, phalanges"], 1, "Appendicular = shoulder/pelvic girdles and upper/lower limbs."],
      ["In a long bone, what is the role of the epiphyseal plate of cartilage?", ["Protects the spinal cord", "Responsible for increase in bone length", "Stores fat in periosteum", "Reduces tendon friction"], 1, "Epiphysis = expanded articulating ends; Diaphysis = compact shaft with marrow canal."],
      ["Maxillary and frontal paranasal air sinuses exemplify ___ bones, which ___.", ["Sesamoid; protect spinal cord", "Pneumatic; decrease skull weight & aid voice resonance", "Short; form wrist joints", "Flat; grow in length"], 1, "Short = carpals/tarsals; Flat = skull roof/scapula/ribs; Irregular = vertebrae; Sesamoid = patella."],
      ["Which facial bone articulates directly with the temporal bone?", ["Maxilla", "Mandible", "Zygomatic", "Nasal"], 1, "Skull landmarks include mastoid process, mental protuberance, angle of mandible, and zygomatic arch."],
      ["Which counts describe the regions of the vertebral column?", ["5C, 12T, 7L, 1S, 1Co", "7C, 12T, 5L, 1 Sacral, 1 Coccygeal", "12C, 7T, 5L, 2S", "7C, 10T, 5L, 5S"], 1, "Protects spinal cord, supports head/trunk weight, allows nerve exit & movement."],
      ["Approximately how many skeletal muscles exist in a typical human?", ["206 (~103 pairs)", "~680 (~320 bilateral pairs)", "1,200 (~600 pairs)", "320 total"], 1, "Each muscle has a fixed Origin and a mobile Insertion."]
    ], [
      ["Terminology & Planes", true, "Final Rev • Anatomy"],
      ["Movements & Cavities", true, "Final Rev • Anatomy"],
      ["Bone Functions & Shapes", true, "Final Rev • Anatomy"],
      ["Axial & Appendicular", true, "Final Rev • Anatomy"],
      ["Muscles & Joints", true, "Final Rev • Anatomy"]
    ], [
      ["List the six functions and four components of the Skeleton.", "Functions: framework, levers for muscles, organ protection, mineral storage, hemopoiesis (red blood cell synthesis), energy storage. Components: bones, cartilage, ligaments, tendons.", [["6 functions", ["framework", "lever", "protect", "mineral", "hemopoiesis", "energy"]], ["4 components", ["bone", "cartilage", "ligament", "tendon"]]]],
      ["Classify the 6 bone shapes with one example and one key function/feature each.", "Long (appendicular; epiphysis/diaphysis/plate), Short (carpals/tarsals), Flat (skull roof/scapula/ribs; protection/muscle attachment), Pneumatic (maxillary/frontal sinuses; ↓weight, voice resonance), Irregular (vertebrae; cord protection), Sesamoid (patella; ↓tendon friction).", [["Long, Short, Flat", ["long", "short", "carpal", "flat", "scapula", "rib"]], ["Pneumatic, Irregular, Sesamoid", ["pneumatic", "sinus", "irregular", "vertebra", "sesamoid", "patella"]]]],
      ["Define Origin vs. Insertion and compare Fibrous, Cartilaginous, and Synovial joints.", "Origin = most fixed muscle attachment; Insertion = most mobile. Joints: Fibrous (fixed; skull), Cartilaginous (partly movable; spine/ribcage), Synovial (wide motion; shoulder/neck/knee/wrist).", [["Origin vs Insertion", ["origin", "fixed", "insertion", "mobile"]], ["3 joint types", ["fibrous", "skull", "cartilaginous", "vertebral", "synovial", "knee", "shoulder"]]]]
    ], [
      ["Summarize Anatomical Position, Directional Terms, Planes, Cavities, and Serous Membranes.", "Position: erect, face/feet/palms forward (supine face up, prone face down). Directions: superior/inferior, medial/lateral, proximal/distal, superficial/deep, anterior/posterior. Planes: longitudinal, transverse/cross, oblique. Diaphragm separates thoracic (mediastinum excludes lungs) & abdominopelvic. Serosae: pericardium (heart), pleura (lungs), peritoneum (abdomen).", [["Positions & directions", ["erect", "supine", "prone", "proximal", "distal", "medial", "lateral"]], ["Planes & cavities", ["longitudinal", "transverse", "oblique", "diaphragm", "mediastinum"]], ["Serosae", ["pericardium", "pleura", "peritoneum"]]]],
      ["Describe the Axial and Appendicular Skeletons, Long Bone anatomy, and Vertebral Column functions.", "Axial: skull, hyoid, vertebral column (7C, 12T, 5L, 1S, 1Co; weight, cord protection, nerve exit, muscle attachment, movement), thoracic cage. Appendicular: pectoral girdle (clavicle, scapula), upper limb (humerus, radius, ulna, carpals, metacarpals, phalanges), pelvic girdle (coxal, sacrum), lower limb (femur, patella, tibia, fibula, tarsals, metatarsals). Long bone: epiphysis, diaphysis, marrow canal, periosteum, epiphyseal plate.", [["Axial & vertebral regions", ["skull", "hyoid", "thoracic", "7", "12", "5", "sacral", "coccygeal"]], ["Appendicular bones", ["clavicle", "scapula", "humerus", "radius", "ulna", "coxal", "femur", "tibia", "fibula"]], ["Long bone parts", ["epiphysis", "diaphysis", "periosteum", "epiphyseal plate"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-11", "rev-11", [
      ["Movement bringing thumb to contact the other 4 fingers (1 word).", "Opposition", ["opposition"], "Final Rev • Anatomy: Precision grasping."],
      ["Central thoracic compartment excluding the lungs (1 word).", "Mediastinum", ["mediastinum"], "Final Rev • Anatomy: Houses heart, trachea, etc."],
      ["Serous membrane lining the abdominopelvic cavity (1 word).", "Peritoneum", ["peritoneum"], "Final Rev • Anatomy: Heart = pericardium; lungs = pleura."],
      ["Compact shaft of a long bone containing marrow canal (1 word).", "Diaphysis", ["diaphysis"], "Final Rev • Anatomy: Articulating ends = epiphysis."],
      ["Fixed joints found between fused skull bones (1–2 words).", "Fibrous joints", ["fibrous", "fibrous joints"], "Final Rev • Anatomy: Spine = cartilaginous; knee = synovial."],
      ["Most mobile attachment of a skeletal muscle (1 word).", "Insertion", ["insertion"], "Final Rev • Anatomy: Most fixed = origin."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-11", "rev-11", [
      ["Define Anatomy and name the three subdivisions of gross (macroscopic) anatomy.", "Science investigating body structure. Gross subdivisions: Regional (area by area), Systemic (system by system), and Surface (external form vs. deeper structures).", [["Body structure", ["structure", "investigat"]], ["Regional, Systemic, Surface", ["regional", "systemic", "surface"]]], "Final Rev 6–12 • Anatomy"],
      ["Define Serous Membrane (Serosa), stating its structure/secretion and naming the three major body serosae.", "Smooth double membrane lining body cavities and organs, secreting serous fluid for lubricated sliding movements (pericardium, pleura, peritoneum).", [["Double membrane + fluid", ["double", "fluid", "lubricat"]], ["3 examples", ["pericardium", "pleura", "peritoneum"]]], "Final Rev 6–12 • Anatomy"],
      ["Define Pneumatic Bones, giving an example and stating their two main functions.", "Air-filled skull bones (paranasal sinuses: maxillary/frontal) that decrease skull weight and aid voice resonance.", [["Air-filled sinuses", ["air", "sinus", "paranasal", "maxillary", "frontal"]], ["Weight & resonance", ["weight", "resonance"]]], "Final Rev 6–12 • Anatomy"],
      ["Define Sesamoid Bones, stating where they are located, their function, and one classic example.", "Small bone nodules embedded in muscle tendons near origin/insertion (e.g., patella) to diminish friction.", [["Embedded in tendons", ["nodule", "tendon"]], ["Diminish friction / patella", ["friction", "patella"]]], "Final Rev 6–12 • Anatomy"]
    ]);

    // --- REV 12: Medical Terminology (Final Rev ~Slides 108–111) — 32 Qs ---
    addRevisionBatch("rev-12", [
      ["Medical terminology is built primarily from which two classical languages?", ["German and French", "Greek and Latin", "Arabic and Greek", "Italian and English"], 1, "Composed of roots, prefixes, and suffixes."],
      ["Which word part carries the core foundation and main meaning of a medical term?", ["Prefix", "Root", "Suffix", "Vowel"], 1, "Prefixes begin a term; suffixes end a term to show condition, procedure, or study."],
      ["Which example literally means 'slow heartbeat with inflammation'?", ["Tachycardia", "Bradycarditis", "Cardiomegaly", "Cardiorraphy"], 1, "brady- (slow) + cardi- (heart) + -itis (inflammation)."],
      ["Which prefix means 'abnormal or difficult' as in dyspnea?", ["Hyper-", "Hypo-", "Dys-", "Tachy-"], 2, "dys- = abnormal/difficult; hyper- = over/excessive; hypo- = under/below."],
      ["Which combining form means 'cartilage'?", ["oste/o", "arthr/o", "chondr/o", "my/o"], 2, "chondromalacia = cartilage softening."],
      ["What do osteoporosis, osteonecrosis, and osteogenesis mean respectively?", ["Bone death; porous bones; bone formation", "Porous bones; bone tissue death; bone formation", "Joint repair; bone pain; muscle inflammation", "Bone growth; cartilage softening; joint study"], 1, "-necrosis = tissue death; -genesis = formation."],
      ["What does 'cardiorraphy' mean in the cardiovascular system table?", ["Enlarged heart", "Suturing of the heart", "Vessel surgical repair", "Heart muscle disease"], 1, "cardiomegaly = enlarged heart; angioplasty = vessel repair."],
      ["Which term represents surgical incision into the chest?", ["Bronchoscope", "Thoracotomy", "Dyspnea", "Pulmonology"], 1, "thorac/o (chest) + -tomy (incision)."],
      ["What does the suffix '-algia' mean in 'neuralgia'?", ["Repair", "Pain", "Removal", "Study of"], 1, "neuralgia = nerve pain."],
      ["Which digestive term means surgical removal of the gallbladder?", ["Colonoscopy", "Gastritis", "Cholecystectomy", "Enteritis"], 2, "hepat/o = liver; gastr/o = stomach; col/o = colon; enter/o = intestine."],
      ["Which endocrine suffix means 'secrete' and which term removes the adrenal gland?", ["-pathy; pancreatitis", "-crine; adrenalectomy", "-plasty; hypothyroidism", "-graphy; endocrinology"], 1, "endocrin/o, thyr/o, pancreat/o, adren/o."],
      ["Correct ascending order of the structural levels of the body in Lecture 12:", ["Tissue → Cell → Organ → System", "Cell → Tissue → Organ → System", "Organ → System → Cell → Tissue", "System → Organ → Tissue → Cell"], 1, "Cell → Tissue → Organ → System."],
      ["What does 'synergistic' mean in drug/action interactions?", ["Opposing actions", "Acting together for an increased effect", "Sudden severe onset", "Long-lasting or recurring"], 1, "Antagonistic = opposing; Acute = sudden/severe; Chronic = long-lasting/recurring."],
      ["Which pairing correctly distinguishes Symptom from Sign?", ["Symptom = objective/rash; Sign = subjective/pain", "Symptom = subjective felt by patient; Sign = objective/physical finding", "Both are written drug orders", "Both mean predicted outcome"], 1, "Diagnosis = identification; Prognosis = predicted course and outcome."]
    ], [
      ["Prefixes & Suffixes", true, "Final Rev • MedTerm"],
      ["General & cardiovascular Terms", true, "Final Rev • MedTerm"],
      ["Pulmonary & Nervous", true, "Final Rev • MedTerm"],
      ["MSK, GI & Endocrine", true, "Final Rev • MedTerm"],
      ["Clinical & Course Terms", true, "Final Rev • MedTerm"]
    ], [
      ["Decode the three building blocks of a medical term using Bradycarditis and Osteonecrosis.", "Medical terms combine roots (core meaning), prefixes (beginning modifier), and suffixes (ending condition/procedure/study). Bradycarditis = brady- (slow) + cardi (heart) + -itis (inflammation). Osteonecrosis = oste/o (bone) + necrosis (tissue death).", [["Root, prefix, suffix roles", ["root", "prefix", "suffix"]], ["Bradycarditis & Osteonecrosis", ["slow", "heart", "inflammation", "bone", "death"]]]],
      ["Give two combining forms and two example terms for Pulmonary and Digestive systems.", "Pulmonary: pulmon/o, bronch/o, thorac/o (pulmonology, bronchitis, dyspnea, bronchoscope, thoracotomy). Digestive: gastr/o, hepat/o, col/o, enter/o (gastritis, hepatitis, cholecystectomy, colonoscopy, enteritis).", [["Pulmonary roots & terms", ["pulmon", "bronch", "thorac", "dyspnea", "bronchoscope", "thoracotomy"]], ["Digestive roots & terms", ["gastr", "hepat", "col", "enter", "cholecystectomy", "colonoscopy"]]]],
      ["Distinguish: (1) Symptom vs. Sign, (2) Diagnosis vs. Prognosis, (3) Prescription vs. Treatment.", "Symptom (subjective, pain/fever/fatigue) vs Sign (objective physical finding, rash/thermometer). Diagnosis (identifying disease via testing) vs Prognosis (predicted course/outcome). Prescription (written order for drug) vs Treatment (medical care to cure).", [["Symptom vs Sign", ["symptom", "subjective", "sign", "objective", "rash", "thermometer"]], ["Diagnosis vs Prognosis", ["diagnosis", "identif", "prognosis", "predict", "outcome"]], ["Prescription vs Treatment", ["prescription", "written", "treatment", "cure"]]]]
    ], [
      ["Provide key roots and example terms for Cardiovascular, Nervous, Musculoskeletal, and Endocrine systems.", "Cardiovascular: cardi/o, my/o, angi/o, tension (cardiomegaly, cardiorraphy, cardiomyopathy, ECG, angioplasty, hypertension/hypotension). Nervous: neur/o, cerebr/o (neuropathy, cerebrovascular, neuralgia, synapse, EEG). MSK: oste/o, arthr/o, my/o, chondr/o (arthritis, myositis, arthroplasty, chondromalacia). Endocrine: endocrin/o, thyr/o, pancreat/o, adren/o (endocrinology, hypothyroidism, pancreatitis, adrenalectomy).", [["Cardiovascular & Nervous", ["cardi", "angi", "cardiomegaly", "angioplasty", "neur", "cerebr", "neuralgia", "eeg"]], ["MSK & Endocrine", ["oste", "arthr", "chondr", "chondromalacia", "thyr", "pancreat", "adren", "adrenalectomy"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-12", "rev-12", [
      ["Medical prefix meaning 'fast' (1 word).", "Tachy-", ["tachy", "tachy-"], "Final Rev • MedTerm: Opposite of brady-."],
      ["Medical suffix meaning 'surgical repair' (1 word).", "-plasty", ["plasty", "-plasty"], "Final Rev • MedTerm: e.g., angioplasty, arthroplasty."],
      ["Medical term meaning 'difficulty breathing' (1 word).", "Dyspnea", ["dyspnea"], "Final Rev • MedTerm: dys- + -pnea."],
      ["Medical term meaning 'cartilage softening' (1 word).", "Chondromalacia", ["chondromalacia"], "Final Rev • MedTerm: chondr/o + malacia."],
      ["Written order for a medication or treatment (1 word).", "Prescription", ["prescription"], "Final Rev • MedTerm: Distinct from overall medical treatment."]
    ]);

    addDefQuestions(REVISION_QUESTIONS, "rev-12", "rev-12", [
      ["Define Synergistic vs. Antagonistic in terms of how two drugs or actions interact.", "Synergistic: acting together for an increased effect. Antagonistic: having opposing actions.", [["Synergistic = increased together", ["together", "increased", "synergistic"]], ["Antagonistic = opposing", ["oppos", "antagonistic"]]], "Final Rev 6–12 • Medical Terminology"],
      ["Define Acute vs. Chronic by contrasting their onset and duration.", "Acute: sudden or severe onset. Chronic: long-lasting or recurring condition.", [["Acute = sudden/severe", ["sudden", "severe", "acute"]], ["Chronic = long-lasting/recurring", ["long", "recurr", "chronic"]]], "Final Rev 6–12 • Medical Terminology"],
      ["Define Diagnosis vs. Prognosis in clinical practice.", "Diagnosis: identification of a condition via examination/testing. Prognosis: predicted course and outcome.", [["Diagnosis = identification", ["identif", "exam", "test"]], ["Prognosis = predicted outcome", ["predict", "course", "outcome"]]], "Final Rev 6–12 • Medical Terminology"],
      ["Define Symptom vs. Sign, specifying which is subjective vs. objective and giving one example of each.", "Symptom: subjective indication felt by patient (pain, fever, fatigue). Sign: objective physical form (rash, thermometer reading).", [["Symptom = subjective", ["subjective", "felt", "pain", "fatigue"]], ["Sign = objective/physical", ["objective", "physical", "rash", "thermometer"]]], "Final Rev 6–12 • Medical Terminology"]
    ]);

    addDefQuestions(QUESTIONS, 1, "L1", [
      ["Define Pathophysiology, specifying what kind of changes it studies and what triggers them.", "Study of functional changes in the body occurring in response to disease or injury.", [["Functional changes", ["functional", "change"]], ["Disease or injury", ["disease", "injury"]]]],
      ["Define Active Transport, stating its energy requirement and direction relative to the concentration gradient.", "Energy-demanding (ATP) transfer of a substance against its concentration gradient.", [["Requires ATP", ["energy", "atp"]], ["Against gradient", ["against", "gradient", "pump"]]]],
      ["Define Facilitated Diffusion, stating its energy requirement, direction, and the membrane proteins it uses.", "Passive transport of polar/charged solutes down gradient via channel or carrier proteins.", [["Down gradient, no ATP", ["passive", "down", "gradient", "no atp", "no energy"]], ["Channel/carrier proteins", ["channel", "carrier", "protein"]]]],
      ["Define Positive Feedback and give one physiological example.", "Output enhances the original stimulus (e.g., oxytocin in childbirth).", [["Enhances stimulus", ["enhance", "strengthen", "amplif", "stimulus"]], ["Example", ["childbirth", "labor", "oxytocin"]]]]
    ]);
    addDefQuestions(QUESTIONS, 2, "L2", [
      ["Define Free Radicals, stating their key chemical feature and how they affect cellular biomolecules.", "Unstable species with a single unpaired outer electron that damage lipids, proteins, and DNA.", [["Unpaired electron", ["unpaired", "electron", "unstable"]], ["Damages biomolecules", ["lipid", "protein", "dna", "damage", "react"]]]],
      ["Define Hypertrophy, specifying what increases and giving one cause or example.", "Adaptive increase in cell/tissue SIZE due to increased workload.", [["Increase in SIZE", ["increase", "size"]], ["Workload cause", ["workload", "exercise", "pressure", "kidney"]]]],
      ["Define Hyperplasia, specifying what increases and which types of cells can undergo it.", "Adaptive increase in cell NUMBER via mitosis in dividing tissues.", [["Increase in NUMBER", ["number", "mitosis", "proliferat"]], ["Mitotic cells", ["mitotic", "dividing", "liver", "wound", "hormon"]]]],
      ["Define Necrosis, stating whether it is physiological or pathological and its main cellular/inflammatory features.", "Always pathological cell death with swelling, organelle rupture, and inflammation.", [["Pathological death", ["pathological", "irreversible", "death"]], ["Swelling/rupture/inflammation", ["swelling", "rupture", "inflammation"]]]]
    ]);
    addDefQuestions(QUESTIONS, 3, "L3", [
      ["Define Phosphodiester Bond, stating its bond type and which carbons of adjacent sugars it connects.", "Covalent nucleic-acid backbone bond linking 3'-C of one sugar to 5'-C of the next.", [["Covalent backbone bond", ["covalent", "backbone"]], ["3' to 5' sugar linkage", ["3'", "5'", "sugar"]]]],
      ["Define Promoter, stating what binds to it and what process it initiates.", "DNA recognition region where RNA polymerase binds to initiate transcription.", [["RNA pol binding site", ["rna polymerase", "bind", "dna"]], ["Initiates transcription", ["initiat", "start", "transcription"]]]],
      ["Define Introns and Exons, clearly contrasting their fate during eukaryotic pre-mRNA splicing.", "Introns are non-coding sequences spliced out; exons are joined to form mature mRNA.", [["Introns spliced out", ["intron", "non-coding", "removed", "splic"]], ["Exons joined", ["exon", "joined", "retained", "coding"]]]],
      ["Define Genetic Code (Codon), stating its nucleotide length, amino acid vs. stop codon counts, and the start codon.", "3-nt mRNA triplets (61 amino acid + 3 stop; AUG start) read 5'→3' to order amino acids.", [["3-nt triplet", ["3", "three", "triplet", "nucleotide", "amino acid"]], ["61 + 3 stop, AUG", ["61", "stop", "aug", "start"]]]]
    ]);
    addDefQuestions(QUESTIONS, 4, "L4", [
      ["Define Nucleosome, stating its protein core and approximately how many base pairs of DNA wrap around it.", "Chromatin unit wrapping ~146 bp of DNA (~200 bp w/ linker) around an H2A/H2B/H3/H4 octamer.", [["Histone octamer + DNA", ["histone", "octamer", "dna", "wrap"]], ["146/200 bp", ["146", "200", "h2a", "beads"]]]],
      ["Define SNPs, stating how frequently they occur in the genome and what share of human DNA variation they cause.", "Single-base DNA differences every ~1,000 bp causing ~85% of human variation.", [["Single base / 1,000 bp", ["single", "base", "1,000", "1000"]], ["~85% variation", ["85%", "variation", "difference"]]]],
      ["Define Meiosis, stating the number and ploidy of daughter cells produced and how it creates genetic diversity.", "Germ-cell division (2 divisions) yielding 4 genetically diverse haploid (23) gametes.", [["4 haploid (23) gametes", ["germ", "4", "haploid", "23", "gamete"]], ["Genetic diversity", ["diversity", "crossing over", "assortment", "oocyte", "spermatocyte"]]]],
      ["Define Silent Mutation vs. Nonsense Mutation by contrasting their effects on the resulting protein.", "Silent leaves amino acid unchanged; nonsense creates a premature STOP codon.", [["Silent = same amino acid", ["silent", "same", "degenerate"]], ["Nonsense = STOP", ["nonsense", "stop", "non-functional", "nonfunctional"]]]]
    ]);
    addDefQuestions(QUESTIONS, 5, "L5", [
      ["Define Clonal Expansion in tumor biology, stating how a tumor originates and progresses.", "Tumor growth from one common ancestral mutated cell accumulating further mutations.", [["One ancestral cell", ["single", "ancestral", "common", "mutated"]], ["Accumulates mutations", ["tumor", "accumulat", "proliferat"]]]],
      ["Define Tumor Suppressor Genes, stating their normal role in the cell cycle and naming two key examples.", "Growth-inhibiting brakes (Rb, p53) pausing division or inducing apoptosis.", [["Inhibiting brakes", ["inhibit", "brake", "stop", "slow"]], ["Rb / p53", ["rb", "p53", "apoptosis", "gatekeeper"]]]],
      ["Define Contact Inhibition, explaining how normal cells behave when crowded and how it changes in cancer.", "Crowded normal cells halting division upon touching neighbors via gap junctions.", [["Stops when crowded", ["stop", "crowd", "neighbor", "touch", "divid"]], ["Lost in cancer", ["gap junction", "cue", "normal", "cancer"]]]],
      ["Define Germline Mutation vs. Somatic Mutation, contrasting where each occurs and whether it is heritable.", "Germline (gametes, heritable, all offspring cells); Somatic (body tissues, non-heritable).", [["Germline", ["germline", "egg", "sperm", "heritable"]], ["Somatic", ["somatic", "non-heritable", "nonheritable", "sporadic"]]]]
    ]);
    addDefQuestions(QUESTIONS, 7, "L7", [
      ["Define Resting Membrane Potential, stating its value in nerves and the percentage split of passive vs. active forces.", "-70 mV nerve resting polarity (93% passive K+/anions; 7% active Na+/K+ pump).", [["-70 mV", ["-70", "negative", "rest"]], ["93% / 7% split", ["93", "7", "pump", "potassium", "k+"]]]],
      ["Define the All-or-None Law, contrasting subthreshold, threshold, and suprathreshold stimuli.", "Subthreshold = no action potential; threshold/suprathreshold = identical full action potential.", [["Threshold rule", ["subthreshold", "threshold", "suprathreshold", "full"]], ["Identical size/duration", ["same", "identical", "amplitude", "duration"]]]],
      ["Define Saltatory Conduction, stating where impulses jump and its two main advantages.", "Jumping action potential across Nodes of Ranvier in myelinated axons (~50× faster, saves ATP).", [["Nodes of Ranvier", ["jump", "node", "ranvier", "myelin"]], ["50× faster / ATP", ["50", "faster", "economic", "atp", "energy"]]]],
      ["Define Absolute Refractory Period vs. Relative Refractory Period by contrasting the neuron's response to a second stimulus.", "Absolute = completely resistant; Relative = needs stronger-than-normal stimulus.", [["Absolute", ["absolute", "completely", "resistant", "no"]], ["Relative", ["relative", "stronger"]]]]
    ]);
    addDefQuestions(QUESTIONS, 8, "L8", [
      ["Define Neuromuscular Junction, stating the two cells that meet and the neurotransmitter/receptor involved.", "Synapse where motor axon terminals meet skeletal muscle via acetylcholine.", [["Motor axon → muscle", ["motor", "axon", "muscle", "membrane"]], ["Acetylcholine / nicotinic", ["acetylcholine", "ach", "nicotinic"]]]],
      ["Define Sarcomere, stating its boundaries and the two filament types it contains.", "Smallest functional contractile unit between two Z lines containing thick & thin filaments.", [["Between two Z lines", ["smallest", "contractile", "z line"]], ["Myosin & actin", ["myosin", "actin", "filament"]]]],
      ["Define a Triad in skeletal muscle, naming the exact tubular and reticular components.", "One T tubule flanked on both sides by two sarcoplasmic reticulum terminal cisternae.", [["One T tubule", ["t tubule", "t-tubule", "transverse tubule"]], ["Two sarcoplasmic reticulum terminal cisternae", ["sarcoplasmic", "sr", "cisternae", "two", "either side"]]]],
      ["Define Myasthenia Gravis, stating its autoimmune mechanism at the neuromuscular junction and its hallmark clinical symptom.", "Autoimmune antibody loss of neuromuscular junction acetylcholine receptors causing progressive weakness.", [["Autoimmune receptor loss", ["autoimmune", "antibody", "ach", "acetylcholine", "receptor"]], ["Weakness", ["weakness", "droop", "nmj"]]]]
    ]);
    addDefQuestions(QUESTIONS, 9, "L9", [
      ["Define Blood-Brain Barrier, stating its main function and naming its key structural/cellular components.", "Selective barrier (tight junctions, pericytes, astrocytes) controlling brain entry.", [["3 structural parts", ["endothelial", "tight junction", "pericyte", "astrocyte"]], ["Selective entry", ["selective", "protect", "brain", "drug"]]]],
      ["Define Reflex (three key characteristics) and list the five components of a Reflex Arc in order.", "Rapid, involuntary, predictable response via receptor → afferent → center → efferent → effector.", [["3 features", ["rapid", "involuntary", "predictable"]], ["5 parts", ["receptor", "afferent", "integration", "efferent", "effector"]]]],
      ["Define excitatory postsynaptic potential vs. Inhibitory postsynaptic potential by contrasting the direction of membrane polarity change and the ions involved.", "Excitatory postsynaptic potential = local depol (Na+); Inhibitory postsynaptic potential = local hyperpol (Cl-/K+).", [["Excitatory postsynaptic potential", ["epsp", "depolariz", "na+", "threshold"]], ["Inhibitory postsynaptic potential", ["ipsp", "hyperpolariz", "cl-", "k+"]]]],
      ["Define Nociceptors, stating what they detect and naming at least two body sites where they are absent.", "Pain free nerve endings (absent in brain, bone, liver parenchyma, alveoli).", [["Pain endings", ["pain", "free nerve", "mechano", "chemo", "thermo", "45"]], ["Absent sites", ["absent", "brain", "bone", "liver", "alveoli"]]]]
    ]);
    addDefQuestions(QUESTIONS, 10, "L10", [
      ["Define Autonomic Nervous System, naming the effector organs it controls and how many efferent neurons it uses.", "Involuntary 2-neuron efferent pathway (LHCs + ganglia) to cardiac/smooth muscle & glands.", [["Involuntary effectors", ["involuntary", "cardiac", "smooth", "gland"]], ["2 neurons / ganglia", ["2", "two", "ganglia", "lateral horn"]]]],
      ["Define Tonic Activity in the autonomic nervous system and give one sympathetic or parasympathetic example.", "Continuous mild baseline autonomic activity (arteriolar blood pressure tone; vagal sinoatrial node tone).", [["Continuous mild activity", ["continuous", "mild", "baseline", "all the time"]], ["Example", ["arteriole", "blood pressure", "vagal", "70", "90", "san"]]]],
      ["Define Mydriasis vs. Miosis, stating which autonomic division produces each effect on the pupil.", "Mydriasis = sympathetic pupil dilation; Miosis = parasympathetic constriction.", [["Mydriasis", ["mydriasis", "dilat", "sympathetic"]], ["Miosis", ["miosis", "constrict", "parasympathetic"]]]],
      ["Define Autonomic Ganglion, stating its location relative to the central nervous system and its three main functions.", "Peripheral neuron cell-body cluster acting as relay, distributing & drug-action site.", [["Outside central nervous system", ["outside", "cns", "cell bodies"]], ["3 functions", ["relay", "distribut", "drug"]]]]
    ]);
    addDefQuestions(QUESTIONS, 11, "L11", [
      ["Define Standard Anatomical Position, describing posture, face, feet, palms, and thumbs.", "Erect, face/feet/palms forward, thumbs pointing away from body.", [["Erect / forward", ["erect", "forward", "palm"]], ["Thumbs away", ["thumb", "away"]]]],
      ["Define Mediastinum, stating where it is located and which major thoracic organs it excludes.", "Central thoracic compartment housing all thoracic structures EXCEPT the lungs.", [["Central thorax", ["central", "thoracic"]], ["Excludes lungs", ["except", "lung", "heart", "trachea", "esophagus"]]]],
      ["Define Serous Membrane, naming its two layers, the fluid between them, and its three major body examples.", "Double-layered membrane (outer parietal wall, inner visceral organ) separated by serous fluid.", [["Parietal & visceral", ["parietal", "visceral", "wall", "organ"]], ["Fluid / examples", ["fluid", "pericardium", "pleura", "peritoneum"]]]],
      ["Define Origin vs. Insertion of a skeletal muscle by contrasting their relative mobility.", "Origin = most fixed muscle attachment; Insertion = most mobile.", [["Origin fixed", ["origin", "fixed"]], ["Insertion mobile", ["insertion", "mobile", "mov"]]]]
    ]);
    addDefQuestions(QUESTIONS, 12, "L12", [
      ["Define Sign vs. Symptom, contrasting objective vs. subjective findings with one example of each.", "Sign = objective external finding (rash, heart rate); Symptom = subjective internal feeling (pain, fatigue).", [["Sign", ["sign", "objective", "external", "rash", "thermometer"]], ["Symptom", ["symptom", "subjective", "internal", "pain", "fatigue", "nausea"]]]],
      ["Define Diagnosis vs. Prognosis in clinical practice.", "Diagnosis = disease identification; Prognosis = predicted course & outcome.", [["Diagnosis", ["diagnosis", "identif"]], ["Prognosis", ["prognosis", "predict", "outcome", "course"]]]],
      ["Define Acute vs. Chronic by contrasting onset and duration.", "Acute = sudden/severe/short; Chronic = long-lasting or recurring.", [["Acute", ["acute", "sudden", "severe", "short"]], ["Chronic", ["chronic", "long", "recurr"]]]],
      ["Define Synergistic Drugs vs. Antagonistic Drugs by contrasting how they interact.", "Synergistic = increased combined effect; Antagonistic = opposing actions.", [["Synergistic", ["synergistic", "together", "increased"]], ["Antagonistic", ["antagonistic", "oppos"]]]]
    ]);


    // =========================================================================
    // 3F. FINAL REVISION 7–12 COMPLETION PACK (ZERO OVERLAP ACROSS MOCKS 1–6)
    // =========================================================================
    addRevisionBatch("rev-7", [
      ["Which term defines the time required by a rheobase (threshold) current to excite a nerve?", ["Utilization time", "Chronaxie period", "Absolute refractory", "Latent conduction"], 0, "Final Rev Slide 7: Utilization time uses 1× rheobase; Chronaxie uses 2× rheobase."],
      ["Unlike an action potential, a graded (local) potential is characterized by:", ["Decremental amplitude fading with distance", "Constant amplitude maintained along axons", "Exclusive initiation at the axon hillock", "Saltatory jumping across Ranvier nodes"], 0, "Final Rev Slide 21: Graded potentials are short-distance, stimulus-dependent, and decremental."]
    ], [
      ["Stimuli & Rheobase", true, "Final Rev • Nerve"]
    ], [], []);

    addRevisionBatch("rev-8", [
      ["Which statement accurately describes a physiological property of neuromuscular transmission?", ["Passes strictly in one direction only", "Conducts equally in both directions", "Resists fatigue under repeated firing", "Occurs instantaneously without delay"], 0, "Final Rev Slide 26: Neuromuscular junction passes nerve → muscle only, is delayed, fatigues, and is drug-sensitive."],
      ["Which summary correctly pairs Cardiac Muscle with its defining histological and functional traits?", ["Heart walls, striated, involuntary pumping", "Hollow viscera, non-striated, tonic waves", "Bone attachments, striated, voluntary lift", "Blood vessels, striated, voluntary control"], 0, "Final Rev Slide 27: Cardiac muscle is striated and involuntary; smooth muscle is non-striated."],
      ["During the cross-bridge cycle, what directly repositions the myosin head back into its high-energy state?", ["Hydrolysis of ATP into ADP and Pi", "Release of acetylcholine into the synaptic cleft", "Binding of troponin to thick myosin", "Active pumping of Na+ out of T-tubules"], 0, "Final Rev Slide 32: ATP hydrolysis re-cocks the myosin head; new ATP binding causes detachment."],
      ["During skeletal muscle relaxation, how do thin filaments return to resting length after Ca2+ reuptake?", ["They slide back passively once actin sites are re-covered", "They are pushed outward actively by ATP-driven myosin", "They detach permanently from Z-lines until the next action potential", "They are broken down enzymatically by cholinesterase"], 0, "Final Rev Slide 35: Ca2+ reuptake into sarcoplasmic reticulum is active (ATP); thin filament return is passive."]
    ], [
      ["E-C Coupling & dihydropyridine/ryanodine receptor", true, "Final Rev • Muscle"]
    ], [], []);

    addQuickQuestions(REVISION_QUESTIONS, "rev-8", "rev-8", [
      ["Enzyme that rapidly destroys acetylcholine at the motor end plate to stop re-excitation (1–2 words).", "Acetylcholinesterase", ["acetylcholinesterase", "ache", "acetylcholine esterase"], "Final Rev Slide 25: Rapid acetylcholine destruction prevents prolonged muscle firing."]
    ]);

    addRevisionBatch("rev-10", [
      ["Which metabolic and distribution pairing contrasts Sympathetic vs. Parasympathetic divisions?", ["Catabolic & generalized vs. Anabolic & localized", "Anabolic & generalized vs. Catabolic & localized", "Catabolic & localized vs. Anabolic & generalized", "Anabolic & localized vs. Catabolic & generalized"], 0, "Final Rev Slide 69: Sympathetic is catabolic/generalized; Parasympathetic is anabolic/localized."],
      ["Which adrenergic receptor mediates excitatory effects on the heart and is blocked by propranolol?", ["Beta-1 (β1) adrenergic receptor", "Beta-2 (β2) adrenergic receptor", "Alpha-1 (α1) adrenergic receptor", "Alpha-2 (α2) adrenergic receptor"], 0, "Final Rev Slide 79: β1 excites the heart (blocked by propranolol); β2 inhibits bronchi/vessels."]
    ], [], [], []);

    addRevisionBatch("rev-11", [
      ["Which bone type consists of small nodules embedded inside tendons to diminish friction, such as the patella?", ["Sesamoid bones", "Pneumatic bones", "Irregular bones", "Compact flat bones"], 0, "Final Rev Slide 97: Sesamoid bones (e.g., patella) reduce friction between tendons and bone."],
      ["Which comparison matches Fibrous, Cartilaginous, and Synovial joints with their mobility and examples?", ["Fixed (skull); partly movable (spine); wide motion (knee)", "Partly movable (skull); fixed (knee); wide motion (spine)", "Wide motion (skull); fixed (spine); partly movable (knee)", "Fixed (knee); wide motion (ribcage); partly movable (skull)"], 0, "Final Rev Slide 104: Synovial joints are the most common and allow the widest range of motion."]
    ], [
      ["Skeleton & Skull Landmarks", true, "Final Rev • Anatomy"]
    ], [], []);

    addRevisionBatch("rev-12", [
      ["Which surgical meanings correctly match the medical suffixes '-ectomy' and '-plasty'?", ["Surgical removal vs. Surgical repair", "Surgical repair vs. Surgical incision", "Surgical imaging vs. Surgical removal", "Surgical incision vs. Surgical suturing"], 0, "Final Rev Slide 107: -ectomy = surgical removal (cholecystectomy); -plasty = surgical repair."],
      ["Which digestive combining-form pair correctly represents the liver and the intestine?", ["hepat/o and enter/o", "gastr/o and col/o", "pulmon/o and bronch/o", "chondr/o and arthr/o"], 0, "Final Rev Slide 108: hepat/o = liver, enter/o = intestine, gastr/o = stomach, col/o = colon."],
      ["Which pair of diagnostic recordings measures electrical activity of the heart vs. the brain?", ["ECG (electrocardiogram) vs. EEG (electroencephalogram)", "EEG (electroencephalogram) vs. ECG (electrocardiogram)", "Bronchoscope (airway scope) vs. Colonoscopy (colon exam)", "Angioplasty (vessel repair) vs. Arthroplasty (joint repair)"], 0, "Final Rev Slide 108: ECG records cardiac electrical activity; EEG records brain electrical activity."],
      ["Which distinction correctly contrasts Diagnosis from Prognosis in clinical practice?", ["Identifying a condition via testing vs. Predicting its course & outcome", "Predicting clinical course & outcome vs. Writing a medication order", "Subjective pain felt by the patient vs. Objective rash seen on exam", "Sudden severe onset of an illness vs. Long-lasting recurring disease"], 0, "Final Rev Slide 109: Diagnosis identifies the condition; Prognosis predicts its course and outcome."]
    ], [
      ["System Roots & Terms", true, "Final Rev • MedTerm"]
    ], [], [
      ["Explain the four structural levels of the body and define six clinical/course terms (Synergistic, Antagonistic, Acute, Chronic, Diagnosis, Prognosis).", "Levels: Cell (basic unit) → Tissue (similar specialized cells) → Organ (special functions, e.g., heart/liver) → System (organs working together). Terms: Synergistic (act together for increased effect), Antagonistic (opposing actions), Acute (sudden/severe onset), Chronic (long-lasting/recurring), Diagnosis (identifying condition via exam/testing), Prognosis (predicted course and outcome).", [["4 structural levels", ["cell", "tissue", "organ", "system"]], ["Interaction & course terms", ["synergistic", "antagonistic", "acute", "chronic"]], ["Diagnosis & Prognosis", ["diagnosis", "identif", "prognosis", "predict", "outcome"]]]]
    ]);

    addQuickQuestions(REVISION_QUESTIONS, "rev-12", "rev-12", [
      ["Medical term meaning an enlarged heart (1 word).", "Cardiomegaly", ["cardiomegaly"], "Final Rev Slide 108: cardi/o (heart) + -megaly (enlargement)."]
    ]);

    // =========================================================================
    // 3G. PERMANENT ANTI-SPOILER MCQ BALANCING (ALL 117 FLAGGED MCQS FIXED)
    // =========================================================================
    const PERMANENT_MCQ_FIXES = {
  "L1-Q1": [
    [
      "The smallest specialized tissue in an organ",
      "The basic structural and functional unit of life",
      "A coordinated group of organs sharing one role",
      "A complex macromolecule inside body fluids"
    ],
    1
  ],
  "L1-Q3": [
    [
      "A single layer of identical cells with no matrix",
      "Two or more tissues performing a common function",
      "Two or more organ systems regulating homeostasis",
      "Macromolecules arranged within a cell organelle"
    ],
    1
  ],
  "L1-Q5": [
    [
      "DNA strands, RNA transcripts, and core proteins",
      "Phospholipids, cholesterol, proteins, and carbs",
      "Glycogen granules, fibrous proteins, and DNA",
      "Nucleic acids, steroid hormones, and enzymes"
    ],
    1
  ],
  "L2-Q1": [
    [
      "Keeping intracellular conditions fixed with zero variation",
      "Maintaining the intracellular environment within narrow limits",
      "Eliminating every external physiological stress on tissues",
      "Progressing rapidly toward irreversible structural cell injury"
    ],
    1
  ],
  "L2-Q11": [
    [
      "They cannot adapt by increasing cell numbers via mitosis",
      "They routinely adapt by switching into epithelial tissue",
      "They lack mitochondria needed for aerobic ATP production",
      "They cannot alter contractile protein levels under load"
    ],
    0
  ],
  "L3-Q7": [
    [
      "Contain completely different pentose sugars",
      "Run in opposite 5' to 3' strand directions",
      "Pair identical purine bases across strands",
      "Possess unequal nucleotide chain lengths"
    ],
    1
  ],
  "L3-Q11": [
    [
      "Helicase unwinding, priming, and DNA synthesis",
      "5' capping, 3' poly-A tailing, and intron splicing",
      "Chromosome condensation, alignment, and division",
      "Aminoacyl charging, elongation, and peptide folding"
    ],
    1
  ],
  "L3-Q12": [
    [
      "Removed during nuclear RNA splicing",
      "Translated directly into amino acids",
      "Retained intact within mature mRNA",
      "Recognized as DNA promoter regions"
    ],
    0
  ],
  "L4-Q2": [
    [
      "To compact nuclear DNA into an organized structure",
      "To translate mature mRNA strands into polypeptides",
      "To assemble the outer phospholipid plasma membrane",
      "To strip methyl groups from active gene promoters"
    ],
    0
  ],
  "L4-Q3": [
    [
      "Both molecules carry matching positive charges",
      "Positive histones bind negative DNA phosphates",
      "DNA backbones are rich in basic lysine chains",
      "Histones are built from complementary bases"
    ],
    1
  ],
  "L4-Q5": [
    [
      "Altered gene expression without changing DNA sequence",
      "A permanent point mutation in the coding DNA sequence",
      "An inherited deletion restricted to mitochondrial DNA",
      "A misfolded polypeptide caused by a ribosomal error"
    ],
    0
  ],
  "L4-Q16": [
    [
      "Crossing over and independent assortment",
      "Nuclear transcription and mRNA translation",
      "Excision DNA repair and programmed apoptosis",
      "Somatic mitosis and cytoplasmic cytokinesis"
    ],
    0
  ],
  "L5-Q1": [
    [
      "A strictly contagious infectious condition",
      "A genetic disease at the somatic-cell level",
      "A disorder caused solely by germline genes",
      "A predictable normal consequence of aging"
    ],
    1
  ],
  "L5-Q2": [
    [
      "Arises strictly within a localized solid tumor",
      "Is present in gametes and passed to offspring",
      "Spreads locally to neighboring somatic tissues",
      "Develops exclusively after exposure to toxins"
    ],
    1
  ],
  "L5-Q4": [
    [
      "Arise from one ancestral mutated cell",
      "Remain restricted to a single lone cell",
      "Develop without any genomic mutations",
      "Consist purely of infiltrating leukocytes"
    ],
    0
  ],
  "L5-Q9": [
    [
      "Breast carcinoma; ~5% of tumors",
      "Bladder cancer; ~25% of tumors",
      "Osteosarcoma; ~70% of tumors",
      "Colorectal cancer; ~75% of tumors"
    ],
    1
  ],
  "L5-Q10": [
    [
      "Master brake of the cell cycle",
      "Secreted mitogenic growth factor",
      "Telomere-extending DNA enzyme",
      "Plasma membrane Ras receptor"
    ],
    0
  ],
  "L5-Q11": [
    [
      "Bypass checkpoints and replicate DNA",
      "Pause the cycle or trigger apoptosis",
      "Upregulate telomerase at chromosome tips",
      "Accelerate entry into mitotic division"
    ],
    1
  ],
  "L5-Q16": [
    [
      "Stopping division when crowded by neighbors",
      "Dividing more rapidly when tightly crowded",
      "Detaching readily from surrounding tissues",
      "Activating telomerase to extend chromosomes"
    ],
    0
  ],
  "L5-Q17": [
    [
      "Are independent of normal growth controls",
      "Halt proliferation upon neighboring contact",
      "Depend strictly on intact gap-junction cues",
      "Cannot synthesize autocrine growth factors"
    ],
    0
  ],
  "L5-Q18": [
    [
      "Loss of differentiation and original function",
      "Normal progression to specialized cell fate",
      "Gradual shortening of chromosomal telomeres",
      "Enzymatic repair of damaged nucleotide bases"
    ],
    0
  ],
  "L5-Q19": [
    [
      "Replacing shortened telomere ends",
      "Blocking somatic DNA replication",
      "Excising activated cellular oncogenes",
      "Synthesizing cell adhesion molecules"
    ],
    0
  ],
  "L7-Q2": [
    [
      "Nucleus, rough endoplasmic reticulum, Golgi body, and lysosome",
      "Cell body, axon hillock, axon, and axon terminal",
      "Myelin sheath, sarcolemma, triad, and sarcomere",
      "Dura mater, arachnoid layer, pia mater, and cerebrospinal fluid"
    ],
    1
  ],
  "L7-Q4": [
    [
      "No action potential is triggered at all",
      "A taller action potential is generated",
      "An identical full action potential occurs",
      "The nerve fiber immediately fatigues"
    ],
    2
  ],
  "L7-Q10": [
    [
      "Opening of voltage-gated Na+ channels",
      "Rapid efflux through leak K+ channels",
      "Sudden influx through Cl- ion channels",
      "Activation of ATP-driven Ca2+ pumps"
    ],
    0
  ],
  "L7-Q12": [
    [
      "Voltage-gated Na+ channels remain open",
      "Voltage-gated K+ channels close slowly",
      "The active Na+/K+ pump reverses direction",
      "Intracellular Cl- rapidly exits the axon"
    ],
    1
  ],
  "L7-Q15": [
    [
      "Warming, thick myelin, large diameter, and saltation",
      "Cooling, pressure, hypoxia, and local anesthetics",
      "Thick myelination, warming, ATP, and wide axons",
      "High temperature, wide caliber, myelin, and Na+ influx"
    ],
    1
  ],
  "L7-Q16": [
    [
      "Keeping voltage-gated K+ channels open",
      "Blocking voltage-gated Na+ channels (Nav)",
      "Degrading the insulating myelin sheath",
      "Inhibiting synaptic acetylcholinesterase"
    ],
    1
  ],
  "L7-Q17": [
    [
      "Axon hillock, initial segment, and axon shaft",
      "Sensory receptors, synapses, and the neuromuscular junction",
      "Nodes of Ranvier, myelin sheaths, and tracts",
      "Dorsal roots, white columns, and motor axons"
    ],
    1
  ],
  "L8-Q1": [
    [
      "Synapse between two peripheral sensory neurons in a ganglion",
      "Junction between motor neuron axon terminal and muscle membrane",
      "Specialized gap junction uniting adjacent smooth muscle cells",
      "Central contractile region located between two sarcomere Z lines"
    ],
    1
  ],
  "L8-Q11": [
    [
      "Three energized thick myosin heads",
      "One T tubule + two sarcoplasmic reticulum terminal cisternae",
      "Three consecutive sarcomere Z lines",
      "Actin, troponin, and tropomyosin units"
    ],
    1
  ],
  "L8-Q16": [
    [
      "Ca2+ is actively pumped back into sarcoplasmic reticulum using ATP",
      "Myosin heads actively push thin filaments back",
      "It fires a second repolarizing action potential",
      "Water enters the sarcoplasm via active osmosis"
    ],
    0
  ],
  "L8-Q17": [
    [
      "Excessive presynaptic acetylcholine vesicle release",
      "Antibody loss of postsynaptic acetylcholine receptors",
      "Autoimmune destruction of thick myosin heads",
      "Abnormal calcium overload inside sarcoplasmic reticulum cisternae"
    ],
    1
  ],
  "L10-Q1": [
    [
      "Voluntary skeletal muscles, tendons, and joints",
      "Cardiac muscle, smooth muscle, and exocrine glands",
      "Cutaneous receptors, bone marrow, and cartilage",
      "Somatic motor end plates, ligaments, and fascia"
    ],
    1
  ],
  "L10-Q3": [
    [
      "Cervical, thoracic, lumbar, and sacral roots",
      "Lateral, Collateral, Terminal & Adrenal gland",
      "Dura mater, arachnoid, pia mater & cerebrospinal fluid space",
      "Nicotinic, muscarinic, alpha & beta receptors"
    ],
    1
  ],
  "L10-Q4": [
    [
      "Stomach, Salivary glands, Spleen, Skin, and Spinal cord",
      "Skin, Sweat glands, Spleen, Skeletal vessels, Supra-renal",
      "Heart, Lungs, Liver, Kidneys, and Urinary bladder",
      "Eyes, Salivary glands, Heart, Intestines, and Bladder"
    ],
    1
  ],
  "L10-Q5": [
    [
      "Heart muscle and bronchial tree",
      "Salivary glands and genital organs",
      "Stomach wall and urinary bladder",
      "Iris pupil and coronary vessels"
    ],
    1
  ],
  "L11-Q10": [
    [
      "Peritoneum; bilateral pleural lung cavity",
      "Diaphragm; central thorax excluding lungs",
      "Sternum; inferior abdominopelvic cavity",
      "Pleura; superior retroperitoneal cavity"
    ],
    1
  ],
  "L12-Q16": [
    [
      "Sign = subjective/internal; Symptom = objective/external",
      "Sign = objective/external; Symptom = subjective/internal",
      "Sign = patient complaint; Symptom = physical exam finding",
      "Sign = laboratory prognosis; Symptom = written drug order"
    ],
    1
  ],
  "L1-Q35": [
    [
      "Forming the hydrophobic lipid bilayer",
      "Anchoring cytoskeleton & cell signaling",
      "Storing intracellular glycogen granules",
      "Synthesizing ribosomal rRNA subunits"
    ],
    1
  ],
  "L1-Q39": [
    [
      "Freshly budded primary lysosomes",
      "Remnants of digested materials",
      "Incoming secretory Golgi vesicles",
      "Stored cytosolic glycogen granules"
    ],
    1
  ],
  "L1-Q41": [
    [
      "Nuclear envelope & Golgi membrane",
      "Plasma membrane & blood vessel wall",
      "Mitochondrial cristae & smooth endoplasmic reticulum",
      "Cell glycocalyx & basement lamina"
    ],
    1
  ],
  "L2-Q30": [
    [
      "Microscopic morphology changes before function is lost",
      "Function is lost before biochemical/morphological changes",
      "Biochemical changes occur only after tissue necrosis",
      "All body cell types tolerate severe ischemia equally"
    ],
    1
  ],
  "L2-Q31": [
    [
      "Ruptures lipid membranes, lysing cells directly",
      "Blocks ATP synthesis, halting Na+/K+-ATPase",
      "Mutates nuclear p53, triggering rapid mitosis",
      "Activates telomerase, immortalizing injured cells"
    ],
    1
  ],
  "L2-Q34": [
    [
      "Increased mitochondrial density & mass",
      "Fewer organelles & contractile proteins",
      "Ruptured lysosomes & nuclear lysis",
      "Expanded rough endoplasmic reticulum & chromatin loss"
    ],
    1
  ],
  "L3-Q30": [
    [
      "Nucleoside includes a phosphate group",
      "Nucleotide adds a phosphate group",
      "Nucleoside occurs exclusively in RNA",
      "Both contain identical chemical parts"
    ],
    1
  ],
  "L3-Q34": [
    [
      "Polysaccharide – glycosidic bond",
      "Polypeptide chain – peptide bond",
      "Nucleic acid backbone – hydrogen",
      "Membrane phospholipid – ester bond"
    ],
    2
  ],
  "L5-Q37": [
    [
      "Excising the activated nuclear DNA",
      "Feedback proteins modulate each step",
      "Degrading the outer plasma membrane",
      "Silencing all transcription permanently"
    ],
    1
  ],
  "L5-Q38": [
    [
      "Permanent random blending of cell types",
      "Like cells clustering via adhesion cues",
      "Immediate necrotic lysis upon contact",
      "Spontaneous fusion into giant syncytia"
    ],
    1
  ],
  "L5-Q39": [
    [
      "Differentiates into a mature neuron",
      "Self-destructs from chromosome breakage",
      "Regrows lost telomeres automatically",
      "Pauses safely in quiescent G0 phase"
    ],
    1
  ],
  "L5-Q41": [
    [
      "Divide much slower than mature cells",
      "Poorly recognized by immune system",
      "Undergo rapid spontaneous apoptosis",
      "Secrete excessive active p53 protein"
    ],
    1
  ],
  "L5-Q44": [
    [
      "Degrades all membrane tyrosine receptors",
      "Signals continuously without growth factors",
      "Inhibits downstream cytoplasmic kinases",
      "Phosphorylates and activates nuclear p53"
    ],
    1
  ],
  "L7-Q30": [
    [
      "High K+ and anions outside; High Na+ and Cl- inside",
      "High Na+ outside; High K+ and negative organic anions inside",
      "High Cl- and Ca2+ inside; High organic anions outside",
      "High Ca2+ and Na+ inside; High K+ and phosphates outside"
    ],
    1
  ],
  "L8-Q29": [
    [
      "Voltage-gated K+ channels open first",
      "Ca2+ channels open → acetylcholine release",
      "Axonal myelin sheath thickens rapidly",
      "Postsynaptic acetylcholinesterase is inactivated"
    ],
    1
  ],
  "L8-Q32": [
    [
      "Increases while length stays fixed",
      "Remains constant while length changes",
      "Drops abruptly to zero at peak load",
      "Develops strictly during rigor mortis"
    ],
    1
  ],
  "L9-Q32": [
    [
      "Hypotension, rapid deep breathing, and euphoria",
      "Headache, confusion, shallow breathing, ↑blood pressure, nausea",
      "Progressive skeletal muscle hypertrophy and tremor",
      "Isolated pupil constriction with normal alertness"
    ],
    1
  ],
  "L10-Q29": [
    [
      "ATP synthesis, cell mitosis, and water osmosis",
      "Relay, distributing center, and drug action site",
      "Plasma filtration, hormone storage, and digestion",
      "Pain reception, bone remodeling, and cerebrospinal fluid secretion"
    ],
    1
  ],
  "L10-Q32": [
    [
      "Sympathetic contracts wall/relaxes sphincters; Parasympathetic opposite",
      "Sympathetic relaxes wall/contracts sphincters; Parasympathetic opposite",
      "Both divisions increase peristalsis and bile flow",
      "Both divisions inhibit motility and relax sphincters"
    ],
    1
  ],
  "L12-Q32": [
    [
      "Bone fracture vs. joint dislocation",
      "Muscle disease vs. muscle inflammation",
      "Surgical repair vs. surgical removal",
      "Heart enlargement vs. vessel narrowing"
    ],
    1
  ],
  "rev-1-Q12": [
    [
      "Macrophage engulfing pneumococci, debris & bacteria",
      "Pancreatic enzymes, insulin & dopamine release",
      "Passive water, oxygen & CO2 membrane diffusion",
      "Coated-pit uptake of LDL, iron & peptide hormones"
    ],
    1
  ],
  "rev-2-Q5": [
    [
      "Na+/Ca2+ efflux; K+ influx & shrinkage",
      "Na+/Ca2+/H2O influx; K+ efflux & swelling",
      "Elevated rough endoplasmic reticulum protein synthesis rate",
      "Reduced glycolysis and lower lactic acid"
    ],
    1
  ],
  "rev-2-Q8": [
    [
      "Elevated oxidative ATP synthesis",
      "Cytochrome c release → apoptosis",
      "Rapid physiological hyperplasia",
      "Tighter ribosome endoplasmic reticulum attachment"
    ],
    1
  ],
  "rev-2-Q17": [
    [
      "Muscle denervation & chronic starvation",
      "Wound healing & vessel proliferation",
      "Controlled physiological cell apoptosis",
      "Post-mitotic adult neuron replication"
    ],
    1
  ],
  "rev-3-Q3": [
    [
      "Cytoplasmic ribosomes vs. Nuclear lumen",
      "Nucleus vs. Cytoplasmic ribosomes",
      "Both occur inside the dense nucleolus",
      "Both occur inside acidic lysosomes"
    ],
    1
  ],
  "rev-3-Q16": [
    [
      "Rapidly degrades nascent pre-mRNA",
      "One gene codes for multiple proteins",
      "Duplicates genomic DNA twice per cycle",
      "Prevents ribosomal subunit assembly"
    ],
    1
  ],
  "rev-4-Q2": [
    [
      "Histones are rich in negative phosphates",
      "Positive lysine/arginine bind negative DNA",
      "DNA backbones carry basic lysine chains",
      "Histones are hydrophobic membrane lipids"
    ],
    1
  ],
  "rev-4-Q3": [
    [
      "Permanent point mutations in the coding DNA base sequence",
      "Gene expression changes independent of DNA base sequence",
      "Complete loss of homologous chromosomes during meiosis",
      "Translational decoding errors on cytoplasmic ribosomes"
    ],
    1
  ],
  "rev-4-Q5": [
    [
      "ON (activated) vs. OFF (silenced)",
      "OFF (silenced) vs. ON (activated)",
      "Both permanently delete the gene",
      "Neither alters promoter activity"
    ],
    1
  ],
  "rev-4-Q7": [
    [
      "Directly mutate coding DNA base pairs",
      "Tag complementary mRNA for degradation",
      "Halt mitotic spindle fiber formation",
      "Hyper-methylate core histone proteins"
    ],
    1
  ],
  "rev-4-Q17": [
    [
      "Somatic mitosis & cytoplasmic division",
      "Crossing over & Independent assortment",
      "Promoter methylation & RNA splicing",
      "Nuclear transcription & translation"
    ],
    1
  ],
  "rev-5-Q3": [
    [
      "Single-gene germline mutations exclusively",
      "Genes or shared environment/diet/lifestyle",
      "Contagious oncogenic viral transmission",
      "Inherited somatic telomerase deficiency"
    ],
    1
  ],
  "rev-5-Q6": [
    [
      "Mutating nuclear p53 checkpoints",
      "Local chemicals & Gap Junctions",
      "Secreting active telomerase enzyme",
      "Degrading surface growth receptors"
    ],
    1
  ],
  "rev-5-Q7": [
    [
      "Digests worn-out cellular organelles",
      "Relays growth-factor receptor signals",
      "Acts as master brake of the cell cycle",
      "Trims repetitive telomeric DNA ends"
    ],
    1
  ],
  "rev-5-Q8": [
    [
      "Colorectal cancer; ~75% of tumors",
      "Bladder cancer; ~25% of tumors",
      "Osteosarcoma; ~70% of tumors",
      "Lung carcinoma; ~50% of tumors"
    ],
    1
  ],
  "rev-5-Q9": [
    [
      "Synthesize excessive mitotic cyclins",
      "Slow/stop Ras & the signal cascade",
      "Keep nuclear Myc constantly active",
      "Secrete ectopic pituitary antidiuretic hormone hormone"
    ],
    1
  ],
  "rev-5-Q13": [
    [
      "~5; foreign viral genes integrated in DNA",
      "~70; normal genes damaged by carcinogens",
      "~500; inherited genes active in gametes",
      "~10; mutated genes restricted to neurons"
    ],
    1
  ],
  "rev-5-Q17": [
    [
      "Prevents distant tumor metastasis",
      "Vital when selecting drug treatment",
      "Restores lost cellular gap junctions",
      "Inhibits nuclear telomerase enzyme"
    ],
    1
  ],
  "rev-1-Q37": [
    [
      "Suspended freely in cytosol",
      "Within both phospholipid leaflets",
      "Attached on outer glycocalyx",
      "Packed inside nuclear chromatin"
    ],
    1
  ],
  "rev-1-Q45": [
    [
      "↑Gluconeogenesis & glycogenolysis",
      "↑Glycogen synthesis & ↓gluconeogenesis",
      "↑Adipose lipolysis & free fatty acids",
      "↑Hepatic glucose output & blood sugar"
    ],
    1
  ],
  "rev-4-Q37": [
    [
      "Quiescence, Gap 1, Synthesis, Gap 2",
      "Prophase, Metaphase, Anaphase, Telophase",
      "Initiation, Elongation, Release, Splicing",
      "Replication, Transcription, Coding, Folding"
    ],
    1
  ],
  "rev-5-Q38": [
    [
      "Acidic cytoplasmic lysosomes",
      "Nuclear transcription proteins",
      "Extracellular fluid matrix",
      "Adjacent cell gap junctions"
    ],
    1
  ],
  "rev-5-Q40": [
    [
      "First oncogene found in bladder",
      "Pauses cell or triggers apoptosis",
      "Mutated in ~5% of human tumors",
      "Rebuilds shortened telomere ends"
    ],
    1
  ],
  "rev-5-Q42": [
    [
      "Secreting nuclear telomerase",
      "Chemical cues & matching receptors",
      "Embryonic anaplastic reversion",
      "Eliminating cellular gap junctions"
    ],
    1
  ],
  "rev-5-Q43": [
    [
      "Depletion of membrane phospholipids",
      "Short telomeres activate Rb & p53",
      "Loss of cytoplasmic ribosomes",
      "Excessive secretion of telomerase"
    ],
    1
  ],
  "rev-5-Q45": [
    [
      "Restores normal contact inhibition",
      "Time to accumulate more mutations",
      "Activates Rb & p53 tumor brakes",
      "Promotes neuronal differentiation"
    ],
    1
  ],
  "rev-7-Q1": [
    [
      "A sensory neuron, its dorsal root, and cutaneous skin receptors",
      "A motor neuron, its branches, and the muscle fibers it supplies",
      "Two spinal interneurons, their synapses, and brainstem nuclei",
      "A skeletal tendon, its collagen bundle, and periosteal bone"
    ],
    1
  ],
  "rev-7-Q4": [
    [
      "Dendrite, myelin sheath, Node of Ranvier, capillary",
      "Cell body, axon hillock, axon, and axon terminal",
      "Soma, sarcomere unit, Z-line boundary, T-tubule",
      "Dura mater, arachnoid web, pia mater, cerebrospinal fluid space"
    ],
    1
  ],
  "rev-7-Q6": [
    [
      "No action potential or local change is generated at the membrane",
      "A taller, longer action potential proportional to strength fires",
      "An action potential with identical amplitude, duration, and form",
      "A decremental local graded potential fading over short distance"
    ],
    2
  ],
  "rev-7-Q9": [
    [
      "93% active Na+/K+ ATPase pump; 7% passive K+ leak diffusion",
      "93% passive selective permeability & anions; 7% active Na+/K+ pump",
      "93% voltage-gated Na+ channels; 7% passive Cl- channel leak",
      "93% intracellular Ca2+ stores; 7% voltage-gated K+ efflux"
    ],
    1
  ],
  "rev-7-Q13": [
    [
      "When the voltage activation gate stays closed",
      "When the inactivation gate plugs the channel pore",
      "When the outer phospholipid bilayer stiffens",
      "When extracellular K+ rushes into the axon"
    ],
    1
  ],
  "rev-7-Q15": [
    [
      "Warming, thick myelination, wide axon, and saltation",
      "Cooling, pressure, hypoxia, and local anesthetics",
      "Increased fiber diameter, warming, ATP, and myelin",
      "Myelination, saltatory jumping, heat, and large caliber"
    ],
    1
  ],
  "rev-8-Q1": [
    [
      "Thick myosin filaments and sarcomere Z-lines",
      "Acetylcholine receptors and acetylcholinesterase",
      "Transverse T-tubules and voltage dihydropyridine receptors",
      "Sarcoplasmic reticulum ryanodine receptors and abundant mitochondria"
    ],
    1
  ],
  "rev-8-Q2": [
    [
      "K+ efflux via voltage-gated channels",
      "Ca2+ influx via voltage-gated channels",
      "Cl- influx via ligand-gated channels",
      "Na+ efflux via active ATPase pumps"
    ],
    1
  ],
  "rev-8-Q4": [
    [
      "To increase sarcoplasmic calcium storage",
      "To prevent re-excitation of the muscle fiber",
      "To detach myosin cross-bridges from actin",
      "To synthesize additional tropomyosin strands"
    ],
    1
  ],
  "rev-8-Q5": [
    [
      "Degeneration of axonal myelin",
      "Exhaustion of neurotransmitters",
      "Disruption of sarcomere Z lines",
      "Closure of transverse T-tubules"
    ],
    1
  ],
  "rev-8-Q13": [
    [
      "Rapid outpouring of sarcoplasmic reticulum calcium ions",
      "Attachment of a new ATP molecule to myosin",
      "Enzymatic hydrolysis of bound ADP",
      "Proteolytic breakdown of tropomyosin"
    ],
    1
  ],
  "rev-9-Q6": [
    [
      "Above dura mater; blood draw measures fasting glucose",
      "Between pia & arachnoid; lumbar puncture detects meningitis",
      "Inside cerebral white matter; biopsy detects ischemic stroke",
      "Inside cranial skull bone; X-ray detects linear fractures"
    ],
    1
  ],
  "rev-9-Q8": [
    [
      "Hypotension, rapid deep breathing, and euphoria",
      "Shallow breathing, confusion, and increased blood pressure",
      "Sharpened vision, high alertness, and low pulse",
      "Skeletal hypertrophy, tremor, and low glucose"
    ],
    1
  ],
  "rev-9-Q10": [
    [
      "Myosin filament, actin, troponin, and collagen fiber",
      "Endothelial cell, tight junction, pericyte, astrocyte",
      "Pia mater, dura mater, cerebrospinal fluid cushion, and motor soma",
      "Myelinated axon, dendrite, Ranvier node, Schwann cell"
    ],
    1
  ],
  "rev-9-Q15": [
    [
      "Optic, auditory, and olfactory sensory receptors",
      "Mechanosensitive, chemosensitive, thermosensitive",
      "Alpha, beta, and gamma efferent motor fibers",
      "Motor, sensory, and associative cortical areas"
    ],
    1
  ],
  "rev-9-Q16": [
    [
      "Skin, systemic arteries, periosteum, joint surfaces, and skeletal muscles",
      "Brain, bone, liver parenchyma, lung alveoli, visceral serous membranes",
      "Cutaneous dermis, skeletal tendons, coronary arteries, and hollow viscera",
      "Parietal pleura, joint capsules, skeletal fascia, arteries, and dermis"
    ],
    1
  ],
  "rev-9-Q18": [
    [
      "Increased bone mineral density, rapid healing, and hyper-reflexia",
      "Ulcers, burning pain, numbness, trouble sleeping & increased falls",
      "Sustained pupil dilation, tachycardia, and severe hypertension",
      "Progressive skeletal hypertrophy, muscle spasms, and euphoria"
    ],
    1
  ],
  "rev-9-Q20": [
    [
      "Primary motor cerebral cortex & subcortical centers",
      "Anterior horn cells & cranial nerve motor nuclei",
      "Peripheral dorsal root ganglia & sensory nerve endings",
      "Spinal lateral horn cells (LHCs) & autonomic ganglia"
    ],
    1
  ],
  "rev-10-Q3": [
    [
      "ATP energy synthesis, cell mitosis, and renal excretion",
      "Site of relay, distributing center, site of action of drugs",
      "Nociceptive pain reception, reflex center, and cerebrospinal fluid flow",
      "Skeletal muscle contraction, bone growth, hormone storage"
    ],
    1
  ],
  "rev-10-Q4": [
    [
      "Stomach, Salivary glands, Spinal cord, Paranasal sinus, Nasal septum",
      "Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal",
      "Heart, Lungs, Liver parenchyma, Urinary bladder, Iris pupil sphincter",
      "Salivary glands, Genital organs, Heart, Gastrointestinal tract, Lungs"
    ],
    1
  ],
  "rev-10-Q5": [
    [
      "Iris pupil and cardiac pacemaker",
      "Salivary glands and genital organs",
      "Bronchial smooth muscle and bladder",
      "Gastric wall and intestinal tract"
    ],
    1
  ],
  "rev-10-Q6": [
    [
      "Cranio-sacral (cranial nerve III, VII, IX, X & S2–S4) vs. Thoraco-lumbar (T1–L2)",
      "Thoraco-lumbar (T1–L2) vs. Cranio-sacral (cranial nerve III, VII, IX, X & S2–S4)",
      "Cervico-thoracic (C1–T6) vs. Lumbo-sacral (L1–S5 & cranial nerve V)",
      "Thoraco-sacral (T1–T12 & S1–S5) vs. Cervico-lumbar (C1–C8 & L1–L5)"
    ],
    1
  ],
  "rev-10-Q11": [
    [
      "5 nicotinic (N1–N5); 2 muscarinic (Mn, Mm)",
      "2 nicotinic (Nn, Nm); 5 muscarinic (M1–M5)",
      "4 nicotinic (N1–N4); 4 muscarinic (M1–M4)",
      "1 nicotinic (Nm); 2 muscarinic (M1, M2)"
    ],
    1
  ],
  "rev-10-Q13": [
    [
      "Bronchial asthma dilation and systemic hypertension control",
      "Fundus examination (mydriasis) and anti-spasmodic colic relief",
      "Cardiac ventricular arrhythmia and skeletal muscle relaxation",
      "Insulin release stimulation and peripheral neuropathy relief"
    ],
    1
  ],
  "rev-11-Q2": [
    [
      "Supine, face up, knees straight, palms downward",
      "Erect, face forward, feet together, palms forward",
      "Seated, back straight, knees bent, palms on thighs",
      "Prone, face downward, head turned, arms flexed"
    ],
    1
  ],
  "rev-11-Q10": [
    [
      "Lungs/thorax; heart; abdominopelvic cavity",
      "Heart; lungs/thorax; abdominopelvic cavity",
      "Brain/meninges; lungs/thorax; heart cavity",
      "Thoracic wall; abdominal wall; heart muscle"
    ],
    1
  ],
  "rev-11-Q11": [
    [
      "Clavicle, scapula, humerus, radius, and femur",
      "Skull, hyoid bone, vertebral column, thoracic cage",
      "Pelvic girdle, coxal bone, femur, tibia, and fibula",
      "Carpals, metacarpals, tarsals, and phalanges"
    ],
    1
  ],
  "rev-11-Q12": [
    [
      "Protects the central spinal cord",
      "Responsible for increase in bone length",
      "Stores yellow fat inside periosteum",
      "Diminishes friction on muscle tendons"
    ],
    1
  ],
  "rev-11-Q13": [
    [
      "Sesamoid; diminish friction across moving tendons",
      "Pneumatic; decrease skull weight & aid voice resonance",
      "Short; provide compact support in wrist and ankle",
      "Flat; shield soft organs & attach broad muscles"
    ],
    1
  ],
  "rev-11-Q15": [
    [
      "5C, 12T, 7L, 1 Sacral, 1 Coccygeal",
      "7C, 12T, 5L, 1 Sacral, 1 Coccygeal",
      "12C, 7T, 5L, 2 Sacral, 1 Coccygeal",
      "7C, 10T, 5L, 5 Sacral, 2 Coccygeal"
    ],
    1
  ],
  "rev-12-Q13": [
    [
      "Opposing each other to reduce effect",
      "Acting together for an increased effect",
      "Sudden and severe onset of symptoms",
      "Long-lasting or recurring over time"
    ],
    1
  ],
  "rev-12-Q14": [
    [
      "Symptom = objective finding (rash); Sign = subjective feeling (pain)",
      "Symptom = subjective felt by patient; Sign = objective/physical finding",
      "Symptom = written medication order; Sign = predicted clinical outcome",
      "Symptom = lab disease identification; Sign = medical curative care"
    ],
    1
  ]
};
    [QUESTIONS, REVISION_QUESTIONS].forEach(bank => {
      bank.forEach(q => {
        const fix = PERMANENT_MCQ_FIXES[q.id];
        if (fix && q.type === "mcq") {
          q.options = fix[0].slice();
          q.answer = fix[1];
        }
      });
    });

    // =========================================================================
    // 4. GENUINE TERM ↔ DEFINITION MATCHING BANKS
    // =========================================================================
    const MATCH_BANKS = {
      1: [
        ["Glycocalyx", "Outer sugar coat on plasma membrane for cell recognition & protection"],
        ["Phospholipid bilayer", "Polar hydrophilic heads facing water and hydrophobic tails facing inward"],
        ["Simple diffusion", "Passive movement of small uncharged molecules (O2, CO2, steroids) down gradient"],
        ["Osmosis", "Passive diffusion of water from low solute to high solute concentration"],
        ["Facilitated diffusion", "Passive transport of polar/charged solutes via channel or carrier proteins"],
        ["Na+/K+ ATPase pump", "Active transport pumping 3 Na+ out and 2 K+ in using ATP"],
        ["Phagocytosis", "Cell eating of solid particles (e.g., bacteria by macrophages) into a phagosome"],
        ["Pinocytosis", "Cell drinking of extracellular fluid occurring in all cell types"],
        ["Receptor-mediated endocytosis", "Selective uptake of hormones using coated pits and coated vesicles"],
        ["Exocytosis", "Vesicle fusion releasing insulin, pancreatic enzymes, or dopamine"],
        ["Mitochondria", "Powerhouse of the cell generating ATP; abundant in hepatocytes"],
        ["Rough endoplasmic reticulum (rough endoplasmic reticulum)", "Covered with polyribosomes for secretory protein synthesis & glycosylation"],
        ["Smooth endoplasmic reticulum (smooth endoplasmic reticulum)", "Lipid/steroid synthesis, drug detoxification, Ca2+ storage & HCl formation"],
        ["Golgi complex", "Post office of the cell modifying, sorting & packaging macromolecules (cis/trans)"],
        ["Lysosomes", "Single-membrane vesicles with hydrolytic enzymes (auto-/heterophagosomes)"],
        ["Microtubules", "25 nm hollow tubulin tubes maintaining shape and transporting vesicles"],
        ["Keratins & Desmin", "Intermediate filaments protecting epithelium and maintaining muscle architecture"],
        ["Negative feedback", "Homeostatic response that opposes the initial change (e.g., insulin/glucagon)"],
        ["Positive feedback", "Response that strengthens the original stimulus (e.g., oxytocin in childbirth)"],
        ["Feed-forward control", "Anticipates a change before it happens (e.g., salivation at smell of food)"],
        ["Intracellular Fluid", "55% of total body water; most abundant cation is K+ and anions are proteins/phosphates"],
        ["Extracellular Fluid", "45% of total body water (~80% interstitial, ~20% plasma); rich in Na+ and Cl-"]
      ],
      2: [
        ["Hypoxia vs. Ischemia", "Oxygen deficiency vs. blood flow deficiency"],
        ["ATP depletion (Na+ pump failure)", "Causes Na+/Ca2+/H2O influx, K+ efflux, cell swelling, blebs & loss of microvilli"],
        ["Anaerobic glycolysis in injury", "Depletes glycogen, builds lactic acid, lowers pH & clumps nuclear chromatin"],
        ["Mitochondrial Permeability Transition", "Reduces ATP and releases cytochrome c to trigger apoptosis"],
        ["Ca2+-activated Phospholipase", "Degrades membrane phospholipids during loss of Ca2+ homeostasis"],
        ["Ca2+-activated Protease", "Disrupts membrane and cytoskeletal proteins"],
        ["Ca2+-activated Endonuclease", "Causes nuclear chromatin and DNA damage"],
        ["Reactive Oxygen Species", "Superoxide anion, hydroxyl radicals, and hydrogen peroxide damaging cells"],
        ["Free radical neutralizers", "Superoxide dismutase, Glutathione, Catalase, and Vitamins E, A, C & β-carotene"],
        ["Atrophy", "Decrease in cell size & function (disuse, denervation, menopause, starvation)"],
        ["Hypertrophy", "Increase in cell size due to workload (exercise, single kidney, left ventricular in hypertension)"],
        ["Hyperplasia", "Increase in cell number via mitosis in dividing cells (liver, wound healing, benign prostatic hyperplasia)"],
        ["Physiologic metaplasia", "Normal transient cell-type switch (monocytes becoming macrophages)"],
        ["Pathologic metaplasia", "Ciliated columnar airway cells replaced by stratified squamous cells"],
        ["Dysplasia", "Abnormal cell size/shape/appearance from chronic irritation (airway, HPV cervix)"],
        ["Necrosis", "Always pathological cell death with swelling, organelle rupture & inflammation"],
        ["Apoptosis", "Active programmed cell death with shrinkage, engulfment & NO inflammation"],
        ["Pyknosis", "Nuclear shrinkage into a dense basophilic mass"],
        ["Karyorrhexis", "Nuclear fragmentation into scattered genetic pieces"],
        ["Karyolysis", "Nuclear fading/dissolution by lysosomal DNAases and RNAases"]
      ],
      3: [
        ["Replication", "DNA → DNA duplication preserving genetic info across generations"],
        ["Transcription", "DNA → RNA synthesis in the nucleus (sometimes reversible)"],
        ["Translation", "RNA → Protein synthesis on cytoplasmic ribosomes (irreversible)"],
        ["2-Deoxyribose (DNA)", "5-carbon pentose sugar lacking the 2' hydroxyl (-OH) group"],
        ["Purines", "Double-ring nitrogenous bases: Adenine (A) and Guanine (G)"],
        ["Phosphodiester bond", "Covalent DNA backbone bond linking 3'-C of one sugar to 5'-C of the next"],
        ["Hydrogen bonds in DNA", "2 H-bonds between A–T and 3 H-bonds between G–C"],
        ["Nucleoside vs. Nucleotide", "Sugar + base vs. sugar + base + phosphate group (e.g., dAMP)"],
        ["Transcription bubble", "Locally unwound DNA region where RNA polymerase synthesizes RNA"],
        ["Promoter", "DNA recognition region where RNA polymerase binds to start transcription"],
        ["Template vs. Coding strand", "Strand copied complementarily vs. non-template strand matching RNA (U for T)"],
        ["5' untranslated region", "Untranslated mRNA region recognized by ribosome to initiate translation"],
        ["3' untranslated region", "Untranslated mRNA region critical for translation termination"],
        ["Alternative splicing", "Regulated exon joining allowing one gene to code for multiple proteins"],
        ["AUG (Start codon)", "Initiates translation and encodes Methionine (N-terminus)"],
        ["UAA, UAG, UGA", "Three STOP codons marking the end of polypeptide synthesis"],
        ["mRNA", "Carries the genetic code from DNA to the ribosome"],
        ["rRNA", "Made in the nucleolus; assembles amino acids at the ribosome"],
        ["tRNA", "Transports specific amino acids to the ribosome (A, P, E sites)"],
        ["siRNA & miRNA", "Small regulatory RNAs controlling which genes get expressed"]
      ],
      4: [
        ["Chromatin", "DNA + protein complex packaging ~2 meters of DNA into a ~6 µm nucleus"],
        ["Histones (H2A, H2B, H3, H4)", "Positively charged lysine/arginine proteins forming the octameric nucleosome core"],
        ["Nucleosome core particle", "146 bp of DNA wrapped around a histone octamer (~200 bp with linker DNA)"],
        ["DNA methylation", "Adding -CH3 to cytosine in CpG promoters to silence (turn OFF) transcription"],
        ["Histone modifications", "Acetylation, Methylation, Ubiquitination, Sumoylation & Phosphorylation of tails"],
        ["RNA interference (RNAi)", "21–25 nt fragments binding complementary mRNA and tagging it for degradation"],
        ["Human Genome Project", "1990–2003 international project mapping ~3 billion bp and 20,000–25,000 genes"],
        ["SNPs", "Single-base differences every ~1,000 bp causing ~85% of human DNA variation"],
        ["p arm & q arm", "Short arm and long arm of a chromosome separated by the centromere"],
        ["Diploid (2n) vs. Haploid (n)", "46 chromosomes (2 homologous sets in somatic cells) vs. 23 (1 set in gametes)"],
        ["Genotype vs. Phenotype", "Genetic info written in DNA vs. observable outlook of an organism"],
        ["S phase of Interphase", "Cell-cycle stage where DNA replication takes place"],
        ["G0 phase", "Resting stage where non-dividing cells may remain indefinitely"],
        ["Meiosis", "1 DNA replication + 2 divisions producing 4 haploid (23) gametes"],
        ["Crossing over & Independent assortment", "Two meiotic events generating genetic diversity in gametes"],
        ["Silent mutation", "Base substitution encoding the same amino acid due to genetic code degeneracy"],
        ["Missense mutation", "Base substitution changing one amino acid to another (e.g., Trp → Cys)"],
        ["Nonsense mutation", "Base substitution introducing a premature STOP codon (non-functional protein)"]
      ],
      5: [
        ["Germline mutation", "Heritable mutation in egg/sperm affecting all offspring cells (5–10% hereditary)"],
        ["Somatic mutation", "Non-heritable mutation in body tissues causing 70–85% sporadic cancers"],
        ["Familial cancer (10–20%)", "Family clustering from genes or shared environment, diet & lifestyle"],
        ["Clonal expansion", "Tumor growth arising from one common ancestral mutated cell"],
        ["Gatekeepers", "Tumor suppressor genes acting like a traffic cop to stop damaged division"],
        ["Caretakers", "DNA repair genes acting like mechanics to prevent secondary mutations"],
        ["Ras protein", "Cytoplasmic 2nd messenger; first human oncogene (bladder; ~1/4 of all tumors)"],
        ["Myc genes", "Proto-oncogene transcription factors constantly turned on in many cancers"],
        ["Rb gene", "Master brake of the cell cycle; mutated in retinoblastoma & 70% of osteosarcomas"],
        ["p53 gene", "Causes damaged cells to pause or undergo apoptosis; mutated in 50% of all tumors"],
        ["Cell Adhesion Molecules", "Surface proteins anchoring like cells; detachment triggers apoptosis normally"],
        ["Contact inhibition", "Crowded normal cells halting further replication via neighbor signals"],
        ["Telomeres", "Chromosome end caps that shorten each division (the Cell Clock)"],
        ["Telomerase", "Enzyme secreted by cancer cells to rebuild telomeres for immortality"],
        ["Autonomy", "Uncontrolled cancer proliferation independent of normal growth signals (S & M stages)"],
        ["Anaplasia", "Loss of differentiation; may cause ectopic antidiuretic hormone or parathyroid hormone secretion in lung cancer"],
        ["Multistep carcinogenesis", "Normal → Hyperplasia → CIS → Invasive cancer → Metastasis"],
        ["Gap junctions", "Intercellular channels passing ions/small molecules for crowding cues"]
      ],
      7: [
        ["Excitable tissues", "Nerve and Muscle tissues able to change membrane electrical properties"],
        ["Excitability", "Ability of a nerve to respond to an adequate stimulus"],
        ["Infatiguability", "Property of nerve fibers not to fatigue readily upon repeated stimulation"],
        ["All-or-None Law", "Threshold or suprathreshold stimuli produce an identical full action potential"],
        ["Rheobase current", "Minimal threshold stimulus strength needed to excite a nerve"],
        ["Utilization time", "Time required by the rheobase current to excite a nerve"],
        ["Chronaxie", "Time needed by a stimulus of DOUBLE rheobase strength to excite a nerve"],
        ["Resting Membrane Potential", "-70 mV in nerves (93% passive K+ permeability/anions; 7% active Na+/K+ pump)"],
        ["Depolarization phase", "Opening of voltage-gated Na+ channels causing Na+ influx up to +30 mV"],
        ["Repolarization phase", "Na+ channels close and K+ channels open (300× permeability) causing K+ efflux"],
        ["After-hyperpolarization", "Prolonged K+ exit due to slow closure of voltage-gated K+ channels"],
        ["Absolute refractory period", "Neuron is completely resistant to any stimulus regardless of strength"],
        ["Relative refractory period", "Neuron requires a stronger-than-normal stimulus to fire a new action potential"],
        ["Saltatory conduction", "Jumping action potential at Nodes of Ranvier: 50× faster and conserves Na+/K+ pump ATP"],
        ["Local anesthetics (Lidocaine)", "Reversibly bind and block voltage-gated Na+ channels (Nav) to stop pain"],
        ["Graded (local) potential", "Short-distance, stimulus-dependent signal via non-voltage-gated channels"]
      ],
      8: [
        ["Neuromuscular junction", "Motor end plate where motor neuron axon terminals meet a muscle fiber"],
        ["End Plate Potential (end-plate potential)", "Local depolarization caused by acetylcholine binding nicotinic receptors (Na+/K+ influx)"],
        ["Acetylcholinesterase", "Enzyme at post-junctional membrane that rapidly destroys acetylcholine"],
        ["Skeletal muscle", "Striated, voluntary, multinucleated fibers incapable of mitosis"],
        ["Cardiac muscle", "Striated, involuntary muscle in heart walls producing pumping action"],
        ["Smooth muscle", "Non-striated, involuntary visceral/vascular muscle producing peristalsis"],
        ["Sarcomere", "Smallest functional contractile unit between two Z lines"],
        ["Thin filaments", "Composed of Actin, Tropomyosin, and Troponin"],
        ["Thick filaments", "Composed of the protein Myosin"],
        ["T tubules", "Sarcolemma invaginations carrying action potentials deep into the fiber"],
        ["Triad", "One T tubule flanked on both sides by sarcoplasmic reticulum terminal cisternae"],
        ["Dihydropyridine receptors", "Voltage-gated Ca2+ channels in T tubules acting as voltage sensors"],
        ["Ryanodine receptors", "Ca2+ release channels in sarcoplasmic reticulum wall (only Ca2+ source in skeletal muscle)"],
        ["Power stroke", "Myosin heads spring forward pulling actin inward, releasing ADP & Pi"],
        ["New ATP binding to myosin", "Essential to detach the myosin cross-bridge from actin"],
        ["Active muscle relaxation", "Ca2+ actively pumped back into sarcoplasmic reticulum so tropomyosin re-covers actin sites"],
        ["Myasthenia gravis", "Autoimmune antibody-mediated loss of neuromuscular junction acetylcholine receptors (3× more in women)"],
        ["Botulinum toxin (Botox)", "Prevents acetylcholine release at neuromuscular junction causing flaccid paralysis (Clostridium botulinum)"]
      ],
      9: [
        ["Central nervous system vs. Peripheral nervous system", "Brain & spinal cord (skull/spine) vs. 12 cranial & 31 spinal nerve pairs"],
        ["Cerebral cortex", "Thin 2–4 mm outer grey matter layer containing neuron cell bodies"],
        ["Corpus callosum", "Massive nerve fiber bundle connecting right and left cerebral hemispheres"],
        ["Meninges (outer to inner)", "Dura mater ('hard mother'), Arachnoid (spider web), Pia mater ('tender mother')"],
        ["Cerebrospinal Fluid", "150 ml fluid in subarachnoid space acting as a protective water cushion"],
        ["Lumbar puncture", "Spinal needle inserted between L3 and L4 to diagnose central nervous system infections (meningitis)"],
        ["Blood-Brain Barrier", "Selective barrier of endothelial tight junctions, pericytes & astrocytes"],
        ["Afferent vs. Efferent", "Carries sensory info TO central nervous system vs. carries motor orders FROM central nervous system to effectors"],
        ["Excitatory postsynaptic potential", "Local depolarization via Na+ influx (norepinephrine, epinephrine, acetylcholine)"],
        ["Inhibitory postsynaptic potential", "Local hyperpolarization via Cl- or K+ channels (GABA, glycine, serotonin, endorphins)"],
        ["Brainstem", "Contains cranial nerve III–XII nuclei and controls respiration, circulation & digestion"],
        ["Nociceptors", "Pain-sensitive free nerve endings (mechano-, chemo-, thermo- >45°C); absent in brain/bone"],
        ["Extra- vs. Intra-cranial headache", "90–95% (tension, sinusitis, spasm) vs. 5–10% (tumor, migraine, meningeal)"],
        ["Peripheral neuropathy", "Disease of peripheral nerves (e.g., diabetes) causing numbness, pain & ulcers"],
        ["Reflex arc", "5 parts: Receptor → Afferent neuron → Integration center → Efferent → Effector"],
        ["Upper motor neuron vs. Lower motor neuron lesion", "Cortex/brainstem vs. Anterior horn cells/cranial motor nuclei; lesion in either causes paralysis"]
      ],
      10: [
        ["Somatic vs. Autonomic", "1 efferent neuron (anterior horn cells, skeletal muscle) vs. 2 neurons (LHCs, smooth/cardiac/glands)"],
        ["Autonomic ganglia", "Nerve cell collections outside central nervous system (Lateral, Collateral, Terminal, Adrenal)"],
        ["5S (Sympathetic-only organs)", "Skin, Sweat glands, Spleen, Skeletal muscle blood vessels, Supra-renal gland"],
        ["Sympathetic origin & fibers", "Thoraco-lumbar (T1–L2), catabolic, short preganglionic & long postganglionic"],
        ["Parasympathetic origin & fibers", "Cranio-sacral (cranial nerve III, VII, IX, X & S2–S4), anabolic, long pre & short post"],
        ["Vagal tone on heart", "Lowers intrinsic sinoatrial node rate from 120 down to 70–90 bpm during rest"],
        ["Mydriasis vs. Miosis", "Sympathetic pupil dilation (radial) vs. Parasympathetic constriction (circular)"],
        ["Cholinergic preganglionic", "ALL sympathetic and parasympathetic preganglionic fibers release acetylcholine"],
        ["Nicotinic receptors (Nn, Nm)", "Excitatory receptors at autonomic ganglia & neuromuscular junction; Neuromuscular junction blocked by Curare"],
        ["Muscarinic receptors (M1–M5)", "At parasympathetic effectors & sweat glands; blocked by Atropine"],
        ["Atropine clinical uses", "Fundus examination (mydriasis) and anti-spasmodic relief of colic"],
        ["Adrenal medulla", "Modified sympathetic ganglion (chromaffin cells); ONLY source of epinephrine"],
        ["α1 adrenergic receptors", "Excitatory on blood vessels, sphincters & dilator pupillae (blocked by Phentolamine)"],
        ["α2 adrenergic receptors", "Inhibitory autoreceptors on preganglionic neurons controlling neurotransmitter release"],
        ["β1 adrenergic receptors", "Excitatory in heart; blocked by Propranolol for hypertension & arrhythmia"],
        ["β2 adrenergic receptors", "Inhibitory in bronchi/viscera; β2 agonists relieve bronchial asthma"]
      ],
      11: [
        ["Supine vs. Prone", "Lying face upward vs. lying face downward"],
        ["Proximal vs. Distal", "Closest to vs. farthest from the point of limb attachment"],
        ["Abduction vs. Adduction", "Moving a limb away from vs. toward the midline"],
        ["Pronation vs. Supination", "Forearm rotation turning palm posteriorly vs. anteriorly"],
        ["Inversion vs. Eversion", "Directing the sole of the foot inwards vs. outwards"],
        ["Opposition", "Movement where the thumb comes into contact with the other 4 fingers"],
        ["Frontal (Coronal) plane", "Divides the body into anterior and posterior sections"],
        ["Transverse (Horizontal) plane", "Divides the body into superior and inferior sections"],
        ["Diaphragm & Mediastinum", "Divides thoracic/abdominopelvic cavities; central thoracic area excluding lungs"],
        ["Pericardium, Pleura, Peritoneum", "Serous membranes of the heart, lungs/thorax, and abdominopelvic cavity"],
        ["Axial vs. Appendicular skeleton", "Skull/hyoid/spine/ribcage vs. shoulder & pelvic girdles and limbs"],
        ["Epiphysis & Epiphyseal plate", "Articulating ends of a long bone & cartilage plate responsible for length growth"],
        ["Pneumatic bones", "Air-filled skull bones (paranasal sinuses) decreasing weight & aiding voice resonance"],
        ["Sesamoid bone (Patella)", "Small bone nodule embedded in a tendon to diminish friction"],
        ["Vertebral column regions", "7 Cervical, 12 Thoracic, 5 Lumbar, 1 Sacrum (5 fused), 1 Coccyx (4 fused)"],
        ["Origin vs. Insertion", "Most fixed skeletal muscle attachment vs. most mobile attachment"],
        ["Fibrous, Cartilaginous, Synovial", "Fixed (skull), partly movable (vertebrae/ribs), and freely movable joints"]
      ],
      12: [
        ["Brady- / Tachy-", "Prefixes meaning Slow (bradycardia) / Fast (tachypnea)"],
        ["Hyper- / Hypo- / Dys-", "Prefixes meaning Over/excessive, Under/below, and Abnormal/difficult"],
        ["Epi- / Inter-", "Prefixes meaning On/over (epicardium) and Between (interatrial)"],
        ["Cardi/o & Angi/o", "Combining forms for Heart (cardiomegaly) and Vessel (angioplasty)"],
        ["Ren/o or Nephr/o", "Combining forms for Kidney (renal, nephrology)"],
        ["Hem/o or Hemat/o", "Combining forms for Blood (hemoglobin, hematology)"],
        ["Cephal/o & Thorac/o", "Combining forms for Head (cephalalgia) and Chest (thoracotomy)"],
        ["Chondr/o & Oste/o", "Combining forms for Cartilage (chondromalacia) and Bone (osteogenesis)"],
        ["Gastr/o, Hepat/o, Enter/o", "Combining forms for Stomach, Liver, and Intestine"],
        ["-ectomy & -plasty", "Suffixes meaning Surgical removal (cholecystectomy) and Surgical repair (arthroplasty)"],
        ["-rrhaphy, -rrhexis, -dynia", "Suffixes meaning Suture (cardiorrhaphy), Rupture (cardiorrhexis), and Pain"],
        ["-necrosis (Osteonecrosis)", "Suffix meaning death of tissue (e.g., avascular death of bone tissue)"],
        ["-pnea & -scope", "Suffixes meaning Breathing (dyspnea) and Viewing instrument (bronchoscope)"],
        ["Synergistic vs. Antagonistic", "Acting together with increased effect vs. opposing each other"],
        ["Sign vs. Symptom", "Objective external finding (rash, heart rate) vs. subjective internal feeling (pain, fatigue)"],
        ["Diagnosis vs. Prognosis", "Identification of disease via testing vs. predicted course and outcome"],
        ["Acute vs. Chronic", "Sudden/severe short onset vs. long-lasting or recurring condition"],
        ["Prescription vs. Treatment", "Written medication order (dosage/route/freq) vs. care to cure a condition"]
      ]
    };
    MATCH_BANKS["rev-1"] = MATCH_BANKS[1];
    MATCH_BANKS["rev-2"] = MATCH_BANKS[2];
    MATCH_BANKS["rev-3"] = MATCH_BANKS[3];
    MATCH_BANKS["rev-4"] = MATCH_BANKS[4];
    MATCH_BANKS["rev-5"] = MATCH_BANKS[5];
    MATCH_BANKS["rev-7"] = MATCH_BANKS[7];
    MATCH_BANKS["rev-8"] = MATCH_BANKS[8];
    MATCH_BANKS["rev-9"] = MATCH_BANKS[9];
    MATCH_BANKS["rev-10"] = MATCH_BANKS[10];
    MATCH_BANKS["rev-11"] = MATCH_BANKS[11];
    MATCH_BANKS["rev-12"] = MATCH_BANKS[12];

    function convertTFToMatching(pool) {
      const list = pool || [];
      const tfItems = list.filter(q => q.type === "tf");
      if (!tfItems.length) return;

      const byLec = {};
      tfItems.forEach(q => {
        if (!byLec[q.lec]) byLec[q.lec] = [];
        byLec[q.lec].push(q);
      });

      Object.keys(byLec).forEach(lecKey => {
        const group = byLec[lecKey];
        const bank = MATCH_BANKS[lecKey] || MATCH_BANKS[Number(lecKey)] || MATCH_BANKS[1];
        const bankLen = bank.length;

        group.forEach((q, idx) => {
          const pairs = [];
          const usedIdx = new Set();
          for (let step = 0; pairs.length < 3 && step < bankLen; step++) {
            const bIdx = (idx * 3 + step) % bankLen;
            if (!usedIdx.has(bIdx)) {
              usedIdx.add(bIdx);
              pairs.push({ term: bank[bIdx][0], match: bank[bIdx][1] });
            }
          }
          const distractors = [];
          for (let step = 0; distractors.length < 2 && step < bankLen; step++) {
            const bIdx = (idx * 3 + 3 + step) % bankLen;
            if (!usedIdx.has(bIdx)) {
              usedIdx.add(bIdx);
              distractors.push(bank[bIdx][1]);
            }
          }
          q.type = "match";
          q.prompt = "Match each term / concept with its correct definition or mechanism:";
          q.pairs = pairs;
          q.shuffledOptions = shuffle([...pairs.map(p => p.match), ...distractors]);
          q.explanation = pairs.map((p, i) => `${i + 1}. ${p.term}: ${p.match}`).join(" • ");
          delete q.answer;
        });
      });
    }

    // =========================================================================
    // 5. VISUAL-ONLY INLINE SVG DIAGRAMS & SLIDE SOURCE RESOLVER
    // =========================================================================
    // Strictly reserved for questions where reading the diagram doesn't spoil text recall
    const VISUAL_ONLY_IDS = new Set([
      "rev-1-Q4", "rev-1-Q8", "rev-1-Q38",
      "rev-3-Q6",
      "rev-5-Q2", "rev-5-Q3",
      "L1-Q7", "L1-Q11", "L3-Q3", "L5-Q3"
    ]);

    const QUESTION_DIAGRAMS = {
      membrane_glycocalyx: {
        caption: "Slide Diagram — Plasma Membrane & Outer Surface Coat (Rev Slides 3–5)",
        svg: `<svg viewBox="0 0 540 220" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="96" fill="#e0f2fe"/>
          <rect x="0" y="96" width="540" height="62" fill="#fffbeb"/>
          <rect x="0" y="158" width="540" height="62" fill="#fef9c3"/>
          <text x="16" y="22" font-size="11.5" font-weight="800" fill="#0369a1">Extracellular Fluid (Water)</text>
          <text x="16" y="206" font-size="11.5" font-weight="800" fill="#854d0e">Intracellular Cytoplasm (Water)</text>
          <g stroke="#d97706" stroke-width="1.6" fill="none" opacity="0.75">
            <path d="M 38 102 q -3 11 0 22 M 44 102 q 3 11 0 22 M 60 102 q -3 11 0 22 M 66 102 q 3 11 0 22 M 82 102 q -3 11 0 22 M 88 102 q 3 11 0 22 M 104 102 q -3 11 0 22 M 110 102 q 3 11 0 22 M 126 102 q -3 11 0 22 M 132 102 q 3 11 0 22 M 226 102 q -3 11 0 22 M 232 102 q 3 11 0 22 M 248 102 q -3 11 0 22 M 254 102 q 3 11 0 22 M 270 102 q -3 11 0 22 M 276 102 q 3 11 0 22 M 292 102 q -3 11 0 22 M 298 102 q 3 11 0 22 M 384 102 q -3 11 0 22 M 390 102 q 3 11 0 22 M 406 102 q -3 11 0 22 M 412 102 q 3 11 0 22 M 428 102 q -3 11 0 22 M 434 102 q 3 11 0 22 M 450 102 q -3 11 0 22 M 456 102 q 3 11 0 22 M 472 102 q -3 11 0 22 M 478 102 q 3 11 0 22"/>
            <path d="M 38 152 q -3 -11 0 -22 M 44 152 q 3 -11 0 -22 M 60 152 q -3 -11 0 -22 M 66 152 q 3 -11 0 -22 M 82 152 q -3 -11 0 -22 M 88 152 q 3 -11 0 -22 M 104 152 q -3 -11 0 -22 M 110 152 q 3 -11 0 -22 M 126 152 q -3 -11 0 -22 M 132 152 q 3 -11 0 -22 M 226 152 q -3 -11 0 -22 M 232 152 q 3 -11 0 -22 M 248 152 q -3 -11 0 -22 M 254 152 q 3 -11 0 -22 M 270 152 q -3 -11 0 -22 M 276 152 q 3 -11 0 -22 M 292 152 q -3 -11 0 -22 M 298 152 q 3 -11 0 -22 M 384 152 q -3 -11 0 -22 M 390 152 q 3 -11 0 -22 M 406 152 q -3 -11 0 -22 M 412 152 q 3 -11 0 -22 M 428 152 q -3 -11 0 -22 M 434 152 q 3 -11 0 -22 M 450 152 q -3 -11 0 -22 M 456 152 q 3 -11 0 -22 M 472 152 q -3 -11 0 -22 M 478 152 q 3 -11 0 -22"/>
          </g>
          <rect x="260" y="106" width="6" height="22" rx="3" fill="#22c55e" stroke="#15803d"/>
          <rect x="440" y="126" width="6" height="22" rx="3" fill="#22c55e" stroke="#15803d"/>
          <g fill="#f59e0b" stroke="#b45309" stroke-width="1.2">
            <circle cx="41" cy="96" r="8"/><circle cx="63" cy="96" r="8"/><circle cx="85" cy="96" r="8"/><circle cx="107" cy="96" r="8"/><circle cx="129" cy="96" r="8"/>
            <circle cx="229" cy="96" r="8"/><circle cx="251" cy="96" r="8"/><circle cx="273" cy="96" r="8"/><circle cx="295" cy="96" r="8"/>
            <circle cx="387" cy="96" r="8"/><circle cx="409" cy="96" r="8"/><circle cx="431" cy="96" r="8"/><circle cx="453" cy="96" r="8"/><circle cx="475" cy="96" r="8"/>
            <circle cx="41" cy="158" r="8"/><circle cx="63" cy="158" r="8"/><circle cx="85" cy="158" r="8"/><circle cx="107" cy="158" r="8"/><circle cx="129" cy="158" r="8"/>
            <circle cx="229" cy="158" r="8"/><circle cx="251" cy="158" r="8"/><circle cx="273" cy="158" r="8"/><circle cx="295" cy="158" r="8"/>
            <circle cx="387" cy="158" r="8"/><circle cx="409" cy="158" r="8"/><circle cx="431" cy="158" r="8"/><circle cx="453" cy="158" r="8"/><circle cx="475" cy="158" r="8"/>
          </g>
          <rect x="148" y="80" width="62" height="94" rx="16" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/>
          <rect x="172" y="80" width="14" height="94" fill="#dbeafe"/>
          <text x="179" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Channel Protein</text>
          <rect x="314" y="82" width="54" height="90" rx="14" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.5"/>
          <text x="341" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Integral Protein</text>
          <ellipse cx="430" cy="176" rx="22" ry="11" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
          <text x="430" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Peripheral</text>
          <g stroke="#0d9488" stroke-width="2.5" fill="#14b8a6">
            <line x1="107" y1="88" x2="107" y2="48"/><circle cx="107" cy="72" r="5"/><circle cx="107" cy="56" r="5"/><circle cx="120" cy="46" r="5"/>
            <line x1="341" y1="82" x2="341" y2="42"/><circle cx="341" cy="68" r="5"/><circle cx="341" cy="52" r="5"/><circle cx="354" cy="42" r="5"/><circle cx="328" cy="42" r="5"/>
            <line x1="409" y1="88" x2="409" y2="52"/><circle cx="409" cy="72" r="5"/><circle cx="409" cy="56" r="5"/>
          </g>
          <rect x="256" y="10" width="174" height="24" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
          <text x="343" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">Outer Sugar Coat (?)</text>
        </svg>`
      },
      transport_hill: {
        caption: "Slide Diagram — Passive vs. Active Transport Concentration Gradient (Rev Slide 6)",
        svg: `<svg viewBox="0 0 540 185" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <defs><marker id="arrDark2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
          <rect x="0" y="0" width="540" height="185" rx="12" fill="#f8fafc"/>
          <path d="M 35 144 L 62 44 Q 82 24 126 74 L 210 144 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="138" cy="76" r="15" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
          <line x1="94" y1="34" x2="122" y2="60" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arrDark2)"/>
          <text x="48" y="32" font-size="12" font-weight="800" fill="#0f172a">HIGH</text>
          <text x="195" y="136" font-size="12" font-weight="800" fill="#0f172a">LOW</text>
          <text x="125" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">Process A (?)</text>
          <line x1="270" y1="20" x2="270" y2="168" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4"/>
          <path d="M 305 144 L 332 44 Q 352 24 396 74 L 480 144 Z" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5"/>
          <circle cx="422" cy="98" r="15" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
          <line x1="474" y1="114" x2="444" y2="104" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arrDark2)"/>
          <text x="318" y="32" font-size="12" font-weight="800" fill="#0f172a">HIGH</text>
          <text x="468" y="136" font-size="12" font-weight="800" fill="#0f172a">LOW</text>
          <text x="400" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">Process B (?)</text>
        </svg>`
      },
      na_k_pump: {
        caption: "Slide Diagram — Sodium / Potassium Active Pump (Rev Slide 10)",
        svg: `<svg viewBox="0 0 540 200" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrNavy2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker>
            <marker id="arrGreen2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
          </defs>
          <rect x="0" y="0" width="540" height="74" fill="#e0f2fe"/>
          <rect x="0" y="74" width="540" height="52" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
          <rect x="0" y="126" width="540" height="74" fill="#fefce8"/>
          <text x="20" y="25" font-size="12" font-weight="800" fill="#0369a1">OUTSIDE OF CELL (ECF)</text>
          <text x="20" y="184" font-size="12" font-weight="800" fill="#854d0e">INSIDE OF CELL (ICF)</text>
          <rect x="202" y="52" width="136" height="96" rx="22" fill="#635bff" stroke="#4238c8" stroke-width="2"/>
          <text x="270" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Na⁺ / K⁺ Pump</text>
          <line x1="238" y1="164" x2="238" y2="30" stroke="#0f172a" stroke-width="3" marker-end="url(#arrNavy2)"/>
          <rect x="126" y="150" width="96" height="26" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="174" y="167" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">? Na⁺ OUT</text>
          <line x1="302" y1="30" x2="302" y2="164" stroke="#059669" stroke-width="3" marker-end="url(#arrGreen2)"/>
          <rect x="318" y="20" width="92" height="26" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
          <text x="364" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">? K⁺ IN</text>
          <rect x="358" y="142" width="146" height="28" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="431" y="160" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">ATP Binding Site</text>
        </svg>`
      },
      dna_sugar: {
        caption: "Slide Diagram — Pentose Sugar Ring Comparison (Rev Slide 49)",
        svg: `<svg viewBox="0 0 540 190" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="190" rx="12" fill="#f8fafc"/>
          <polygon points="145,44 198,80 178,132 112,132 92,80" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <circle cx="145" cy="44" r="13" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <text x="145" y="49" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">O</text>
          <text x="210" y="84" font-size="12" font-weight="800" fill="#0f172a">1' (Base)</text>
          <rect x="164" y="138" width="46" height="22" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="187" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">2' (?)</text>
          <text x="84" y="152" font-size="12" font-weight="800" fill="#0f172a">3'-OH</text>
          <text x="72" y="84" font-size="12" font-weight="800" fill="#0f172a">4'</text>
          <text x="58" y="40" font-size="11.5" font-weight="800" fill="#0f172a">5'-CH₂OH</text>
          <line x1="92" y1="80" x2="88" y2="48" stroke="#0f172a" stroke-width="2"/>
          <text x="145" y="179" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">Sugar A (DNA)</text>
          <polygon points="395,44 448,80 428,132 362,132 342,80" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
          <circle cx="395" cy="44" r="13" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
          <text x="395" y="49" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">O</text>
          <text x="460" y="84" font-size="12" font-weight="800" fill="#0f172a">1' (Base)</text>
          <rect x="410" y="138" width="54" height="22" rx="5" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
          <text x="437" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">2'-OH</text>
          <text x="334" y="152" font-size="12" font-weight="800" fill="#0f172a">3'-OH</text>
          <text x="322" y="84" font-size="12" font-weight="800" fill="#0f172a">4'</text>
          <text x="308" y="40" font-size="11.5" font-weight="800" fill="#0f172a">5'-CH₂OH</text>
          <line x1="342" y1="80" x2="338" y2="48" stroke="#0f172a" stroke-width="2"/>
          <text x="395" y="179" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">Sugar B (RNA)</text>
        </svg>`
      },
      cancer_pie: {
        caption: "Slide Diagram — Cancer Distribution by Genetic Factors (Rev Slide 80)",
        svg: `<svg viewBox="0 0 540 185" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="185" rx="12" fill="#f8fafc"/>
          <path d="M 130 92 L 198 92 A 68 68 0 1 1 130 24 Z" fill="#facc15" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M 130 92 L 130 24 A 68 68 0 0 1 170 37 Z" fill="#9d174d" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M 130 92 L 170 37 A 68 68 0 0 1 198 92 Z" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="236" y="22" width="276" height="38" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="250" y="33" width="16" height="16" rx="4" fill="#9d174d"/>
          <text x="276" y="45" font-size="12" font-weight="800" fill="#0f172a">5% – 10%  •  Category A (?)</text>
          <rect x="236" y="73" width="276" height="38" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="250" y="84" width="16" height="16" rx="4" fill="#38bdf8"/>
          <text x="276" y="96" font-size="12" font-weight="800" fill="#0f172a">10% – 20%  •  Category B (?)</text>
          <rect x="236" y="124" width="276" height="38" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="250" y="135" width="16" height="16" rx="4" fill="#facc15"/>
          <text x="276" y="147" font-size="12" font-weight="800" fill="#0f172a">70% – 85%  •  Category C (?)</text>
        </svg>`
      }
    };

    const QUESTION_DIAGRAM_MAP = {
      "rev-1-Q4": "membrane_glycocalyx",
      "rev-1-Q8": "na_k_pump",
      "rev-1-Q38": "transport_hill",
      "rev-3-Q6": "dna_sugar",
      "rev-5-Q2": "cancer_pie",
      "rev-5-Q3": "cancer_pie",
      "L1-Q7": "membrane_glycocalyx",
      "L1-Q11": "na_k_pump",
      "L3-Q3": "dna_sugar",
      "L5-Q3": "cancer_pie"
    };

    function getQuestionDiagram(q) {
      if (!q || !VISUAL_ONLY_IDS.has(q.id)) return null;
      const key = q.diagram || QUESTION_DIAGRAM_MAP[q.id];
      return key ? QUESTION_DIAGRAMS[key] || null : null;
    }

    const REV_SLIDE_RANGES = {
      "rev-1": "Revision IBS-I • Slides 2–31",
      "rev-2": "Revision IBS-I • Slides 32–45",
      "rev-3": "Revision IBS-I • Slides 46–61",
      "rev-4": "Revision IBS-I • Slides 62–77",
      "rev-5": "Revision IBS-I • Slides 78–103",
      "rev-7": "Final Rev 7–12 • Nerve Physiology (Slides 2–22)",
      "rev-8": "Final Rev 7–12 • Muscle Physiology (Slides 23–36)",
      "rev-9": "Final Rev 7–12 • Nervous System (Slides 37–59)",
      "rev-10": "Final Rev 7–12 • Autonomic nervous system (Slides 60–80)",
      "rev-11": "Final Rev 7–12 • Anatomy (Slides 81–105)",
      "rev-12": "Final Rev 7–12 • Medical Terminology (Slides 106–111)",
      1: "Lecture 1 • Cell Biology & Fluids (Rev Slides 2–31)",
      2: "Lecture 2 • Cell Injury & Adaptations (Rev Slides 32–45)",
      3: "Lecture 3 • Central Dogma & RNA (Rev Slides 46–61)",
      4: "Lecture 4 • Epigenetics & Genome (Rev Slides 62–77)",
      5: "Lectures 5 & 6 • Cancer Pathophysiology (Rev Slides 78–103)"
    };

    function getQuestionSlideLabel(q) {
      if (!q) return "";
      const lec = String(q.lec || "");
      if (lec.startsWith("ori-")) return q.slide ? `PCTc101 · ${q.slide}` : "PCTc101 · Pharmacy Orientation";
      if (lec.startsWith("ana-")) return q.slide ? `PMCc101 · ${q.slide}` : "PMCc101 · Analytical Chemistry 1";
      if (lec.startsWith("org-")) return q.slide ? `PMC102 · ${q.slide}` : "PMC102 · Organic Chemistry 1";
      if (q.slide) return /^(Rev|Final|MTH101|Sheet)/i.test(q.slide) ? q.slide : `Revision IBS-I • ${q.slide}`;
      if (REV_SLIDE_RANGES[q.lec]) return REV_SLIDE_RANGES[q.lec];
      const lecObj = LECTURES.find(l => l.id === q.lec);
      return lecObj ? `${lecObj.code} • ${lecObj.title}` : `Lecture ${q.lec}`;
    }

    // =========================================================================
