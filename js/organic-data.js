// =========================================================================
// PHARMADOJO — PHARMACEUTICAL ORGANIC CHEMISTRY 1 (PMC102) BANK
// BUE Faculty of Pharmacy · Year 1 · Prof. Bassem Heshmat Naguib
// 100% Aligned to Active Syllabus (Excludes All Cancelled Pages & Topics)
// Includes Official Formative Assessments 1–3, Training Sheets, Final Revision
// 26-27, Final Oral Training, 6 Guaranteed Written Final Mechanisms, 4 Master
// Cheat Sheets, and 33 Live-Verified YouTube Videos (Organic Chemistry Tutor)
// =========================================================================

const ORGANIC_UNITS = [
  {
    id: "org-1",
    code: "Lecture 1",
    title: "Bonding, Electronegativity & Inductive Effect",
    subtitle: "Pauling EN scale, ionic vs polar/non-polar covalent bonds, −I effect, valences & dash/condensed/line-angle formulas",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "⚛️",
    examTip: "Pages 1–2 (intro & shells) are excluded. Focus on EN difference cutoffs (>1.7 ionic, 0.5–1.7 polar, <0.5 non-polar), −I groups, valences & water solubility."
  },
  {
    id: "org-2",
    code: "Lecture 2",
    title: "Alkanes, IUPAC Naming, σ/π Bonds & Halogenation",
    subtitle: "CnH2n+2, branched & cycloalkane IUPAC rules, 1°/2°/3°/4° carbons, σ vs π bonds & Cl2 vs Br2/UV halogenation",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "⛓️",
    examTip: "Hybridization orbital section is excluded — EXCEPT Sigma (σ) vs Pi (π) bonds, which Prof. Bassem marked VERY IMPORTANT!"
  },
  {
    id: "org-3",
    code: "Lectures 3 & 4",
    title: "Alkenes — Elimination, Addition, NBS & Ozonolysis",
    subtitle: "IUPAC & common names, E2/E1 (Saytzeff), Markovnikov HBr/H2O, Kharasch HBr/H2O2, Br2/CCl4, H2/Ni, NBS, cold KMnO4 & O3/Zn",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "⚗️",
    examTip: "Hot acidic KMnO4 (p.12), bromine water halohydrin (p.8–9) & NBS structure are excluded. Alcohol dehydration (E1) & HBr addition are GUARANTEED Written Final mechanisms!"
  },
  {
    id: "org-4",
    code: "Lectures 5 & 6",
    title: "Alkynes & Haloalkanes (SN1 vs SN2)",
    subtitle: "Terminal alkyne acidity & elongation, alkene→alkyne, 2 mol HX/Br2, Lindlar (cis) vs Na/NH3 (trans), haloalkane prep & SN1/SN2",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "🔬",
    examTip: "Naturally occurring alkynes (p.1) & allyl halide (p.9) are excluded. Know 1° > 2° > 3° for SN2, 3° > 2° > 1° for SN1, and why terminal alkynes are acidic (Oral favorite!)."
  },
  {
    id: "org-5",
    code: "Lectures 7 & 8",
    title: "Aromaticity, Benzene SE Reactions & Aromatic Naming",
    subtitle: "Kekulé vs resonance, Hückel's rule (4n+2), aromatic/anti-aromatic/non-aromatic, SE table & 4 mechanisms, mono-/disubstituted (o/m/p)",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "⬡",
    examTip: "Annulenes, sulfonation mechanism (reagent & product ARE IN!), FC alkylation limitations (p.10) & polysubstituted benzene (p.13) are excluded. Aromaticity & SE table are GUARANTEED in Written + Oral!"
  },
  {
    id: "org-6",
    code: "Lectures 9–12",
    title: "Directors, SN2Ar, Arenes, Alcohols, Ethers & Phenols",
    subtitle: "Activators/deactivators, SN2Ar, benzylic oxidation, NaBH4/LiAlH4, Grignard, PCC/KMnO4, Williamson, ethers/epoxides & Aspirin (Kolbe)",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "💊",
    examTip: "Benzyne (p.9), p.7, NaBH4/LiAlH4 structures, alcohol→RX mech (p.17–18), ether mechs, vanillin & p.27 anisole alkylation are excluded. Master Directors, Oxidation/Reduction, Grignard, Cresol & Aspirin!"
  },
  {
    id: "org-oral",
    code: "Final & Oral",
    title: "Final Revision 26–27 & Official Oral Training Bank",
    subtitle: "Prof. Bassem's 16 must-know common names, 12 official 1-step conversions, 6 Written Final mechanisms & Oral Training drills",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "🎯",
    examTip: "Straight from Final Revision 26-27, Mechanisms-1, Imp. Reagents & Scientists, and Final Oral Training — includes Prof. Bassem's live recording corrections (3-chloropentan-1-ol & AlCl3)!"
  }
];

const ORGANIC_VIDEOS = [
  {
    unitId: "org-1",
    code: "Lecture 1 Videos",
    title: "Bonding, Electronegativity, Polarity & Inductive Effect",
    videos: [
      { id: "8NQzcpWvq4g", title: "Ionic, Polar Covalent & Nonpolar Covalent Bonds", channel: "The Organic Chemistry Tutor" },
      { id: "ds5HXmBkO0Y", title: "Bond Polarity, Electronegativity & Dipole Moment", channel: "The Organic Chemistry Tutor" },
      { id: "F7mbfPmOugY", title: "Inductive Effect (−I & +I) Explained", channel: "The Organic Chemistry Tutor" },
      { id: "B_ketdzJtY8", title: "Organic Chemistry Basic Intro (Dash, Condensed & Line-Angle)", channel: "The Organic Chemistry Tutor" }
    ]
  },
  {
    unitId: "org-2",
    code: "Lecture 2 Videos",
    title: "Alkanes, IUPAC Naming, Sigma/Pi Bonds & Halogenation",
    videos: [
      { id: "TYU_JluleME", title: "IUPAC Nomenclature of Alkanes", channel: "The Organic Chemistry Tutor" },
      { id: "pT8nrBrTOm4", title: "Sigma (σ) and Pi (π) Bonds Explained (Very Important!)", channel: "The Organic Chemistry Tutor" },
      { id: "w9RAULFkqKQ", title: "Free Radical Halogenation of Alkanes (Cl2 vs Br2/UV)", channel: "The Organic Chemistry Tutor" }
    ]
  },
  {
    unitId: "org-3",
    code: "Lectures 3 & 4 Videos",
    title: "Alkenes — Naming, E1/E2 Saytzeff, Markovnikov & Ozonolysis",
    videos: [
      { id: "RgbQya8HXBM", title: "Naming Alkenes & Cycloalkenes (IUPAC)", channel: "The Organic Chemistry Tutor" },
      { id: "_pp9fxe22yc", title: "E2 Elimination & Zaitsev's (Saytzeff) Rule", channel: "The Organic Chemistry Tutor" },
      { id: "B494VE1IVfo", title: "E1 & E2 Elimination Reactions (Alcohol Dehydration)", channel: "The Organic Chemistry Tutor" },
      { id: "6O-xSRC5Wg8", title: "Markovnikov's Rule & Carbocation Stability", channel: "The Organic Chemistry Tutor" },
      { id: "lKROX1C0JRs", title: "Alkene Reactions (HBr/ROOR, Br2/CCl4, NBS, Cold KMnO4)", channel: "The Organic Chemistry Tutor" },
      { id: "ID79wLZLzbA", title: "Ozonolysis — Oxidative Cleavage of Alkenes", channel: "The Organic Chemistry Tutor" }
    ]
  },
  {
    unitId: "org-4",
    code: "Lectures 5 & 6 Videos",
    title: "Alkynes & Haloalkanes (SN1 vs SN2 + Official Prof. 3D Animations)",
    videos: [
      { id: "ouDS2tZU94g", title: "Naming Alkynes — IUPAC & Common Names", channel: "The Organic Chemistry Tutor" },
      { id: "p6TLF92lyuI", title: "Alkyne Reactions (Acidity, Alkylation, Lindlar vs Na/NH3)", channel: "The Organic Chemistry Tutor" },
      { id: "yrvV85H737o", title: "SN1 and SN2 Nucleophilic Substitution Mechanisms", channel: "The Organic Chemistry Tutor" },
      { id: "hz-fSXifP9w", title: "SN2, SN1, E1 & E2 Mechanisms Made Easy!", channel: "The Organic Chemistry Tutor" },
      { id: "JmcVgE2WKBE", title: "Official Prof. Link: SN1 3D Animation (start at 1:10)", channel: "University of Surrey" },
      { id: "h5xvaP6bIZI", title: "Official Prof. Link: SN2 3D Backside Attack (start at 0:50)", channel: "University of Surrey" }
    ]
  },
  {
    unitId: "org-5",
    code: "Lectures 7 & 8 Videos",
    title: "Aromaticity (Hückel 4n+2), Benzene SE & Aromatic Naming",
    videos: [
      { id: "ab4WFo0Eq-k", title: "Aromatic, Antiaromatic, or Nonaromatic — Hückel's Rule", channel: "The Organic Chemistry Tutor" },
      { id: "ubtvxTvdWjA", title: "Electrophilic Aromatic Substitution (SE) Made Easy!", channel: "The Organic Chemistry Tutor" },
      { id: "BK09xpyA3vY", title: "Electrophilic Aromatic Substitution of Benzene Review", channel: "The Organic Chemistry Tutor" },
      { id: "d86lQloVCf0", title: "Naming Benzene Ring Derivatives (Ortho, Meta, Para)", channel: "The Organic Chemistry Tutor" }
    ]
  },
  {
    unitId: "org-6",
    code: "Lectures 9–12 Videos",
    title: "Directors, SN2Ar, Arenes, Alcohols, Ethers & Phenols",
    videos: [
      { id: "BDooDi7zQxo", title: "Ortho, Meta, Para Directors — Activating & Deactivating Groups", channel: "The Organic Chemistry Tutor" },
      { id: "IaplvqRJL1I", title: "Nucleophilic Aromatic Substitution (SN2Ar Meisenheimer)", channel: "The Organic Chemistry Tutor" },
      { id: "UnL46hdLhTU", title: "Benzene Side Chain Oxidation (Arenes → Benzoic Acid)", channel: "The Organic Chemistry Tutor" },
      { id: "kggg1dqvxX8", title: "Naming Alcohols — IUPAC Nomenclature", channel: "The Organic Chemistry Tutor" },
      { id: "K07VceUan0k", title: "Oxidation of Alcohols (PCC, KMnO4, H2Cr2O7)", channel: "The Organic Chemistry Tutor" },
      { id: "Pp0LeL0SkRg", title: "NaBH4 & LiAlH4 Reduction of Aldehydes, Ketones & Acids", channel: "The Organic Chemistry Tutor" },
      { id: "U8ltC2Kz3Mk", title: "Grignard Reagent Synthesis of Alcohols", channel: "The Organic Chemistry Tutor" },
      { id: "mNOYdafN5TI", title: "Williamson Ether Synthesis", channel: "The Organic Chemistry Tutor" },
      { id: "MZbgA0w2Ts4", title: "Naming Ethers — IUPAC & Common Names", channel: "The Organic Chemistry Tutor" },
      { id: "BxRLJhHjqMc", title: "Ether Cleavage (HI/HBr) & Epoxide Reactions", channel: "The Organic Chemistry Tutor" }
    ]
  }
];

const ORGANIC_CHEAT_SHEETS = {
  seTable: [
    { reaction: "Nitration", reagent: "\\text{HNO}_3 / \\text{H}_2\\text{SO}_4", electrophile: "\\text{NO}_2^+ \\text{ (nitronium)}", product: "Nitrobenzene", smiles: "[O-][N+](=O)c1ccccc1", mechInExam: "Yes (Written Final)" },
    { reaction: "Sulfonation", reagent: "\\text{Fuming H}_2\\text{SO}_4", electrophile: "\\text{SO}_3 \\text{ gas}", product: "Benzenesulfonic acid (reversible)", smiles: "O=S(=O)(O)c1ccccc1", mechInExam: "Reagent & product ONLY (mech cancelled)" },
    { reaction: "Halogenation", reagent: "\\text{Cl}_2/\\text{FeCl}_3 \\text{ or } \\text{Br}_2/\\text{FeBr}_3", electrophile: "\\text{Cl}^+ \\text{ or } \\text{Br}^+", product: "Chlorobenzene / Bromobenzene", smiles: "Brc1ccccc1", mechInExam: "Yes (Written Final)" },
    { reaction: "Friedel-Crafts Alkylation", reagent: "\\text{RCl} / \\text{AlCl}_3", electrophile: "\\text{R}^+ \\text{ (carbocation)}", product: "Alkylbenzene (e.g. Toluene)", smiles: "Cc1ccccc1", mechInExam: "Yes (Written Final — include AlCl3!)" },
    { reaction: "Friedel-Crafts Acylation", reagent: "\\text{CH}_3\\text{COCl} / \\text{AlCl}_3", electrophile: "\\text{CH}_3\\text{C}^+=\\text{O (acylium)}", product: "Acetophenone (aryl ketone)", smiles: "CC(=O)c1ccccc1", mechInExam: "Yes (Written Final — include AlCl3!)" }
  ],
  reagents: [
    { num: 1, reagent: "Br2 / UV (daylight)", role: "Selective alkane bromination — substitutes H on least hydrogenated (most substituted, 3° > 2° > 1°) carbon only." },
    { num: 2, reagent: "Cl2 / UV (daylight)", role: "Reactive non-selective alkane chlorination — substitutes all H types to give a mixture of isomers." },
    { num: 3, reagent: "Br2 / CCl4 (dark or light)", role: "Anti-addition to alkenes (reddish-brown color disappears → trans-1,2-dibromide); alkynes consume 2 moles." },
    { num: 4, reagent: "alc. KOH / Δ (or NaOEt/EtOH)", role: "Dehydrohalogenation (E2) of haloalkanes → more substituted alkene (Saytzeff: poor gets poorer)." },
    { num: 5, reagent: "conc. H2SO4 / 180°C", role: "Dehydration (E1) of alcohols → more substituted alkene (Saytzeff rule)." },
    { num: 6, reagent: "HBr / HCl / HI", role: "Alkenes: Markovnikov addition (rich gets richer); Alkynes (2 mol): gem-dihalide; Ethers (HI/HBr): ether cleavage." },
    { num: 7, reagent: "HBr / H2O2 or ROOR", role: "Kharasch effect — Anti-Markovnikov addition of HBr to alkenes (e.g., propene → 1-bromopropane)." },
    { num: 8, reagent: "NBS (N-bromosuccinimide)", role: "Allylic bromination — replaces allylic H (carbon next to C=C) with Br (propene → 3-bromopropene)." },
    { num: 9, reagent: "Cold KMnO4", role: "Weak syn-oxidation of alkenes (breaks π-bond only) → cis/syn vicinal diol (e.g., ethylene → ethylene glycol)." },
    { num: 10, reagent: "O3 then Zn / H+ (acetic acid)", role: "Ozonolysis — cleaves both σ and π bonds of C=C to form aldehydes and/or ketones." },
    { num: 11, reagent: "H2 / Lindlar (Pd/CaCO3 or Pd/BaSO4)", role: "Partial syn-reduction of internal alkynes → cis-alkene (H2/Ni gives full reduction to alkane)." },
    { num: 12, reagent: "Na / liquid NH3", role: "Anti-reduction of internal alkynes → trans-alkene." },
    { num: 13, reagent: "NaNH2 / liquid NH3", role: "2 uses: (1) Deprotonates terminal alkyne → sodium acetylide salt; (2) 2 mol eliminates 2 HBr from dibromoalkane → alkyne." },
    { num: 14, reagent: "SOCl2, PCl5, or PCl3", role: "Converts alcohols (ROH) into alkyl chlorides (RCl)." },
    { num: 15, reagent: "PCC (Pyridinium chlorochromate)", role: "Mild selective oxidizer: 1° alcohol → aldehyde; 2° alcohol → ketone; 3° alcohol → no reaction." },
    { num: 16, reagent: "KMnO4 or H2Cr2O7 / K2Cr2O7", role: "Strong oxidizer: 1° alcohol → carboxylic acid; 2° alcohol → ketone; 3° alcohol → no reaction; Alkylbenzenes (with benzylic H) → benzoic acid." },
    { num: 17, reagent: "NaBH4 / H2O", role: "Mild reducing agent: reduces aldehydes (→ 1° alc) and ketones (→ 2° alc) ONLY (does NOT reduce carboxylic acids)." },
    { num: 18, reagent: "LiAlH4 / H2O", role: "Very strong reducing agent: reduces aldehydes (→ 1° alc), ketones (→ 2° alc), AND carboxylic acids (→ 1° alc)." },
    { num: 19, reagent: "Grignard (RMgX / THF, then H2O)", role: "Aldehyde + RMgX → 2° alcohol (formaldehyde → 1°); Ketone + RMgX → 3° alcohol." },
    { num: 20, reagent: "Peracid (RCOOOH) or H2O2/AcOH", role: "Epoxidation of alkenes → epoxide / alkene oxide (e.g., 2-butene → 2-butene oxide)." },
    { num: 21, reagent: "Kolbe's: (1) NaOH/CO2 (2) HCl", role: "Converts phenol → salicylic acid; then + acetic anhydride → Aspirin (acetylsalicylic acid)." }
  ],
  scientists: [
    { name: "Saytzeff's Rule", rule: "Poor gets poorer: elimination (alc. KOH or conc. H2SO4/180°C) gives the more substituted, more stable C=C as major product.", eq: "\\text{CH}_3\\text{CH(Cl)CH}_2\\text{CH}_3 \\xrightarrow{\\text{alc. KOH/}\\Delta} \\text{CH}_3\\text{CH=CHCH}_3\\text{ (major)} + \\text{CH}_2\\text{=CHCH}_2\\text{CH}_3" },
    { name: "Markovnikov's Rule", rule: "Rich gets richer: in electrophilic addition of HX or H2O/H+ to asymmetric alkenes, H+ adds to the C=C carbon with MORE hydrogens (via more stable carbocation).", eq: "\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{CH(Br)CH}_3" },
    { name: "Kharasch Effect", rule: "Anti-Markovnikov addition of HBr in the presence of H2O2 or ROOR.", eq: "\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr}/\\text{H}_2\\text{O}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}" },
    { name: "Lindlar Catalyst", rule: "H2 with Pd/CaCO3 or Pd/BaSO4 reduces alkynes selectively to cis-alkenes.", eq: "\\text{CH}_3\\text{C}\\equiv\\text{CCH}_3 \\xrightarrow{\\text{H}_2/\\text{Lindlar}} \\text{cis-2-butene}" },
    { name: "Friedel-Crafts (Alkylation & Acylation)", rule: "Benzene + RCl/AlCl3 → alkylbenzene; Benzene + RCOCl/AlCl3 → aryl ketone.", eq: "\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{AlCl}_3} \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}" },
    { name: "Williamson Synthesis", rule: "Alkoxide (RONa, from ROH + Na) + 1° alkyl halide → ether.", eq: "\\text{CH}_3\\text{O}^-\\text{Na}^+ + \\text{CH}_3\\text{Cl} \\rightarrow \\text{CH}_3\\text{OCH}_3 + \\text{NaCl}" },
    { name: "Kolbe's Synthesis", rule: "Carboxylation of phenol with NaOH/CO2 then HCl → salicylic acid (Step 1 of Aspirin synthesis).", eq: "\\text{Phenol} \\xrightarrow{\\text{1) NaOH/CO}_2\\;\\text{2) HCl}} \\text{Salicylic acid} \\xrightarrow{\\text{Ac}_2\\text{O}} \\text{Aspirin}" },
    { name: "Grignard Reagent", rule: "RMgX (from RX + Mg in THF) adds to aldehydes (→ 2° alcohol) or ketones (→ 3° alcohol) after H2O hydrolysis.", eq: "\\text{CH}_3\\text{COCH}_3 + \\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{H}_2\\text{O}} (\\text{CH}_3)_3\\text{COH}" }
  ],
  directors: [
    {
      group: "Activators · Ortho/Para Directors (Faster SE than Benzene)",
      color: "emerald",
      mechanism: "+M (resonance donation of lone pair) or +I (inductive donation by alkyl)",
      items: [
        { name: "Phenol", formula: "−OH", strength: "Strong (+M)", smiles: "Oc1ccccc1" },
        { name: "Aniline", formula: "−NH2", strength: "Strong (+M)", smiles: "Nc1ccccc1" },
        { name: "Anisole", formula: "−OCH3", strength: "Moderate (+M)", smiles: "COc1ccccc1" },
        { name: "Acetanilide", formula: "−NHCOCH3", strength: "Moderate (+M)", smiles: "CC(=O)Nc1ccccc1" },
        { name: "Toluene / Alkylbenzenes", formula: "−CH3, −R", strength: "Weak (+I)", smiles: "Cc1ccccc1" }
      ]
    },
    {
      group: "Deactivators · Meta Directors (Slower SE than Benzene)",
      color: "rose",
      mechanism: "−M and −I (withdraw electrons from ring; −CF3 is pure strong −I)",
      items: [
        { name: "Nitrobenzene", formula: "−NO2", strength: "Strong (−M, −I)", smiles: "[O-][N+](=O)c1ccccc1" },
        { name: "Trifluoromethylbenzene", formula: "−CF3", strength: "Strong (−I only)", smiles: "FC(F)(F)c1ccccc1" },
        { name: "Benzaldehyde", formula: "−CHO", strength: "Moderate (−M, −I)", smiles: "O=Cc1ccccc1" },
        { name: "Benzoic Acid", formula: "−COOH", strength: "Moderate (−M, −I)", smiles: "O=C(O)c1ccccc1" },
        { name: "Acetophenone", formula: "−COCH3", strength: "Moderate (−M, −I)", smiles: "CC(=O)c1ccccc1" },
        { name: "Benzenesulfonic Acid", formula: "−SO3H", strength: "Moderate (−M, −I)", smiles: "O=S(=O)(O)c1ccccc1" },
        { name: "Benzonitrile", formula: "−CN", strength: "Moderate (−M, −I)", smiles: "N#Cc1ccccc1" }
      ]
    },
    {
      group: "Deactivators · Ortho/Para Directors (Exception! Slower SE, but o/p)",
      color: "amber",
      mechanism: "−I > +M (Inductive withdrawal slows rate; lone-pair resonance directs ortho/para)",
      items: [
        { name: "Fluorobenzene", formula: "−F", strength: "Weak Deact. (o/p)", smiles: "Fc1ccccc1" },
        { name: "Chlorobenzene", formula: "−Cl", strength: "Weak Deact. (o/p)", smiles: "Clc1ccccc1" },
        { name: "Bromobenzene", formula: "−Br", strength: "Weak Deact. (o/p)", smiles: "Brc1ccccc1" },
        { name: "Iodobenzene", formula: "−I", strength: "Weak Deact. (o/p)", smiles: "Ic1ccccc1" }
      ]
    }
  ],
  aromaticity: [
    { name: "Cyclopropenyl cation (C3H3+)", status: "Aromatic", pi: "2 πe (n = 0)", reason: "Cyclic, planar, all sp2 conjugated, obeys Hückel 4n+2 = 2", svgType: "c3h3_cation" },
    { name: "Cyclopropene", status: "Non-Aromatic", pi: "2 πe", reason: "Not fully conjugated — contains an sp3 CH2 carbon", svgType: "c3h4" },
    { name: "Cyclopropenyl anion (C3H3−)", status: "Anti-Aromatic", pi: "4 πe (n = 1/2)", reason: "Cyclic, planar, conjugated, fails Hückel (4n+2 = 4 → n = 1/2)", svgType: "c3h3_anion" },
    { name: "Cyclobutadienyl dication (C4H4^2+)", status: "Aromatic", pi: "2 πe (n = 0)", reason: "Cyclic, planar, conjugated, obeys Hückel 4n+2 = 2", svgType: "c4h4_dication" },
    { name: "Cyclobutadiene (C4H4)", status: "Anti-Aromatic", pi: "4 πe (n = 1/2)", reason: "Cyclic, planar, conjugated, fails Hückel (4 πe) — very unstable", svgType: "c4h4" },
    { name: "Cyclopentadienyl anion (C5H5−)", status: "Aromatic", pi: "6 πe (n = 1)", reason: "Cyclic, planar, conjugated, obeys Hückel 4n+2 = 6", svgType: "c5h5_anion" },
    { name: "Cyclopentadiene", status: "Non-Aromatic", pi: "4 πe", reason: "Not fully conjugated — has one sp3 CH2 carbon", svgType: "c5h6" },
    { name: "Cyclopentadienyl cation (C5H5+)", status: "Anti-Aromatic", pi: "4 πe (n = 1/2)", reason: "Cyclic, planar, conjugated, fails Hückel (4 πe)", svgType: "c5h5_cation" },
    { name: "Benzene (C6H6)", status: "Aromatic", pi: "6 πe (n = 1)", reason: "Cyclic, planar, 6 sp2 carbons, delocalized 6 πe (1.40 Å bonds)", smiles: "c1ccccc1" },
    { name: "Tropylium cation (C7H7+)", status: "Aromatic", pi: "6 πe (n = 1)", reason: "Cyclic, planar, conjugated, obeys Hückel 4n+2 = 6", svgType: "c7h7_cation" },
    { name: "Cycloheptatriene", status: "Non-Aromatic", pi: "6 πe", reason: "Not fully conjugated — contains an sp3 CH2 carbon", svgType: "c7h8" },
    { name: "Cycloheptatrienyl anion (C7H7−)", status: "Anti-Aromatic", pi: "8 πe (n = 3/2)", reason: "Cyclic, planar, conjugated, fails Hückel (8 πe)", svgType: "c7h7_anion" },
    { name: "Cyclooctatetraene (C8H8)", status: "Non-Aromatic", pi: "8 πe", reason: "NOT planar (tub-shaped) — behaves as an alkene (adds Br2 & oxidizes with KMnO4)", svgType: "cot_tub" }
  ],
  commonNames: [
    { name: "Ethylene", iupac: "Ethene", smiles: "C=C" },
    { name: "Propylene", iupac: "Propene", smiles: "CC=C" },
    { name: "Isobutylene", iupac: "2-Methylpropene", smiles: "CC(C)=C" },
    { name: "Acetylene", iupac: "Ethyne", smiles: "C#C" },
    { name: "Aniline", iupac: "Benzenamine", smiles: "Nc1ccccc1" },
    { name: "Toluene", iupac: "Methylbenzene", smiles: "Cc1ccccc1" },
    { name: "Anisole", iupac: "Methoxybenzene", smiles: "COc1ccccc1" },
    { name: "Phenol", iupac: "Hydroxybenzene", smiles: "Oc1ccccc1" },
    { name: "o-Cresol (also m-, p-)", iupac: "2-Methylphenol (added live by Prof. Bassem!)", smiles: "Cc1ccccc1O" },
    { name: "Acetophenone", iupac: "1-Phenylethanone", smiles: "CC(=O)c1ccccc1" },
    { name: "Acetanilide", iupac: "N-Phenylethanamide", smiles: "CC(=O)Nc1ccccc1" },
    { name: "Benzaldehyde", iupac: "Benzenecarbaldehyde", smiles: "O=Cc1ccccc1" },
    { name: "Benzoic acid", iupac: "Benzenecarboxylic acid", smiles: "O=C(O)c1ccccc1" },
    { name: "Dimethyl ether", iupac: "Methoxymethane", smiles: "COC" },
    { name: "Ethyl methyl ether", iupac: "Methoxyethane", smiles: "CCOC" },
    { name: "Ethylene oxide (epoxide)", iupac: "Oxirane", smiles: "C1CO1" }
  ]
};

const ORGANIC_QUESTIONS = [
  // =========================================================================
  // UNIT 1 (org-1): LECTURE 1 — BONDING, ELECTRONEGATIVITY, -I & FORMULAS
  // (Excludes cancelled pages 1–2: intro & atomic structure/shells)
  // =========================================================================
  {
    id: "O1-Q1", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Electronegativity (EN) is defined in the lecture as:",
    options: [
      "The energy required to remove an electron from a gaseous atom",
      "The tendency of an atom to attract electrons",
      "The total charge of the atomic nucleus",
      "The distance between two bonded atomic nuclei"
    ],
    answer: 1,
    explanation: "Electronegativity is the tendency of an atom to attract shared electrons toward itself. Halogens, O, and N have high EN; metals have low EN.",
    slide: "Formative 2 · Q3 / Lect 1 p.3"
  },
  {
    id: "O1-Q2", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "On the Pauling scale of electronegativity (0 to 4), the most electronegative atom (Fluorine) has a value of:",
    options: ["1", "2", "3", "4"],
    answer: 3,
    explanation: "Fluorine (F) is the most electronegative element on the Pauling scale with EN = 4.0 (followed by O = 3.5, N = 3.0, Cl = 3.0, C = 2.5, H = 2.1).",
    slide: "Formative 2 · Q4 / Lect 1 p.3–4"
  },
  {
    id: "O1-Q3", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What are the standard valences of Carbon, Nitrogen, Oxygen, and Hydrogen/Halogens in covalent bonds, respectively?",
    options: [
      "Carbon = 4, Nitrogen = 3, Oxygen = 2, Hydrogen/Halogens = 1",
      "Carbon = 4, Nitrogen = 2, Oxygen = 3, Hydrogen/Halogens = 1",
      "Carbon = 3, Nitrogen = 4, Oxygen = 2, Hydrogen/Halogens = 1",
      "Carbon = 2, Nitrogen = 3, Oxygen = 4, Hydrogen/Halogens = 1"
    ],
    answer: 0,
    explanation: "Remember C = 4 (tetravalent), N = 3 (trivalent), O = 2 (divalent), H and halogens (F, Cl, Br, I) = 1 (monovalent).",
    slide: "Formative 2 · Q6 / Lect 1 p.8"
  },
  {
    id: "O1-Q4", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "An ionic bond is formed by the complete transfer of electrons when the difference in electronegativity (ΔEN) between two atoms is:",
    options: ["Less than 0.5", "Between 0.5 and 1.7", "1.7 or more", "Exactly 0.0"],
    answer: 2,
    explanation: "Bond classification by ΔEN: Ionic > 1.7 (or ≥ 1.7), Polar covalent between 0.5 and 1.7, Non-polar covalent < 0.5.",
    slide: "Formative 2 · Q7 / Lect 1 p.5, 7"
  },
  {
    id: "O1-Q5", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Why is a Carbon–Hydrogen (C–H) bond classified as a non-polar covalent bond?",
    options: [
      "Electrons are completely transferred from H to C",
      "The difference in electronegativity is 2.5 − 2.1 = 0.4, which is less than 0.5",
      "Carbon and Hydrogen have identical electronegativities",
      "The electronegativity difference is greater than 1.7"
    ],
    answer: 1,
    explanation: "ΔEN(C–H) = 2.5 − 2.1 = 0.4 (< 0.5), so C–H is non-polar covalent. That is why alkanes are non-polar and water-insoluble.",
    slide: "Formative 2 · Q8 / Lect 1 p.6"
  },
  {
    id: "O1-Q6", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "In the polar covalent bond H–Cl (ΔEN = 3.0 − 2.1 = 0.9), what partial charges do Chlorine and Hydrogen acquire?",
    options: [
      "Chlorine acquires δ+ and Hydrogen acquires δ−",
      "Chlorine acquires δ− and Hydrogen acquires δ+",
      "Both acquire δ+",
      "Both remain completely neutral"
    ],
    answer: 1,
    explanation: "The more electronegative atom (Cl) pulls shared electrons closer and acquires δ−, while H acquires δ+.",
    slide: "Formative 2 · Q9 / Lect 1 p.6–7"
  },
  {
    id: "O1-Q7", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Predict the bond nature of C–Mg (EN of C = 2.5, Mg = 1.2):",
    options: ["Non-polar covalent", "Polar covalent", "Ionic", "Metallic"],
    answer: 1,
    explanation: "ΔEN = 2.5 − 1.2 = 1.3, which lies between 0.5 and 1.7 → Polar covalent bond (with C carrying δ− and Mg carrying δ+, the basis of Grignard reagents!).",
    slide: "Formative 2 · Q10 / Lect 1 Ex.2"
  },
  {
    id: "O1-Q8", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the bond type between O and Na (EN of O = 3.5, Na = 0.9)?",
    options: ["Non-polar covalent bond", "Polar covalent bond", "Ionic bond", "Coordinate bond"],
    answer: 2,
    explanation: "ΔEN = 3.5 − 0.9 = 2.6 (> 1.7) → Ionic bond (complete electron transfer from Na to O).",
    slide: "Formative 3 · Q1(3)"
  },
  {
    id: "O1-Q9", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Electron displacement through a sigma (σ) bond in the direction of the more electronegative atom is called:",
    options: ["Mesomeric (resonance) effect", "Inductive effect (I)", "Kharasch effect", "Hyperconjugation"],
    answer: 1,
    explanation: "The inductive effect (I) causes permanent polarization through σ-bonds. Groups like −F, −Cl, −Br, −I, −OH, −NH2, −NO2 exert a −I (electron-withdrawing) effect relative to carbon.",
    slide: "Formative 3 · Q1(2) / Lect 1 p.7"
  },
  {
    id: "O1-Q10", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Which of the following compounds is MORE water-soluble? (NaCl vs HCl; HF vs HI)",
    options: [
      "HCl is more soluble than NaCl; HI is more soluble than HF",
      "NaCl is more soluble than HCl; HF is more soluble than HI",
      "NaCl is more soluble than HCl; HI is more soluble than HF",
      "Both pairs have identical water solubility"
    ],
    answer: 1,
    explanation: "More polar compounds are more water-soluble: ΔEN(Na–Cl) > ΔEN(H–Cl) so NaCl > HCl; ΔEN(H–F = 1.9) > ΔEN(H–I = 0.4) so HF > HI.",
    slide: "Training Qs Lect 1–2 · Q1(a,b)"
  },
  {
    id: "O1-Q11", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Compare the water solubility of 1-propanol (CH3CH2CH2OH) vs glycerol (HOCH2–CH(OH)–CH2OH):",
    smiles: [
      { smiles: "CCCO", label: "1-Propanol" },
      { smiles: "OCC(O)CO", label: "Glycerol (1,2,3-Propanetriol)" }
    ],
    options: [
      "1-Propanol is more soluble because it is smaller",
      "Glycerol is more soluble because it has three polar O–H bonds for H-bonding with water",
      "Neither dissolves in water",
      "They have equal solubility"
    ],
    answer: 1,
    explanation: "Glycerol has 3 polar O–H groups vs 1 in 1-propanol, forming far more hydrogen bonds with water.",
    slide: "Training Qs Lect 1–2 · Q1(c)"
  },
  {
    id: "O1-Q12", lec: "org-1", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "How many hydrogen atoms are present in the naturally-occurring terpene α-terpinene (C10 ring with two C=C bonds, one methyl, and one isopropyl)?",
    smiles: "CC1=CC=C(C(C)C)CC1",
    options: ["14", "15", "16", "18"],
    answer: 2,
    explanation: "Molecular formula of α-terpinene is C10H16 (a 6-membered ring + 2 double bonds = 3 degrees of unsaturation → 2(10)+2 − 2(3) = 16 hydrogens).",
    slide: "Lect 1 p.9 · Exercise 5"
  },
  {
    id: "O1-Q13", lec: "org-1", type: "match", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Match each chemical bond from Training Sheet 1–5 & Lecture 1 Exercise 2 with its correct bond classification:",
    pairs: [
      { term: "Na–Br / K–Cl", match: "Ionic bond (ΔEN > 1.7)" },
      { term: "O–O / Br–Br / C–H", match: "Non-polar covalent bond (ΔEN < 0.5)" },
      { term: "C–Cl / C–O / O–H", match: "Polar covalent bond (0.5 < ΔEN < 1.7)" }
    ],
    distractors: ["Metallic bond", "Coordinate pi bond"],
    explanation: "NaBr & KCl are ionic; homonuclear O–O / Br–Br (ΔEN = 0) and C–H (ΔEN = 0.4) are non-polar covalent; C–Cl (0.5–0.6), C–O (1.0), and O–H (1.4) are polar covalent.",
    slide: "Training Lect 1–5 · Q4 & Lect 1 Ex.2"
  },
  {
    id: "O1-Q14", lec: "org-1", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Arrange the following atoms in DECREASING order of electronegativity (Pauling scale): O, Cl, N, F, C, B, K, Br, I, Na, Mg.",
    hint: "F is highest (4.0), then O (3.5), then N ≈ Cl (3.0), Br (2.8), I ≈ C (2.5), B (2.0), Mg (1.2), Na (0.9), K (0.8).",
    steps: [
      { title: "Check Pauling values from Lecture 1 table", math: "\\text{F }(4.0) > \\text{O }(3.5) > \\text{N }(3.0) \\approx \\text{Cl }(3.0) > \\text{Br }(2.8) > \\text{I }(2.5) \\approx \\text{C }(2.5)" },
      { title: "Place metalloid & metals at the lower end", math: "\\text{C }(2.5) > \\text{B }(2.0) > \\text{Mg }(1.2) > \\text{Na }(0.9) > \\text{K }(0.8)" }
    ],
    finalAnswer: "\\text{F} > \\text{O} > \\text{Cl} \\approx \\text{N} > \\text{Br} > \\text{I} \\approx \\text{C} > \\text{B} > \\text{Mg} > \\text{Na} > \\text{K}",
    explanation: "EN increases across a period (left → right) and decreases down a group (top → bottom).",
    slide: "Lect 1 p.4 · Exercise 1"
  },
  {
    id: "O1-Q15", lec: "org-1", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Draw the line-angle (dot-line) formulas for: (1) CH3CH2OCH2CH3, (2) CH3CH2CH(CH3)2, and (3) CH3C(CH3)2NH2.",
    hint: "In line-angle formulas, every vertex/endpoint represents a carbon atom and C–H hydrogens are omitted; heteroatoms (O, N) and their hydrogens (NH2) ARE explicitly shown.",
    steps: [
      { title: "Diethyl ether: CH3CH2OCH2CH3", math: "\\text{4 carbons in 2 ethyl arms connected by } -\\text{O}-" },
      { title: "2-Methylbutane: CH3CH2CH(CH3)2", math: "\\text{4-carbon zigzag chain with a methyl branch at C-2}" },
      { title: "tert-Butylamine: (CH3)3CNH2", math: "\\text{Central quaternary C bonded to 3 methyl lines and } -\\text{NH}_2" }
    ],
    answerSmiles: [
      { smiles: "CCOCC", label: "(1) CH3CH2OCH2CH3" },
      { smiles: "CCC(C)C", label: "(2) CH3CH2CH(CH3)2" },
      { smiles: "CC(C)(C)N", label: "(3) (CH3)3CNH2" }
    ],
    finalAnswer: "\\text{See the 3 skeletal line-angle structures above}",
    explanation: "Remember: heteroatoms (O, N, halogens) and H attached to heteroatoms (OH, NH2) are ALWAYS written in line-angle structures.",
    slide: "Lect 1 p.9 · Exercise 4"
  },
  {
    id: "O1-Q16", lec: "org-1", type: "mcq", pts: 1, isOfficial: false, examWeight: "Written Final",
    prompt: "Which group exerts a −I (electron-withdrawing inductive) effect when bonded to a carbon chain?",
    options: ["−CH3 (methyl)", "−CH2CH3 (ethyl)", "−NO2 (nitro)", "−C(CH3)3 (tert-butyl)"],
    answer: 2,
    explanation: "−NO2, −F, −Cl, −Br, −I, −OH, and −NH2 are more electronegative than carbon and pull σ-electrons away (−I effect). Alkyl groups push electrons (+I).",
    slide: "Practice · Lect 1 p.7"
  },

  // =========================================================================
  // UNIT 2 (org-2): LECTURE 2 — ALKANES, IUPAC, SIGMA/PI BONDS & HALOGENATION
  // (Excludes cancelled hybridization section; KEEPS Sigma vs Pi bonds!)
  // =========================================================================
  {
    id: "O2-Q1", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the general molecular formula for open-chain (acyclic) alkanes?",
    options: ["CnH2n", "CnHn", "CnH2n+2", "CnH2n−2"],
    answer: 2,
    explanation: "Open-chain alkanes are CnH2n+2 (e.g., octane = C8H18, dodecane = C12H26). Cycloalkanes and alkenes are CnH2n (e.g., cyclohexane = C6H12, NOT C6H14!).",
    slide: "Formative 2 · Q11 / Lect 2 p.2"
  },
  {
    id: "O2-Q2", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "At room temperature, what are the physical states of alkanes containing 1–4 carbons, 5–17 carbons, and >17 carbons?",
    options: [
      "C1–C4: Gases | C5–C17: Liquids | >C17: Waxy solids",
      "C1–C4: Liquids | C5–C17: Gases | >C17: Solids",
      "C1–C4: Gases | C5–C17: Solids | >C17: Liquids",
      "All alkanes are liquids at room temperature"
    ],
    answer: 0,
    explanation: "C1–C4 (methane to butane) are gases; C5–C17 (like heptane) are liquids; >C17 are waxy solids. (Watch out for T/F traps like 'Heptane is gas' → False!)",
    slide: "Formative 2 · Q13 / Lect 2 p.7"
  },
  {
    id: "O2-Q3", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the primary constituent of natural gas?",
    options: ["Ethane (90%)", "Methane (90%)", "Propane (90%)", "Butane (90%)"],
    answer: 1,
    explanation: "Natural gas contains 90% methane (CH4). Petroleum distillation yields gasoline and kerosene.",
    slide: "Formative 2 · Q14 / Lect 2 p.8"
  },
  {
    id: "O2-Q4", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "How is a tertiary (3°) carbon atom defined?",
    options: [
      "Carbon attached to one carbon atom",
      "Carbon attached to two carbon atoms",
      "Carbon attached to three carbon atoms",
      "Carbon attached to four carbon atoms"
    ],
    answer: 2,
    explanation: "1° = bonded to 0 or 1 C; 2° = bonded to 2 C; 3° = bonded to 3 C; 4° (quaternary) = bonded to 4 C.",
    slide: "Formative 2 · Q15 / Lect 2 p.6"
  },
  {
    id: "O2-Q5", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What are the correct IUPAC prefixes for unbranched alkanes with 8, 9, and 10 carbon atoms?",
    options: ["Hepta-, Octa-, Nona-", "Octa-, Nona-, Deca-", "Nona-, Deca-, Undeca-", "Hexa-, Hepta-, Octa-"],
    answer: 1,
    explanation: "Prof. Bassem emphasized memorizing 1–12 cold: Metha, Etha, Propa, Buta, Penta, Hexa, Hepta, Octa, Nona, Deca, Undeca, Dodeca.",
    slide: "Formative 2 · Q16 / Lect 2 p.3"
  },
  {
    id: "O2-Q6", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "In IUPAC punctuation rules for naming alkanes, dashes and commas are used as follows:",
    options: [
      "Commas between numbers and letters; dashes between two numbers",
      "Dash between a number and a letter; comma between two numbers",
      "Dashes are used everywhere",
      "Commas are used between all words"
    ],
    answer: 1,
    explanation: "Example: 2,3,5-trimethylhexane — commas separate numbers (2,3,5) and a dash separates numbers from letters (5-trimethyl).",
    slide: "Formative 2 · Q17 / Lect 2 p.4"
  },
  {
    id: "O2-Q7", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "When selecting the parent chain in branched alkanes, if two chains have equal longest length, which chain is chosen?",
    options: [
      "The chain with fewer substituents",
      "The chain with MORE substituents (branches)",
      "Either chain arbitrarily",
      "The chain containing more quaternary carbons"
    ],
    answer: 1,
    explanation: "Tie-breaker rule: among equal-length longest chains, pick the one with MORE branches. Note: prefixes di-, tri-, tetra- are NOT included in alphabetical order.",
    slide: "Formative 2 · Q18 / Lect 2 p.4"
  },
  {
    id: "O2-Q8", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Compare Sigma (σ) bonds and Pi (π) bonds regarding orbital overlap mode and bond strength (VERY IMPORTANT!):",
    options: [
      "Sigma: lateral overlapping (weak) | Pi: linear overlapping (strong)",
      "Sigma: linear (head-on) overlapping (strong) | Pi: lateral (side-by-side) overlapping (weak)",
      "Both are formed by lateral overlapping and have equal strength",
      "Pi bonds are always stronger than sigma bonds"
    ],
    answer: 1,
    explanation: "Marked VERY IMPORTANT on the syllabus note! Sigma (σ) = linear overlap (strong — all bonds in alkanes are σ). Pi (π) = lateral overlap (weak — easily broken in addition reactions).",
    slide: "Formative 2 · Q20 / Lect 2 p.8"
  },
  {
    id: "O2-Q9", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "How do Chlorine (Cl2) and Bromine (Br2) differ in free-radical halogenation of alkanes under UV light?",
    options: [
      "Chlorine is selective while Bromine is non-selective",
      "Chlorine is reactive and substitutes all H types; Bromine is selective and substitutes ONLY H on the least hydrogenated (most substituted) carbon",
      "Chlorine only reacts with 3° carbons; Bromine reacts with 1° carbons",
      "Both give identical product mixtures"
    ],
    answer: 1,
    explanation: "Exam staple! Cl2/UV → reactive → mixture of all isomers. Br2/UV (daylight) → selective → substitutes ONLY H on the least hydrogenated carbon (3° > 2° > 1°).",
    slide: "Formative 2 · Q19 / Lect 2 p.7"
  },
  {
    id: "O2-Q10", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "When 2-methylpropane is subjected to bromination (Br2 / UV light), what is the major product obtained?",
    smiles: "CC(C)C",
    options: [
      "1-bromo-2-methylpropane only",
      "tert-butyl bromide (2-bromo-2-methylpropane) only",
      "1:1 mixture of 1-bromo-2-methylpropane and tert-butyl bromide",
      "2-bromobutane"
    ],
    answer: 1,
    explanation: "Because Br2 is selective, it replaces only the single tertiary (3°) hydrogen on C-2 to give tert-butyl bromide (2-bromo-2-methylpropane) + HBr.",
    slide: "Formative 2 · Q21 / Lect 2 p.7"
  },
  {
    id: "O2-Q11", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "In contrast to bromination, chlorination of 2-methylpropane (Cl2 / UV light) produces:",
    options: [
      "tert-butyl chloride only",
      "1-chloro-2-methylpropane only",
      "A mixture of tert-butyl chloride and 1-chloro-2-methylpropane",
      "No reaction occurs"
    ],
    answer: 2,
    explanation: "Cl2 is reactive and non-selective — it substitutes both 3° and 1° hydrogens to give a mixture of tert-butyl chloride and 1-chloro-2-methylpropane (+ HCl).",
    slide: "Formative 2 · Q22 / Lect 2 p.7"
  },
  {
    id: "O2-Q12", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Determine the molecular formulas of Octane and Dodecane:",
    options: [
      "Octane: C8H16 | Dodecane: C12H24",
      "Octane: C7H16 | Dodecane: C12H24",
      "Octane: C8H18 | Dodecane: C12H24",
      "Octane: C8H18 | Dodecane: C12H26"
    ],
    answer: 3,
    explanation: "Using CnH2n+2: Octane (n=8) → C8H18; Dodecane (n=12) → C12H26.",
    slide: "Formative 2 · Q23 / Lect 2 p.2–3"
  },
  {
    id: "O2-Q13", lec: "org-2", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which of the following statements about alkanes is TRUE?",
    options: [
      "Molecular formula of cyclohexane is C6H14",
      "Alkanes are unsaturated compounds that react by electrophilic addition",
      "Every C–C and C–H bond in alkanes is a strong sigma (σ) bond",
      "Heptane is a gas at room temperature"
    ],
    answer: 2,
    explanation: "Alkanes are saturated hydrocarbons (all σ-bonds, react by free-radical substitution & combustion, NOT electrophilic addition). Cyclohexane is C6H12; heptane (C7) is a liquid.",
    slide: "Formative 3 · Q1(5), Q2(1,2,7)"
  },
  {
    id: "O2-Q14", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Write the IUPAC name for each of the 3 alkanes from Formative Assessment 1 Part B:",
    smiles: [
      { smiles: "CC(C)CCC(C)CCC", label: "(1)" },
      { smiles: "CC(C)C(CC)CC", label: "(2)" },
      { smiles: "CCC(CC)C(C)CC", label: "(3)" }
    ],
    hint: "Find the longest continuous carbon chain first (don't just read horizontally!), then number from the end nearest the first branch.",
    steps: [
      { title: "Structure (1): 8-carbon main chain (octane)", math: "\\text{Methyl groups at C-2 and C-5} \\Rightarrow \\textbf{2,5-dimethyloctane}" },
      { title: "Structure (2): 5-carbon main chain (pentane)", math: "\\text{Number from left: methyl at C-2, ethyl at C-3 (alphabetical)} \\Rightarrow \\textbf{3-ethyl-2-methylpentane}" },
      { title: "Structure (3): 6-carbon main chain (hexane)", math: "\\text{Ethyl at C-3, methyl at C-4 (lower alphabetical order gets C-3)} \\Rightarrow \\textbf{3-ethyl-4-methylhexane}" }
    ],
    finalAnswer: "\\text{(1) 2,5-dimethyloctane \\;|\\; (2) 3-ethyl-2-methylpentane \\;|\\; (3) 3-ethyl-4-methylhexane}",
    explanation: "Alphabetical tie-breaker in (3): both numbering directions give locants 3,4 — so 'ethyl' beats 'methyl' alphabetically and gets number 3.",
    slide: "Formative 1 · Part B (1–3)"
  },
  {
    id: "O2-Q15", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Draw the skeletal structures for the following 3 alkanes from Formative Assessment 1 Part A: (1) 2,2-dimethylhexane, (2) 4-tert-butyloctane, (3) 1,4-diisopropylcyclohexane.",
    hint: "Draw the parent chain/ring first, number every carbon, then attach the alkyl substituents (tert-butyl = −C(CH3)3, isopropyl = −CH(CH3)2).",
    steps: [
      { title: "2,2-Dimethylhexane", math: "\\text{6-C hexane chain with two }-\\text{CH}_3\\text{ groups on C-2}" },
      { title: "4-tert-Butyloctane", math: "\\text{8-C octane chain with }-\\text{C(CH}_3)_3\\text{ on C-4}" },
      { title: "1,4-Diisopropylcyclohexane", math: "\\text{Cyclohexane ring with }-\\text{CH(CH}_3)_2\\text{ at C-1 and C-4 (opposite positions)}" }
    ],
    answerSmiles: [
      { smiles: "CC(C)(C)CCCC", label: "(1) 2,2-dimethylhexane" },
      { smiles: "CCCC(CCCC)C(C)(C)C", label: "(2) 4-tert-butyloctane" },
      { smiles: "CC(C)C1CCC(CC1)C(C)C", label: "(3) 1,4-diisopropylcyclohexane" }
    ],
    finalAnswer: "\\text{See skeletal structures above}",
    explanation: "Memorize the 4 common branched alkyl groups from Lect 2 p.5: isopropyl, sec-butyl, isobutyl, and tert-butyl.",
    slide: "Formative 1 · Part A (1–3)"
  },
  {
    id: "O2-Q16", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Draw the skeletal structures for: (4) 1-cyclopropylpentane, (5) 4-ethyl-3,3-dimethylheptane, (6) 4-ethyl-2-methylhexane.",
    hint: "Cyclopropyl is a 3-membered triangle attached at C-1 of a 5-carbon chain.",
    steps: [
      { title: "1-Cyclopropylpentane", math: "\\text{5-C pentane chain with a 3-membered cyclopropyl ring at C-1}" },
      { title: "4-Ethyl-3,3-dimethylheptane", math: "\\text{7-C heptane chain: two methyls at C-3, one ethyl at C-4}" },
      { title: "4-Ethyl-2-methylhexane", math: "\\text{6-C hexane chain: methyl at C-2, ethyl at C-4}" }
    ],
    answerSmiles: [
      { smiles: "CCCCC1CC1", label: "(4) 1-cyclopropylpentane" },
      { smiles: "CCC(C)(C)C(CC)CCC", label: "(5) 4-ethyl-3,3-dimethylheptane" },
      { smiles: "CC(C)CC(CC)CC", label: "(6) 4-ethyl-2-methylhexane" }
    ],
    finalAnswer: "\\text{See skeletal structures above}",
    explanation: "Notice in (4) the straight chain (5 C) has more carbons than the ring (3 C), so pentane is the parent and cyclopropyl is the substituent.",
    slide: "Formative 1 · Part A (4–6)"
  },
  {
    id: "O2-Q17", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the action of Bromine (Br2) in daylight / UV on: (1) 2-methylbutane, (2) 2,2,4-trimethylhexane, (3) 1-methylcyclopentane? Write the products.",
    smiles: [
      { smiles: "CCC(C)C", label: "(1) 2-methylbutane" },
      { smiles: "CCC(C)CC(C)(C)C", label: "(2) 2,2,4-trimethylhexane" },
      { smiles: "CC1CCCC1", label: "(3) 1-methylcyclopentane" }
    ],
    hint: "Br2/UV is selective — locate the single tertiary (3°) carbon that STILL has a hydrogen (quaternary 4° carbons have NO H to replace!).",
    steps: [
      { title: "(1) 2-Methylbutane + Br2 / UV", math: "\\text{3° H is at C-2} \\Rightarrow \\textbf{2-bromo-2-methylbutane} + \\text{HBr}" },
      { title: "(2) 2,2,4-Trimethylhexane + Br2 / UV", math: "\\text{C-2 is 4° (no H!); 3° H is at C-4} \\Rightarrow \\textbf{4-bromo-2,2,4-trimethylhexane} + \\text{HBr}" },
      { title: "(3) 1-Methylcyclopentane + Br2 / UV", math: "\\text{3° H is at C-1 of ring} \\Rightarrow \\textbf{1-bromo-1-methylcyclopentane} + \\text{HBr}" }
    ],
    answerSmiles: [
      { smiles: "CCC(C)(C)Br", label: "(1) 2-bromo-2-methylbutane" },
      { smiles: "CCC(C)(Br)CC(C)(C)C", label: "(2) 4-bromo-2,2,4-trimethylhexane" },
      { smiles: "CC1(Br)CCCC1", label: "(3) 1-bromo-1-methylcyclopentane" }
    ],
    finalAnswer: "\\text{(1) 2-bromo-2-methylbutane \\;|\\; (2) 4-bromo-2,2,4-trimethylhexane \\;|\\; (3) 1-bromo-1-methylcyclopentane}",
    explanation: "Classic exam trap in (2): C-2 is quaternary (0 hydrogens), so bromine CANNOT substitute at C-2 — it selectively substitutes the 3° H at C-4!",
    slide: "Formative 1 · Part C (1–3)"
  },
  {
    id: "O2-Q18", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Write the IUPAC names for these 3 alkanes/cycloalkanes from Training Sheet 1–2:",
    smiles: [
      { smiles: "CCC(C)(CC)C(C)CCCCC", label: "(i)" },
      { smiles: "CCC1CCC(C)(C)CC1", label: "(ii)" },
      { smiles: "C1CCC(C1)C2CCCCC2", label: "(iii)" }
    ],
    hint: "In (ii), C-1 has TWO methyl groups (giving 1,1,4 instead of 1,4,4!). In (iii), the larger 6-membered ring is the parent.",
    steps: [
      { title: "(i) 9-carbon longest chain (nonane)", math: "\\text{Ethyl at C-3, methyls at C-3 and C-4} \\Rightarrow \\textbf{3-ethyl-3,4-dimethylnonane}" },
      { title: "(ii) Disubstituted/trisubstituted cyclohexane", math: "\\text{Locants (1,1,4) < (1,4,4); alphabetize ethyl before dimethyl} \\Rightarrow \\textbf{4-ethyl-1,1-dimethylcyclohexane}" },
      { title: "(iii) Ring attached to ring", math: "\\text{6-C ring is parent, 5-C ring is substituent} \\Rightarrow \\textbf{cyclopentylcyclohexane}" }
    ],
    finalAnswer: "\\text{(i) 3-ethyl-3,4-dimethylnonane \\;|\\; (ii) 4-ethyl-1,1-dimethylcyclohexane \\;|\\; (iii) cyclopentylcyclohexane}",
    explanation: "Remember: lowest locant set rule beats alphabetical order when numbers differ (1,1,4 beats 1,4,4 even though 'ethyl' comes before 'methyl').",
    slide: "Training Qs Lect 1–2 · Q3(i–iii)"
  },
  {
    id: "O2-Q19", lec: "org-2", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Complete the alkane reactions: (1) CH4 + O2, (2) Propane + Cl2 / UV, (3) Methylcyclohexane + Br2 / UV.",
    hint: "Combustion always gives CO2 + H2O + heat. Cl2/UV gives ALL isomers; Br2/UV targets ONLY the 3° carbon.",
    steps: [
      { title: "(1) Complete combustion of methane", math: "\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{\\text{spark}} \\text{CO}_2 + 2\\text{H}_2\\text{O} + \\text{heat (energy)}" },
      { title: "(2) Chlorination of propane (non-selective)", math: "\\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{Cl}_2 \\xrightarrow{\\text{UV}} \\text{CH}_3\\text{CH(Cl)CH}_3\\text{ (major)} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl (minor)} + \\text{HCl}" },
      { title: "(3) Bromination of methylcyclohexane (selective at 3° C-1)", math: "\\text{Methylcyclohexane} + \\text{Br}_2 \\xrightarrow{\\text{UV}} \\textbf{1-bromo-1-methylcyclohexane} + \\text{HBr}" }
    ],
    answerSmiles: [
      { smiles: "CC(Cl)C", label: "2-chloropropane (major)" },
      { smiles: "CCCCl", label: "1-chloropropane (minor)" },
      { smiles: "CC1(Br)CCCCC1", label: "1-bromo-1-methylcyclohexane" }
    ],
    finalAnswer: "\\text{(1) CO}_2+\\text{H}_2\\text{O} \\;|\\; \\text{(2) 2- \\& 1-chloropropane} \\;|\\; \\text{(3) 1-bromo-1-methylcyclohexane}",
    explanation: "Remember the professor's note on Training Sheet 1–2: free-radical halogenation MECHANISM is NOT required — only the equations & selectivity!",
    slide: "Training Lect 1–2 Q4 & Formative 3 Q3(1,2)"
  },
  {
    id: "O2-Q20", lec: "org-2", type: "org", pts: 2, isOfficial: false, examWeight: "Written Final",
    prompt: "Draw the skeletal structures for: (1) 3-cyclopropyl-4-methyloctane, (2) 1-cyclobutyl-4-methylcyclohexane, (3) 3,5-dimethylheptane.",
    hint: "Check carbon counts carefully: octane = 8 C, heptane = 7 C, cyclobutyl = 4-membered square.",
    steps: [
      { title: "3-Cyclopropyl-4-methyloctane", math: "\\text{8-C chain with triangle at C-3 and methyl at C-4}" },
      { title: "1-Cyclobutyl-4-methylcyclohexane", math: "\\text{6-C ring with 4-C ring at C-1 and methyl at C-4}" },
      { title: "3,5-Dimethylheptane", math: "\\text{7-C chain with methyl branches at C-3 and C-5}" }
    ],
    answerSmiles: [
      { smiles: "CCC(C1CC1)C(C)CCCC", label: "(1) 3-cyclopropyl-4-methyloctane" },
      { smiles: "CC1CCC(CC1)C2CCC2", label: "(2) 1-cyclobutyl-4-methylcyclohexane" },
      { smiles: "CCC(C)CC(C)CC", label: "(3) 3,5-dimethylheptane" }
    ],
    finalAnswer: "\\text{See skeletal structures above}",
    explanation: "All three are straight from official BUE Training Sheets 1–2 & 1–5.",
    slide: "Training Lect 1–2 Q2 & Lect 1–5 Q1(1)"
  },

  // =========================================================================
  // UNIT 3 (org-3): LECTURES 3 & 4 — ALKENES
  // (Excludes cancelled p.12 hot KMnO4, p.8–9 Br2/H2O halohydrin, NBS structure)
  // =========================================================================
  {
    id: "O3-Q1", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What are the common names for Ethene, Propene, and 2-Methylpropene? (Prof. Bassem: Guaranteed in Final!)",
    smiles: [
      { smiles: "C=C", label: "Ethene" },
      { smiles: "CC=C", label: "Propene" },
      { smiles: "CC(C)=C", label: "2-Methylpropene" }
    ],
    options: [
      "Ethylene, Propylene, Isobutylene",
      "Ethane, Propane, Isobutane",
      "Acetylene, Methylacetylene, Dimethylacetylene",
      "Ethyl, Propyl, Isobutyl"
    ],
    answer: 0,
    explanation: "In Recording 1, Prof. Bassem specifically singled out Isobutylene (CH2=C(CH3)2) as a common name students lose marks on if they don't memorize it!",
    slide: "Formative 2 · Q25 / Revision p.2"
  },
  {
    id: "O3-Q2", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "The carbon–carbon double bond (C=C) in alkenes is synthesized primarily through which type of chemical reaction?",
    options: ["Addition reaction", "Substitution reaction", "Elimination reaction", "Oxidation reaction"],
    answer: 2,
    explanation: "Alkenes are PREPARED by elimination (dehydrohalogenation E2 or dehydration E1), and they REACT primarily by electrophilic addition.",
    slide: "Formative 2 · Q26 / Lect 3–4 p.3"
  },
  {
    id: "O3-Q3", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Summarize Saytzeff's rule in elimination reactions preparing alkenes:",
    options: [
      "The product with fewer alkyl substituents is major",
      "'Poor gets poorer': elimination gives the more substituted, more stable C=C as the major product",
      "Elimination always forms terminal alkenes exclusively",
      "Hydrogen is removed from the carbon with the most hydrogens"
    ],
    answer: 1,
    explanation: "Saytzeff's rule ('poor gets poorer'): H is eliminated from the β-carbon with FEWER hydrogens, yielding the more substituted, more stable alkene as major product.",
    slide: "Formative 2 · Q27 / Lect 3–4 p.3"
  },
  {
    id: "O3-Q4", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "According to Saytzeff's rule, arrange alkene double-bond stability in INCREASING order based on alkyl substitution:",
    options: [
      "Tetrasubstituted > Trisubstituted > Disubstituted > Monosubstituted",
      "Monosubstituted < Disubstituted < Trisubstituted < Tetrasubstituted",
      "No relation between stability and substitution",
      "All substitution levels have equal stability"
    ],
    answer: 1,
    explanation: "More alkyl groups attached to C=C = higher stability: R2C=CR2 (tetra) > R2C=CHR (tri) > RCH=CHR (di) > RCH=CH2 (mono) > CH2=CH2.",
    slide: "Formative 2 · Q32 / Lect 3–4 p.3"
  },
  {
    id: "O3-Q5", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the correct IUPAC name for CH3–CH=CH–CH2–CH(CH3)–CH3?",
    smiles: "CC=CCC(C)C",
    options: ["2-methyl-4-hexene", "5-methyl-2-hexene", "5-methyl-3-hexene", "2-methyl-5-hexene"],
    answer: 1,
    explanation: "The C=C double bond ALWAYS gets numbering priority over alkyl branches! Numbering from the left gives C=C position 2 → 5-methyl-2-hexene.",
    slide: "Formative 2 · Q29 / Lect 3–4 p.1"
  },
  {
    id: "O3-Q6", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What reagents and conditions are used for dehydrohalogenation (E2) of haloalkanes to form alkenes?",
    options: [
      "Conc. H2SO4 at 180°C",
      "Strong bases such as alcoholic KOH, alcoholic NaOH, or NaOEt/EtOH with heat",
      "Dilute HCl at room temperature",
      "Br2 in CCl4 in the dark"
    ],
    answer: 1,
    explanation: "Dehydrohalogenation uses strong base (alc. KOH / Δ) via 1-step E2. Alcohol dehydration uses conc. H2SO4 / 180°C via 3-step E1.",
    slide: "Formative 2 · Q30 / Lect 3–4 p.3"
  },
  {
    id: "O3-Q7", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "When 2-chlorobutane is treated with alcoholic KOH / heat, OR 2-butanol is heated with conc. H2SO4 at 180°C, what is the MAJOR alkene product?",
    options: ["1-butene", "2-butene", "2-methylpropene", "1,3-butadiene"],
    answer: 1,
    explanation: "By Saytzeff's rule, 2-butene (disubstituted) is the MAJOR product and 1-butene (monosubstituted) is the minor product.",
    slide: "Formative 2 · Q33 & Q34 / Lect 3–4 p.4"
  },
  {
    id: "O3-Q8", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the IUPAC name for a 6-membered ring containing a C=C double bond with a methyl group at C-3 relative to the double bond?",
    smiles: "CC1CCCC=C1",
    options: ["1-methylcyclohexene", "3-methylcyclohexene", "4-methylcyclohexene", "Methylcyclohexane"],
    answer: 1,
    explanation: "In cycloalkenes, the C=C carbons MUST be C-1 and C-2; number in the direction that gives the first substituent the lowest number → 3-methylcyclohexene.",
    slide: "Formative 2 · Q35 / Lect 3–4 p.2"
  },
  {
    id: "O3-Q9", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Which reagent converts propene (CH3–CH=CH2) into 1-bromopropane (anti-Markovnikov)?",
    options: ["HBr alone", "HBr / H2O2 (or ROOR)", "Br2 / CCl4", "NBS"],
    answer: 1,
    explanation: "HBr + H2O2 (or ROOR) follows the Kharasch effect (anti-Markovnikov) to give 1-bromopropane. HBr alone gives 2-bromopropane; NBS gives 3-bromopropene.",
    slide: "Formative 3 · Q1(1,8) / Revision p.4"
  },
  {
    id: "O3-Q10", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Compare stereochemistry of Cold KMnO4 vs Br2/CCl4 addition to cyclohexene:",
    smiles: "C1=CCCCC1",
    options: [
      "Both give syn-addition",
      "Both give anti-addition",
      "Cold KMnO4 gives syn-addition (cis-1,2-diol); Br2/CCl4 gives anti-addition (trans-1,2-dibromocyclohexane)",
      "Cold KMnO4 gives anti-addition; Br2/CCl4 gives syn-addition"
    ],
    answer: 2,
    explanation: "High-yield T/F favorite! Cold KMnO4 adds two −OH groups from the SAME side (syn-addition → vicinal diol). Br2/CCl4 adds two Br atoms from OPPOSITE sides (anti-addition) and decolorizes reddish-brown Br2.",
    slide: "Formative 3 · Q2(3,4) / Lect 3–4 p.8, 11"
  },
  {
    id: "O3-Q11", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which statement about allylic halogenation of propene is TRUE?",
    options: [
      "Cl2 reacts with propene in the dark to give 3-chloropropene",
      "NBS reacts with propene to replace the allylic H and give 3-bromopropene (CH2=CH–CH2Br)",
      "NBS adds across the C=C double bond to give 1,2-dibromopropane",
      "Allylic chlorination requires cold KMnO4"
    ],
    answer: 1,
    explanation: "NBS selectively substitutes the allylic H → 3-bromopropene. Allylic chlorination requires Cl2 at 500°C (NOT in the dark — in the dark Cl2 adds to C=C!).",
    slide: "Formative 3 · Q2(5,6) / Final Oral Q6(4)"
  },
  {
    id: "O3-Q12", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Ozonolysis of alkenes (O3 followed by Zn / H+ or acetic acid) is classified as:",
    options: [
      "Weak oxidation (breaks π-bond only to give a diol)",
      "Strong oxidation (cleaves both σ and π bonds of C=C to give aldehydes/ketones)",
      "Catalytic reduction",
      "Nucleophilic substitution"
    ],
    answer: 1,
    explanation: "Cold KMnO4 = weak oxidation (π-bond only → vicinal diol). Ozonolysis (O3, Zn/H+) = strong oxidation (breaks both σ and π → carbonyls).",
    slide: "Formative 3 · Q2(10) / Lect 3–4 p.11"
  },
  {
    id: "O3-Q13", lec: "org-3", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Arrange the following carbocations in DECREASING order of stability:",
    options: [
      "Methyl > 1° > 2° > 3°",
      "3° > 2° > 1° > Methyl",
      "2° > 3° > 1° > Methyl",
      "1° > 2° > 3° > Methyl"
    ],
    answer: 1,
    explanation: "More alkyl (+I) groups stabilize the positive charge: 3° carbocation (most stable) > 2° > 1° > CH3+ (least stable). This governs BOTH Markovnikov addition AND SN1/E1!",
    slide: "Training Lect 1–5 · Q5(9) / Lect 3–4 p.6"
  },
  {
    id: "O3-Q14", lec: "org-3", type: "org", pts: 3, isOfficial: true, examWeight: "Written Final",
    prompt: "GUARANTEED WRITTEN FINAL MECHANISM #1: Write the complete 3-step E1 mechanism for the dehydration of 2-butanol (CH3–CH2–CH(OH)–CH3) with conc. H2SO4 at 180°C.",
    smiles: "CCC(O)C",
    hint: "3 steps: (1) Protonation of −OH → oxonium ion; (2) Dehydration (−H2O) → 2° carbocation; (3) Deprotonation (−H+) via Saytzeff's rule → 2-butene (major) + 1-butene (minor).",
    steps: [
      { title: "Step 1 — Protonation (Oxonium Ion Formation)", math: "\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3 + \\text{H}^+\\text{HSO}_4^- \\longrightarrow \\text{CH}_3\\text{CH}_2\\text{CH(}\\overset{+}{\\text{O}}\\text{H}_2)\\text{CH}_3 + \\text{HSO}_4^-" },
      { title: "Step 2 — Dehydration (Slow / Rate-Limiting Loss of H2O → 2° Carbocation)", math: "\\text{CH}_3\\text{CH}_2\\text{CH(}\\overset{+}{\\text{O}}\\text{H}_2)\\text{CH}_3 \\xrightarrow{-\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{HCH}_3 \\text{ (2° carbocation)}" },
      { title: "Step 3 — Deprotonation (Saytzeff's Rule: Poor Gets Poorer)", math: "\\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{HCH}_3 \\xrightarrow{\\text{HSO}_4^- / -\\text{H}^+} \\underbrace{\\text{CH}_3\\text{CH=CHCH}_3}_{\\text{2-butene (MAJOR)}} + \\underbrace{\\text{CH}_3\\text{CH}_2\\text{CH=CH}_2}_{\\text{1-butene (minor)}} + \\text{H}_2\\text{SO}_4" }
    ],
    answerSmiles: [
      { smiles: "C/C=C/C", label: "2-butene (MAJOR)" },
      { smiles: "CCC=C", label: "1-butene (minor)" }
    ],
    finalAnswer: "\\text{Major: 2-butene (CH}_3\\text{CH=CHCH}_3\\text{) \\;|\\; Minor: 1-butene}",
    explanation: "In Recording 1, Prof. Bassem explicitly listed Dehydration of Alcohols (Mechanisms-1 p.1) as one of the 6 core Written Final mechanisms!",
    slide: "Mechanisms-1 p.1 · Formative 3 Q4(c)"
  },
  {
    id: "O3-Q15", lec: "org-3", type: "org", pts: 3, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "GUARANTEED WRITTEN FINAL MECHANISM #2: Write the complete 2-step electrophilic addition mechanism of propene (CH3–CH=CH2) + HBr (Markovnikov's rule).",
    smiles: "CC=C",
    hint: "Show BOTH possible carbocation pathways (2° carbocation formed vs 1° carbocation NOT formed), then attack by Br− on the 2° carbocation!",
    steps: [
      { title: "Step 1 — Electrophilic Attack of H+ (Compare Both Carbocations)", math: "\\text{CH}_3\\text{CH=CH}_2 + \\text{H}^+ \\longrightarrow \\underbrace{\\text{CH}_3\\overset{+}{\\text{C}}\\text{HCH}_3}_{\\text{2° carbocation (more stable — FORMED)}} \\quad \\text{vs.} \\quad \\underbrace{\\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{H}_2}_{\\text{1° carbocation (less stable — NOT formed)}}" },
      { title: "Step 2 — Nucleophilic Attack of Br− on the 2° Carbocation", math: "\\text{CH}_3\\overset{+}{\\text{C}}\\text{HCH}_3 + \\text{Br}^- \\longrightarrow \\text{CH}_3\\text{CH(Br)CH}_3 \\text{ (2-bromopropane)}" }
    ],
    answerSmiles: "CC(Br)C",
    finalAnswer: "\\text{2-bromopropane (CH}_3\\text{CH(Br)CH}_3\\text{)}",
    explanation: "Appears in Mechanisms-1 p.1, Formative 3 Q4(a), Training Lect 1–5 Q7, AND Final Oral Q4(1)! Always draw BOTH 2° (formed) and 1° (not formed) carbocations for full marks.",
    slide: "Mechanisms-1 p.1 · Final Oral Q4(1)"
  },
  {
    id: "O3-Q16", lec: "org-3", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Complete these 4 official alkene equations from Formative Assessment 3 & Training 1–5:\n(1) 2-methyl-1-pentene + HBr\n(2) 2-methyl-1-pentene + HBr / H2O2\n(3) 1-bromo-1-methylcyclohexane + alc. KOH / Δ\n(4) 2-butene + cold KMnO4",
    smiles: [
      { smiles: "CCCC(=C)C", label: "(1,2) 2-methyl-1-pentene" },
      { smiles: "CC1(Br)CCCCC1", label: "(3) 1-bromo-1-methylcyclohexane" },
      { smiles: "CC=CC", label: "(4) 2-butene" }
    ],
    hint: "(1) Markovnikov → 3° bromide; (2) Kharasch → 1° bromide; (3) Saytzeff puts C=C inside the ring (trisubstituted); (4) Cold KMnO4 → vicinal diol.",
    steps: [
      { title: "(1) Markovnikov addition", math: "\\text{2-methyl-1-pentene} + \\text{HBr} \\rightarrow \\textbf{2-bromo-2-methylpentane}" },
      { title: "(2) Anti-Markovnikov (Kharasch effect)", math: "\\text{2-methyl-1-pentene} + \\text{HBr/H}_2\\text{O}_2 \\rightarrow \\textbf{1-bromo-2-methylpentane}" },
      { title: "(3) E2 Elimination (Saytzeff)", math: "\\text{1-bromo-1-methylcyclohexane} + \\text{alc. KOH/}\\Delta \\rightarrow \\textbf{1-methylcyclohexene}\\text{ (major)}" },
      { title: "(4) Weak syn-oxidation", math: "\\text{CH}_3\\text{CH=CHCH}_3 + \\text{cold KMnO}_4 \\rightarrow \\textbf{2,3-butanediol}\\;(\\text{CH}_3\\text{CH(OH)CH(OH)CH}_3)" }
    ],
    answerSmiles: [
      { smiles: "CCCC(C)(C)Br", label: "(1) 2-bromo-2-methylpentane" },
      { smiles: "CCCC(C)CBr", label: "(2) 1-bromo-2-methylpentane" },
      { smiles: "CC1=CCCCC1", label: "(3) 1-methylcyclohexene" },
      { smiles: "CC(O)C(O)C", label: "(4) 2,3-butanediol" }
    ],
    finalAnswer: "\\text{(1) 2-bromo-2-methylpentane \\;|\\; (2) 1-bromo-2-methylpentane \\;|\\; (3) 1-methylcyclohexene \\;|\\; (4) 2,3-butanediol}",
    explanation: "In (3), eliminating H from the ring gives a trisubstituted endocyclic C=C (major), whereas removing H from the CH3 gives a less stable disubstituted exocyclic C=C (minor).",
    slide: "Formative 3 · Q3(3,4,6,7)"
  },
  {
    id: "O3-Q17", lec: "org-3", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Ozonolysis Forward & Reverse Drill (Official Training 1–5 & Formative 3):\n(1) 2-methyl-2-butene + O3 / Zn / H+ → ?\n(2) 2-pentene + O3 / Zn / AcOH → ?\n(3) Unknown alkene (B) + O3 / Zn / H+ → ethanal (CH3CHO) + methanal (HCHO). Identify (B).\n(4) Unknown alkene (C) + O3 / Zn / AcOH → 2 mol ethanal (CH3CHO). Identify (C).",
    smiles: [
      { smiles: "CC=C(C)C", label: "(1) 2-methyl-2-butene" },
      { smiles: "CCC=CC", label: "(2) 2-pentene" }
    ],
    hint: "Forward: slice right through the C=C and cap each half with =O. Reverse: erase the two =O oxygens and glue the two C= ends back together!",
    steps: [
      { title: "(1) 2-methyl-2-butene ozonolysis", math: "(\\text{CH}_3)_2\\text{C=CHCH}_3 \\xrightarrow{\\text{O}_3/\\text{Zn/H}^+} \\textbf{acetone }(\\text{CH}_3\\text{COCH}_3) + \\textbf{ethanal }(\\text{CH}_3\\text{CHO})" },
      { title: "(2) 2-pentene ozonolysis", math: "\\text{CH}_3\\text{CH=CHCH}_2\\text{CH}_3 \\xrightarrow{\\text{O}_3/\\text{Zn/AcOH}} \\textbf{ethanal }(\\text{CH}_3\\text{CHO}) + \\textbf{propanal }(\\text{CH}_3\\text{CH}_2\\text{CHO})" },
      { title: "(3) Reverse ozonolysis → Compound (B)", math: "\\text{CH}_3\\text{CH=O} + \\text{O=CH}_2 \\implies \\textbf{Propene }(\\text{CH}_3\\text{CH=CH}_2)" },
      { title: "(4) Reverse ozonolysis → Compound (C)", math: "\\text{CH}_3\\text{CH=O} + \\text{O=CHCH}_3 \\implies \\textbf{2-Butene }(\\text{CH}_3\\text{CH=CHCH}_3)" }
    ],
    answerSmiles: [
      { smiles: "CC(=O)C", label: "Acetone" },
      { smiles: "CC=C", label: "B = Propene" },
      { smiles: "CC=CC", label: "C = 2-Butene" }
    ],
    finalAnswer: "\\text{(1) Acetone + Ethanal \\;|\\; (2) Ethanal + Propanal \\;|\\; (3) Propene \\;|\\; (4) 2-Butene}",
    explanation: "Reverse ozonolysis is a favorite BUE exam puzzle — just remove both oxygens and double-bond the carbonyl carbons together!",
    slide: "Formative 3 Q3(8–10) & Training 1–5 Q3(2,3)"
  },
  {
    id: "O3-Q18", lec: "org-3", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Name these 3 alkenes/dienes from Training Sheet 1–5:",
    smiles: [
      { smiles: "C=CC(=CCC)C(C)C", label: "(1)" },
      { smiles: "C=CC(=C)C", label: "(2)" },
      { smiles: "CC(C)C1=CC=CCC1", label: "(3)" }
    ],
    hint: "For dienes, insert 'a' before -diene (hexadiene, butadiene, cyclohexadiene) and give both double bonds the lowest possible numbers.",
    steps: [
      { title: "(1) 6-carbon chain containing BOTH double bonds", math: "\\text{Double bonds at C-1 and C-3; isopropyl at C-3} \\Rightarrow \\textbf{3-isopropyl-1,3-hexadiene}" },
      { title: "(2) 4-carbon chain with two double bonds (isoprene)", math: "\\text{Double bonds at C-1 and C-3; methyl at C-2} \\Rightarrow \\textbf{2-methyl-1,3-butadiene}" },
      { title: "(3) Cyclic diene", math: "\\text{Number through both double bonds starting at isopropyl carbon} \\Rightarrow \\textbf{1-isopropyl-1,3-cyclohexadiene}" }
    ],
    finalAnswer: "\\text{(1) 3-isopropyl-1,3-hexadiene \\;|\\; (2) 2-methyl-1,3-butadiene \\;|\\; (3) 1-isopropyl-1,3-cyclohexadiene}",
    explanation: "Remember to add 'a' to the root prefix before -diene/-triene (buta-diene, hexa-diene).",
    slide: "Training Lect 1–5 · Q1(3,4) & Q2(4)"
  },
  {
    id: "O3-Q19", lec: "org-3", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Complete the hydration and catalytic reduction reactions:\n(1) Propene + H2O / conc. H2SO4 → ?\n(2) 1-Methylcyclohexene + H2O / H2SO4 → ?\n(3) Ethene + H2 / Ni → ?\n(4) Cyclohexene + Br2 / CCl4 → ?",
    smiles: [
      { smiles: "CC1=CCCCC1", label: "(2) 1-methylcyclohexene" },
      { smiles: "C1=CCCCC1", label: "(4) cyclohexene" }
    ],
    hint: "Acid-catalyzed hydration obeys Markovnikov's rule (OH goes to more substituted C); without acid catalyst, NO reaction occurs!",
    steps: [
      { title: "(1) Acid-catalyzed hydration of propene", math: "\\text{CH}_3\\text{CH=CH}_2 + \\text{H}_2\\text{O}/\\text{H}_2\\text{SO}_4 \\rightarrow \\textbf{2-propanol }(\\text{CH}_3\\text{CH(OH)CH}_3)" },
      { title: "(2) Acid-catalyzed hydration of 1-methylcyclohexene", math: "\\text{OH adds to 3° C-1 (Markovnikov)} \\rightarrow \\textbf{1-methylcyclohexanol}" },
      { title: "(3) Catalytic reduction", math: "\\text{CH}_2\\text{=CH}_2 + \\text{H}_2/\\text{Ni} \\rightarrow \\textbf{ethane }(\\text{CH}_3\\text{CH}_3)" },
      { title: "(4) Halogenation in CCl4 (anti-addition)", math: "\\text{Cyclohexene} + \\text{Br}_2/\\text{CCl}_4 \\rightarrow \\textbf{trans-1,2-dibromocyclohexane}" }
    ],
    answerSmiles: [
      { smiles: "CC(O)C", label: "(1) 2-propanol" },
      { smiles: "CC1(O)CCCCC1", label: "(2) 1-methylcyclohexanol" },
      { smiles: "BrC1CCCCC1Br", label: "(4) trans-1,2-dibromocyclohexane" }
    ],
    finalAnswer: "\\text{(1) 2-propanol \\;|\\; (2) 1-methylcyclohexanol \\;|\\; (3) ethane \\;|\\; (4) trans-1,2-dibromocyclohexane}",
    explanation: "Note from Lect 9–12 p.14: alkenes + H2O WITHOUT acid catalyst give NO reaction due to repulsion between π-electrons and oxygen lone pairs.",
    slide: "Lect 3–4 p.7–9 & Lect 9–12 p.14"
  },
  {
    id: "O3-Q20", lec: "org-3", type: "org", pts: 2, isOfficial: false, examWeight: "Written Final",
    prompt: "Complete the elimination reactions (Saytzeff major + minor):\n(1) 2-Pentanol + conc. H2SO4 / 180°C → ?\n(2) 1-Bromo-2-methylcyclohexane + alc. KOH / Δ → ?",
    smiles: [
      { smiles: "CCCC(O)C", label: "(1) 2-pentanol" },
      { smiles: "CC1CCCCC1Br", label: "(2) 1-bromo-2-methylcyclohexane" }
    ],
    hint: "Identify both β-carbons and remove H from the β-carbon with FEWER hydrogens for the major product.",
    steps: [
      { title: "(1) Dehydration of 2-pentanol", math: "\\text{Major: }\\textbf{2-pentene}\\;(\\text{CH}_3\\text{CH=CHCH}_2\\text{CH}_3) + \\text{Minor: 1-pentene}" },
      { title: "(2) Dehydrohalogenation of 1-bromo-2-methylcyclohexane", math: "\\text{C-2 has 1 H (poorer) vs C-6 has 2 H} \\Rightarrow \\text{Major: }\\textbf{1-methylcyclohexene} + \\text{Minor: 3-methylcyclohexene}" }
    ],
    answerSmiles: [
      { smiles: "CCC=CC", label: "(1) 2-pentene (major)" },
      { smiles: "CC1=CCCCC1", label: "(2) 1-methylcyclohexene (major)" }
    ],
    finalAnswer: "\\text{(1) 2-pentene (major) \\;|\\; (2) 1-methylcyclohexene (major)}",
    explanation: "Directly from Training Sheet 1–5 Q6(14,15)!",
    slide: "Training Lect 1–5 · Q6(14,15)"
  },

  // =========================================================================
  // UNIT 4 (org-4): LECTURES 5 & 6 — ALKYNES & HALOALKANES (SN1 vs SN2)
  // (Excludes cancelled naturally occurring alkynes p.1 & allyl halide p.9)
  // =========================================================================
  {
    id: "O4-Q1", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "What are the general molecular formula, bond angle, and bond composition of a carbon–carbon triple bond (C≡C) in alkynes?",
    smiles: "C#C",
    options: [
      "CnH2n, 120°, two σ bonds and one π bond",
      "CnH2n−2, 180° (linear), one strong σ bond and two weak π bonds",
      "CnH2n+2, 109.5°, three σ bonds",
      "CnH2n−2, 120°, one π bond and two σ bonds"
    ],
    answer: 1,
    explanation: "Watch the Training Sheet 1–5 T/F trap: alkynes have ONE σ bond and TWO π bonds (NOT one π and two σ!), linear 180°, CnH2n−2. Simplest alkyne = acetylene (HC≡CH).",
    slide: "Training Lect 1–5 · Q5(4) / Lect 5–6 p.1–2"
  },
  {
    id: "O4-Q2", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which statement about the acidity of terminal alkynes (R–C≡C–H) is TRUE?",
    options: [
      "Terminal alkenes have acidic protons just like terminal alkynes",
      "Sodium hydroxide (NaOH) is strong enough to deprotonate acetylene",
      "Terminal alkynes have acidic protons removed by strong bases like NaNH2 / liquid NH3 because the resulting sp-carbon carbanion has high s-character (50%) and stabilizes the negative charge close to the nucleus",
      "Internal alkynes (CH3–C≡C–CH3) are more acidic than terminal alkynes"
    ],
    answer: 2,
    explanation: "Oral Exam favorite (Final Oral Q9)! Terminal alkynes (HC≡CH, RC≡CH) react with NaNH2/liq. NH3 (NOT NaOH) to form stable acetylide anions. Higher % s-character (50% in sp vs 33% in sp2 vs 25% in sp3) → shorter orbital → tighter nuclear attraction stabilizes the negative charge.",
    slide: "Final Oral Q6(14) & Q9 / Lect 5–6 p.2–3"
  },
  {
    id: "O4-Q3", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "How do Lindlar's catalyst (H2 / Pd-CaCO3 or Pd-BaSO4) and Sodium in liquid ammonia (Na / liq. NH3) differ when reducing 2-butyne?",
    smiles: "CC#CC",
    options: [
      "Lindlar gives trans-2-butene; Na/NH3 gives cis-2-butene",
      "Lindlar gives cis-2-butene; Na/NH3 gives trans-2-butene",
      "Both give butane (complete reduction)",
      "Both give cis-2-butene"
    ],
    answer: 1,
    explanation: "Guaranteed conversion! H2 / Lindlar (Pd-CaCO3 or Pd-BaSO4) → cis-alkene (syn); Na / liq. NH3 → trans-alkene (anti); 2 H2 / Ni or Pd → alkane!",
    slide: "Revision p.4–5 Q9 / Training Lect 1–5 Q5(8)"
  },
  {
    id: "O4-Q4", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Addition of 2 moles of HBr to 1-butyne (HC≡C–CH2CH3) follows Markovnikov's rule to give:",
    smiles: "CCC#C",
    options: [
      "1,2-dibromobutane (vicinal dihalide)",
      "2,2-dibromobutane (geminal dihalide)",
      "1,1-dibromobutane",
      "1-bromobutane"
    ],
    answer: 1,
    explanation: "Alkynes consume 2 moles of HX (Markovnikov both times) → geminal dihalide (both Br on the SAME carbon, C-2 → 2,2-dibromobutane). Alkynes + 2 mol Br2 → tetrabromoalkane.",
    slide: "Lect 5–6 p.4 / Imp. Reagents #5(3)"
  },
  {
    id: "O4-Q5", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Which reagents convert an alcohol (ROH) into an alkyl chloride (RCl)?",
    options: [
      "alc. KOH / heat",
      "SOCl2 (thionyl chloride), PCl5, or PCl3",
      "NaNH2 / liquid NH3",
      "Cold KMnO4"
    ],
    answer: 1,
    explanation: "ROH + SOCl2 → RCl + SO2 + HCl; ROH + PCl5 → RCl + POCl3 + HCl; ROH + PCl3 → RCl. Also ROH + HX (reactivity order: HI > HBr > HCl > HF).",
    slide: "Lect 5–6 p.7 / Imp. Reagents #12"
  },
  {
    id: "O4-Q6", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which statement accurately compares SN2 and SN1 reactions of aliphatic alkyl halides?",
    options: [
      "SN2 is 2 steps with a carbocation; 3° alkyl halides react fastest",
      "SN2 is 1-step bimolecular backside attack (1° > 2° > 3°), favored by polar aprotic solvents (acetone, DMF); SN1 is 2-step unimolecular via carbocation (3° > 2° > 1°), favored by polar protic solvents (water, alcohol)",
      "SN1 rate depends on BOTH haloalkane and nucleophile concentrations",
      "Alkyl fluorides react faster than alkyl iodides in SN reactions"
    ],
    answer: 1,
    explanation: "Leaving group reactivity: R–I > R–Br > R–Cl > R–F (I is largest → longest, weakest C–I bond). SN2 = 1° fastest, 1 step, transition state, acetone/DMF. SN1 = 3° fastest, 2 steps, carbocation, water/alcohol.",
    slide: "Lect 5–6 p.7–8 / Final Oral Q6(2,3,11)"
  },
  {
    id: "O4-Q7", lec: "org-4", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Which halide leaving group reacts FASTEST in nucleophilic substitution (SN1 or SN2), and why?",
    options: [
      "R–F, because fluorine is the most electronegative atom",
      "R–I, because iodine is the largest halogen, making the C–I bond longest, weakest, and easiest to break",
      "R–Cl, because chlorine is most reactive",
      "All halogens react at the same rate"
    ],
    answer: 1,
    explanation: "Order of reactivity: I > Br > Cl > F. Large atomic size of I → long, weak C–I bond → lowest dissociation energy.",
    slide: "Lect 5–6 p.8"
  },
  {
    id: "O4-Q8", lec: "org-4", type: "match", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Match each alkyne reagent with its exact chemical outcome:",
    pairs: [
      { term: "H2 / Lindlar catalyst (Pd/CaCO3)", match: "Reduces internal alkyne to cis-alkene" },
      { term: "Na / liquid NH3", match: "Reduces internal alkyne to trans-alkene" },
      { term: "NaNH2 / liquid NH3 (2 mol) on vic-dibromide", match: "Eliminates 2 HBr to form an alkyne" }
    ],
    distractors: ["Gives geminal dihalide", "Oxidizes to carboxylic acid"],
    explanation: "Don't confuse Na/liq. NH3 (dissolving metal reduction → trans-alkene) with NaNH2/liq. NH3 (strong base → acetylide salt OR double dehydrohalogenation → alkyne)!",
    slide: "Imp. Reagents #7, #10, #11"
  },
  {
    id: "O4-Q9", lec: "org-4", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Official Oral Q2: Classify each alkyl chloride below as 1°, 2°, or 3°, then arrange them in DECREASING order of reactivity toward SN2 reaction:",
    smiles: [
      { smiles: "CCC(C)Cl", label: "(A) 2-chlorobutane" },
      { smiles: "CCC(C)(C)Cl", label: "(B) 2-chloro-2-methylbutane" },
      { smiles: "CCCCl", label: "(C) 1-chloropropane" }
    ],
    hint: "Count how many carbons are attached to the carbon bearing Cl. SN2 requires backside attack (less bulky = faster!).",
    steps: [
      { title: "Classify each alkyl halide", math: "\\text{(A) 2-chlorobutane} = 2^\\circ \\quad|\\quad \\text{(B) 2-chloro-2-methylbutane} = 3^\\circ \\quad|\\quad \\text{(C) 1-chloropropane} = 1^\\circ" },
      { title: "Rank in decreasing SN2 reactivity (least steric hindrance first)", math: "\\textbf{1° (C)} > \\textbf{2° (A)} > \\textbf{3° (B)}" }
    ],
    finalAnswer: "\\text{(C) 1°} > \\text{(A) 2°} > \\text{(B) 3° (fastest to slowest in S}_\\text{N}\\text{2)}",
    explanation: "Prof. Bassem highlighted this exact question in Recording 2 as one of the signature Oral Exam sheet questions!",
    slide: "Final Oral Training · Q2"
  },
  {
    id: "O4-Q10", lec: "org-4", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Complete these official alkyne synthesis & reaction equations:\n(1) 1-Butene → 1-Butyne (2 steps)\n(2) Sodium acetylide (HC≡C−Na+) + CH3Cl → ?\n(3) Propyne + NaNH2/liq. NH3, then + CH3Br → ?\n(4) 2-Pentyne + H2 / Lindlar catalyst → ?",
    smiles: [
      { smiles: "CCC=C", label: "(1) 1-butene" },
      { smiles: "CCC#CC", label: "(4) 2-pentyne" }
    ],
    hint: "Alkene → Alkyne always uses (1) Br2/CCl4 then (2) 2 NaNH2/liq. NH3. Terminal alkyne elongation uses NaNH2/liq. NH3 + 1° RX.",
    steps: [
      { title: "(1) 1-Butene → 1-Butyne", math: "\\text{CH}_2\\text{=CHCH}_2\\text{CH}_3 \\xrightarrow{\\text{Br}_2/\\text{CCl}_4} \\text{CH}_2\\text{(Br)CH(Br)CH}_2\\text{CH}_3 \\xrightarrow{2\\text{ NaNH}_2/\\text{liq. NH}_3} \\textbf{HC}\\equiv\\textbf{CCH}_2\\text{CH}_3" },
      { title: "(2) Sodium acetylide + CH3Cl", math: "\\text{HC}\\equiv\\text{C}^-\\text{Na}^+ + \\text{CH}_3\\text{Cl} \\rightarrow \\textbf{CH}_3\\text{C}\\equiv\\text{CH (propyne)} + \\text{NaCl}" },
      { title: "(3) Propyne → 2-Butyne", math: "\\text{CH}_3\\text{C}\\equiv\\text{CH} \\xrightarrow{\\text{NaNH}_2/\\text{NH}_3} \\text{CH}_3\\text{C}\\equiv\\text{C}^-\\text{Na}^+ \\xrightarrow{\\text{CH}_3\\text{Br}} \\textbf{CH}_3\\text{C}\\equiv\\textbf{CCH}_3\\text{ (2-butyne)} + \\text{NaBr}" },
      { title: "(4) 2-Pentyne + H2/Lindlar", math: "\\text{CH}_3\\text{C}\\equiv\\text{CCH}_2\\text{CH}_3 \\xrightarrow{\\text{H}_2/\\text{Lindlar}} \\textbf{cis-2-pentene}" }
    ],
    answerSmiles: [
      { smiles: "CCC#C", label: "(1) 1-butyne" },
      { smiles: "CC#C", label: "(2) propyne" },
      { smiles: "CC#CC", label: "(3) 2-butyne" },
      { smiles: "CC/C=C\\C", label: "(4) cis-2-pentene" }
    ],
    finalAnswer: "\\text{(1) 1-butyne \\;|\\; (2) propyne \\;|\\; (3) 2-butyne \\;|\\; (4) cis-2-pentene}",
    explanation: "Notice (2) is Revision Q7, (3) is Lect 5–6 p.3 + Training 1–5 Q6(8), and (4) is Training 1–5 Q6(13)!",
    slide: "Lect 5–6 p.3 & Training Lect 1–5 Q6"
  },
  {
    id: "O4-Q11", lec: "org-4", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Name & Draw Alkynes (Official Training 1–5 & Final Oral):\nWrite IUPAC names for (A) & (B), and draw (C) 4-methyl-2-pentyne & (D) 5-methoxy-2-hexyne:",
    smiles: [
      { smiles: "C#CC(C)C", label: "(A)" },
      { smiles: "C#CC1CC1", label: "(B)" }
    ],
    hint: "Give the C≡C triple bond the lowest possible locant. Methoxy is −OCH3.",
    steps: [
      { title: "(A) 4-carbon chain with triple bond at C-1 and methyl at C-3", math: "\\textbf{3-methyl-1-butyne}" },
      { title: "(B) Ethyne bearing a cyclopropyl ring at C-1", math: "\\textbf{1-cyclopropylethyne}" },
      { title: "(C) 4-methyl-2-pentyne & (D) 5-methoxy-2-hexyne", math: "\\text{(C) }\\text{CH}_3\\text{C}\\equiv\\text{CCH(CH}_3)_2 \\quad|\\quad \\text{(D) }\\text{CH}_3\\text{C}\\equiv\\text{CCH}_2\\text{CH(OCH}_3)\\text{CH}_3" }
    ],
    answerSmiles: [
      { smiles: "CC#CC(C)C", label: "(C) 4-methyl-2-pentyne" },
      { smiles: "CC#CCC(C)OC", label: "(D) 5-methoxy-2-hexyne" }
    ],
    finalAnswer: "\\text{(A) 3-methyl-1-butyne \\;|\\; (B) 1-cyclopropylethyne \\;|\\; See structures (C) \\& (D)}",
    explanation: "C≡C gets numbering priority over alkyl and alkoxy (−OCH3) substituents.",
    slide: "Training 1–5 Q1(5,6) & Final Oral Q1(14,16)"
  },
  {
    id: "O4-Q12", lec: "org-4", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Complete the nucleophilic substitution equations & identify SN1 vs SN2:\n(1) CH3Cl + NaOH → ? (SN1 or SN2?)\n(2) CH3Cl + KCN → ?\n(3) (CH3)3C–Br + H2O (polar solvent) → ? (SN1 or SN2?)\n(4) CH3CH2OH + PCl5 → ?",
    hint: "Methyl / 1° halides react via 1-step SN2; 3° halides in polar protic solvents react via 2-step SN1.",
    steps: [
      { title: "(1) Methyl chloride + NaOH", math: "\\text{CH}_3\\text{Cl} + \\text{NaOH} \\xrightarrow{\\textbf{S}_\\text{N}\\textbf{2}} \\textbf{CH}_3\\text{OH} + \\text{NaCl}" },
      { title: "(2) Methyl chloride + KCN", math: "\\text{CH}_3\\text{Cl} + \\text{KCN} \\xrightarrow{\\text{S}_\\text{N}2} \\textbf{CH}_3\\text{CN} + \\text{KCl}" },
      { title: "(3) tert-Butyl bromide + H2O", math: "(\\text{CH}_3)_3\\text{CBr} + \\text{H}_2\\text{O} \\xrightarrow{\\textbf{S}_\\text{N}\\textbf{1}} (\\text{CH}_3)_3\\text{COH} + \\text{HBr}" },
      { title: "(4) Ethanol + PCl5", math: "\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{PCl}_5 \\rightarrow \\textbf{CH}_3\\text{CH}_2\\text{Cl} + \\text{POCl}_3 + \\text{HCl}" }
    ],
    finalAnswer: "\\text{(1) CH}_3\\text{OH (S}_\\text{N}\\text{2) \\;|\\; (2) CH}_3\\text{CN \\;|\\; (3) (CH}_3)_3\\text{COH (S}_\\text{N}\\text{1) \\;|\\; (4) CH}_3\\text{CH}_2\\text{Cl}",
    explanation: "Reactions (1) and (2) appear verbatim in Final Oral Q5(2,8)!",
    slide: "Final Oral Q5(2,8) & Lect 5–6 p.7–8"
  },
  {
    id: "O4-Q13", lec: "org-4", type: "org", pts: 3, isOfficial: true, examWeight: "Oral Exam",
    prompt: "ORAL MECHANISM DRILL: Explain and write the key differences & steps of SN2 (1° RX + OH−) vs SN1 (3° RX + Nu−).",
    hint: "Remember: Prof. Bassem said in Recording 2 that SN1 & SN2 mechanisms can be asked in the Oral Exam!",
    steps: [
      { title: "SN2 — Bimolecular (1 Step, 1° Haloalkane)", math: "\\text{Rate} = k[\\text{RX}][\\text{Nu}^-] \\quad|\\quad \\text{HO}^- \\text{ attacks backside} \\rightarrow [\\text{HO}\\cdots\\text{CH}_3\\cdots\\text{Cl}]^\\ddagger \\text{ (TS)} \\rightarrow \\text{CH}_3\\text{OH} + \\text{Cl}^-" },
      { title: "SN1 — Unimolecular (2 Steps, 3° Haloalkane in Polar Protic Solvent)", math: "\\text{Step 1 (slow): } (\\text{CH}_3)_3\\text{C–Br} \\rightarrow (\\text{CH}_3)_3\\text{C}^+ + \\text{Br}^- \\quad|\\quad \\text{Step 2 (fast): } (\\text{CH}_3)_3\\text{C}^+ + \\text{Nu}^- \\rightarrow (\\text{CH}_3)_3\\text{C–Nu}" },
      { title: "Key Comparison Summary", math: "\\text{SN2: } 1^\\circ > 2^\\circ > 3^\\circ,\\; \\text{acetone/DMF} \\quad|\\quad \\text{SN1: } 3^\\circ > 2^\\circ > 1^\\circ,\\; \\text{H}_2\\text{O/ROH}" }
    ],
    finalAnswer: "\\text{SN2 = 1-step backside TS (1°); SN1 = 2-step carbocation (3°)}",
    explanation: "Watch the 2 official University of Surrey animations Prof. Bassem uploaded (in Organic Videos → Lectures 5 & 6) to visualize both mechanisms in 3D!",
    slide: "Lect 5–6 p.7–8 & SN1/SN2 Animation"
  },

  // =========================================================================
  // UNIT 5 (org-5): LECTURES 7 & 8 — AROMATICITY, BENZENE SE & NAMING
  // (Excludes cancelled annulenes p.5, sulfonation mech p.8, FC limitations p.10,
  //  and polysubstituted benzene p.13)
  // =========================================================================
  {
    id: "O5-Q1", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Why does Kekulé's 1,3,5-cyclohexatriene proposal FAIL to explain benzene's structure?",
    smiles: "c1ccccc1",
    options: [
      "It predicts benzene has 8 carbons",
      "It fails to explain benzene's high stability (resonance energy), why benzene reacts by substitution instead of addition, and why all 6 C–C bond lengths are equal (1.40 Å, intermediate between 1.46 Å single and 1.34 Å double)",
      "It predicts benzene is non-planar",
      "It fails to give molecular formula C6H6"
    ],
    answer: 1,
    explanation: "All 6 C–C bonds in benzene are equal (1.40 Å) because the 6 π electrons are completely delocalized across all 6 perpendicular p-orbitals above and below the planar sp2 ring.",
    slide: "Lect 7–8 p.1–2"
  },
  {
    id: "O5-Q2", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "What are the 4 requirements for a compound to be classified as AROMATIC?",
    options: [
      "Cyclic, non-planar, saturated, and 4n π electrons",
      "Cyclic, planar, fully conjugated (all ring atoms sp2), and obeys Hückel's rule (4n + 2 π electrons, n = 0, 1, 2…)",
      "Open-chain, planar, and 6 π electrons",
      "Any compound containing a double bond and 4n π electrons"
    ],
    answer: 1,
    explanation: "Check conditions 1–3 FIRST! If ANY of (1) cyclic, (2) planar, or (3) fully conjugated fails → NON-AROMATIC. Only if 1–3 ALL pass do you apply Hückel: 4n+2 (2, 6, 10, 14…) = AROMATIC; 4n (4, 8, 12…) = ANTI-AROMATIC!",
    slide: "Lect 7–8 p.3 / aromaticity.pdf"
  },
  {
    id: "O5-Q3", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Why is Cyclooctatetraene (C8H8) classified as NON-AROMATIC rather than anti-aromatic, and how does it react with Br2?",
    svgType: "cot_tub",
    options: [
      "It is aromatic with 8 π electrons and reacts by substitution",
      "It is NOT planar (adopts a tub shape), so it is non-aromatic and behaves like a normal alkene — adding Br2 and oxidizing easily with KMnO4",
      "It is anti-aromatic and cannot be isolated",
      "It contains an sp3 carbon"
    ],
    answer: 1,
    explanation: "HUGE exam favorite (Lect 7–8 p.5, Training Lect 7 Q2, Final Oral Q4#7)! Even though C8H8 has 8 π electrons, it twists out of planarity (tub-shaped) to avoid anti-aromaticity → Non-aromatic → reacts by electrophilic addition!",
    slide: "Lect 7–8 p.5 · Training Lect 7 Q1(iii) & Q2"
  },
  {
    id: "O5-Q4", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Compare Cyclopentadienyl anion (C5H5−) vs Cyclopentadienyl cation (C5H5+) vs Cyclopentadiene:",
    options: [
      "C5H5− is anti-aromatic; C5H5+ is aromatic; cyclopentadiene is aromatic",
      "C5H5− is AROMATIC (6 πe, n=1, very stable); C5H5+ is ANTI-AROMATIC (4 πe, n=1/2, unstable); cyclopentadiene is NON-AROMATIC (one sp3 CH2 carbon)",
      "All three are aromatic",
      "All three are non-aromatic"
    ],
    answer: 1,
    explanation: "Appears in Training Lect 7 Q3, aromaticity.pdf #3, AND Final Oral Q4(1,5,9) + Q6(15)! C5H5− has 6 πe (aromatic, more stable) while C5H5+ has 4 πe (anti-aromatic, unstable).",
    slide: "Lect 7–8 p.4 · Training Lect 7 Q3 · Final Oral Q6(15)"
  },
  {
    id: "O5-Q5", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Why is benzene LESS reactive toward electrophiles than an alkene, and why does it undergo substitution (SE) instead of addition?",
    options: [
      "Benzene has no π electrons",
      "Addition of an electrophile to benzene disrupts aromaticity to form a less stable σ-complex carbocation (high activation energy); fast deprotonation then restores aromaticity (substitution)",
      "Benzene is anti-aromatic",
      "Electrophiles cannot approach a planar ring"
    ],
    answer: 1,
    explanation: "Step 2 (addition of E+ to form σ-complex, losing aromaticity) is slow / rate-limiting; Step 3 (deprotonation) is fast because it regenerates the stable aromatic ring!",
    slide: "Lect 7–8 p.6"
  },
  {
    id: "O5-Q6", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "In the Sulfonation of benzene (fuming H2SO4), what are the active electrophile and the product? (Mechanism cancelled — reagent & product IN EXAM!)",
    options: [
      "Electrophile: HSO4− | Product: Nitrobenzene",
      "Electrophile: SO3 gas | Product: Benzenesulfonic acid (C6H5SO3H, reversible)",
      "Electrophile: SO2 | Product: Phenol",
      "Electrophile: H3O+ | Product: Benzoic acid"
    ],
    answer: 1,
    explanation: "CamScanner Page 2 explicitly notes: Sulfonation MECHANISM is cancelled, 'But reagent and product are in the Exam'! Reagent = fuming H2SO4, Electrophile = SO3 gas, Product = benzenesulfonic acid (reversible).",
    slide: "Lect 7–8 p.7–8 / Imp. Reagents #13"
  },
  {
    id: "O5-Q7", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What are the reagent and active electrophile in Nitration of benzene?",
    options: [
      "HNO3 alone; electrophile NO3−",
      "Mixture of conc. HNO3 + conc. H2SO4; electrophile nitronium cation (NO2+)",
      "NaNO2 / HCl; electrophile NO+",
      "NH3 / AlCl3; electrophile NH2+"
    ],
    answer: 1,
    explanation: "HNO3 + H2SO4 → NO2+ (nitronium cation) + HSO4− + H2O → gives nitrobenzene.",
    slide: "Lect 7–8 p.7 / Imp. Reagents #13"
  },
  {
    id: "O5-Q8", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "To convert Benzene into Acetophenone (Ph–COCH3) via Friedel-Crafts acylation, which reagent + catalyst MUST be used?",
    options: [
      "CH3COCl alone (no catalyst needed)",
      "CH3COCl + AlCl3 (Lewis acid) → electrophile acylium cation (CH3C+=O)",
      "CH3Cl + FeBr3",
      "CH3COOH + NaOH"
    ],
    answer: 1,
    explanation: "Prof. Bassem specifically reminded students in Recording 1: NEVER forget the Lewis acid AlCl3 in Friedel-Crafts Alkylation (RCl/AlCl3) and Acylation (RCOCl/AlCl3)!",
    slide: "Lect 7–8 p.11 / Revision p.5 Q8"
  },
  {
    id: "O5-Q9", lec: "org-5", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "In ¹H NMR spectroscopy, aromatic ring hydrogens appear at which chemical shift (δ) compared to alkene hydrogens?",
    options: [
      "Aromatic H: 1–2 δ | Alkene H: 9–10 δ",
      "Aromatic H: 6.5–9 δ | Alkene H: 5–6 δ",
      "Aromatic H: 5–6 δ | Alkene H: 6.5–9 δ",
      "Both appear at 0–1 δ"
    ],
    answer: 1,
    explanation: "From Lect 7–8 p.3 (Properties of Aromaticity): aromatic ring protons resonate downfield at 6.5–9 δ vs alkenes at 5–6 δ.",
    slide: "Lect 7–8 p.3"
  },
  {
    id: "O5-Q10", lec: "org-5", type: "match", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "MASTER TABLE DRILL (Prof. Bassem: 'Very Important for MCQ, Complete & Conversion!'): Match each Benzene SE reaction with its exact electrophile:",
    pairs: [
      { term: "Nitration (HNO3 / H2SO4)", match: "Nitronium cation (NO2+)" },
      { term: "Sulfonation (fuming H2SO4)", match: "Sulfur trioxide gas (SO3)" },
      { term: "Friedel-Crafts Acylation (CH3COCl / AlCl3)", match: "Acylium cation (CH3C+=O)" }
    ],
    distractors: ["Alkyl carbocation (R+)", "Hydride ion (H−)"],
    explanation: "Know all 5 rows of Imp. Reagents #13 table cold: Nitration (NO2+), Sulfonation (SO3), Halogenation (Cl+ or Br+), FC Alkylation (R+), FC Acylation (RCO+).",
    slide: "Imp. Reagents #13 / Lect 7–8 p.7–11"
  },
  {
    id: "O5-Q11", lec: "org-5", type: "org", pts: 3, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "GUARANTEED AROMATICITY DRILL (Written Final + Oral): Classify each ring as Aromatic, Anti-Aromatic, or Non-Aromatic and justify using the 4 rules (cyclic, planar, conjugated, Hückel 4n+2):\n(1) Cyclopropenyl cation (C3H3+)\n(2) Cyclobutadiene (C4H4)\n(3) Tropylium cation (C7H7+)\n(4) Cycloheptatrienyl anion (C7H7−)\n(5) Cyclobutadienyl dication (C4H4^2+)",
    svgType: "aromaticity_set1",
    hint: "Count π electrons (each C=C = 2 πe, lone pair on carbanion = 2 πe, empty p-orbital on carbocation = 0 πe). Solve 4n+2 = πe: integer n → Aromatic; half-integer n → Anti-aromatic!",
    steps: [
      { title: "(1) Cyclopropenyl cation (C3H3+)", math: "\\text{Cyclic, planar, fully conjugated, } 2\\,\\pi e = 4n+2 \\Rightarrow n = 0 \\;\\textbf{(AROMATIC)}" },
      { title: "(2) Cyclobutadiene (C4H4)", math: "\\text{Cyclic, planar, fully conjugated, } 4\\,\\pi e = 4n+2 \\Rightarrow n = \\tfrac{1}{2} \\;\\textbf{(ANTI-AROMATIC — unstable)}" },
      { title: "(3) Tropylium cation (C7H7+)", math: "\\text{Cyclic, planar, fully conjugated, } 6\\,\\pi e = 4n+2 \\Rightarrow n = 1 \\;\\textbf{(AROMATIC)}" },
      { title: "(4) Cycloheptatrienyl anion (C7H7−)", math: "\\text{Cyclic, planar, fully conjugated, } 8\\,\\pi e = 4n+2 \\Rightarrow n = \\tfrac{3}{2} \\;\\textbf{(ANTI-AROMATIC)}" },
      { title: "(5) Cyclobutadienyl dication (C4H4^{2+})", math: "\\text{Cyclic, planar, fully conjugated, } 2\\,\\pi e = 4n+2 \\Rightarrow n = 0 \\;\\textbf{(AROMATIC)}" }
    ],
    finalAnswer: "\\text{(1) Aromatic \\;|\\; (2) Anti-aromatic \\;|\\; (3) Aromatic \\;|\\; (4) Anti-aromatic \\;|\\; (5) Aromatic}",
    explanation: "In Recording 2, Prof. Bassem said: 'Almost EVERY student gets an Aromaticity question in the Oral Exam AND it is guaranteed in the Written Final!'",
    slide: "aromaticity.pdf · Final Oral Q4 · Training Lect 7"
  },
  {
    id: "O5-Q12", lec: "org-5", type: "org", pts: 3, isOfficial: true, examWeight: "Written Final",
    prompt: "GUARANTEED WRITTEN FINAL MECHANISM #3: Write the complete 3-step mechanism for the Nitration of Benzene (Benzene + HNO3 / H2SO4 → Nitrobenzene).",
    smiles: "c1ccccc1",
    hint: "3 steps: (1) Formation of NO2+ electrophile; (2) Slow electrophilic attack → resonance-stabilized σ-complex (3 resonance forms); (3) Fast deprotonation by HSO4− → nitrobenzene + H2SO4.",
    steps: [
      { title: "Step 1 — Formation of Electrophile (Nitronium Cation NO2+)", math: "\\text{HO–NO}_2 + \\text{H}^+\\text{HSO}_4^- \\longrightarrow \\text{H}_2\\overset{+}{\\text{O}}\\text{–NO}_2 + \\text{HSO}_4^- \\longrightarrow \\textbf{NO}_2^+ + \\text{H}_2\\text{O} + \\text{HSO}_4^-" },
      { title: "Step 2 — Electrophilic Attack (Slow / Rate-Limiting → σ-Complex Resonance Hybrid)", math: "\\text{C}_6\\text{H}_6 + \\text{NO}_2^+ \\xrightarrow{\\text{slow}} [\\text{C}_6\\text{H}_6\\text{NO}_2]^+ \\;(\\text{3 resonance structures with + charge at ortho, para, ortho})" },
      { title: "Step 3 — Fast Deprotonation (Regenerates Aromaticity & Catalyst)", math: "[\\text{C}_6\\text{H}_6\\text{NO}_2]^+ + \\text{HSO}_4^- \\xrightarrow{\\text{fast}} \\textbf{C}_6\\text{H}_5\\text{NO}_2 \\text{ (nitrobenzene)} + \\text{H}_2\\text{SO}_4" }
    ],
    answerSmiles: "[O-][N+](=O)c1ccccc1",
    finalAnswer: "\\text{Nitrobenzene }(\\text{C}_6\\text{H}_5\\text{NO}_2) + \\text{H}_2\\text{O}",
    explanation: "In Mechanisms-1 p.2, always draw the 3 resonance forms (or delocalized U-shaped σ-complex hybrid) in Step 2 for full marks!",
    slide: "Mechanisms-1 p.2 · Lect 7–8 p.7"
  },
  {
    id: "O5-Q13", lec: "org-5", type: "org", pts: 3, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "GUARANTEED WRITTEN FINAL MECHANISM #4: Write the complete 3-step mechanism for the Bromination (or Chlorination) of Benzene (Benzene + Br2 / FeBr3).",
    smiles: "c1ccccc1",
    hint: "Step 1 generates Br+ + FeBr4− (or Cl+ + FeCl4−); Step 2 adds Br+ to form σ-complex; Step 3 FeBr4− removes H+ → Bromobenzene + HBr + FeBr3.",
    steps: [
      { title: "Step 1 — Formation of Electrophile (Bromonium Cation Br+)", math: "\\text{Br–Br} + \\text{FeBr}_3 \\rightleftharpoons \\text{Br–}\\overset{+}{\\text{Br}}\\text{–}\\overset{-}{\\text{Fe}}\\text{Br}_3 \\longrightarrow \\textbf{Br}^+ + \\text{FeBr}_4^-" },
      { title: "Step 2 — Slow Addition of Br+ to Benzene (σ-Complex)", math: "\\text{C}_6\\text{H}_6 + \\text{Br}^+ \\xrightarrow{\\text{slow}} [\\text{C}_6\\text{H}_6\\text{Br}]^+ \\;(\\text{3 resonance forms})" },
      { title: "Step 3 — Fast Deprotonation by FeBr4−", math: "[\\text{C}_6\\text{H}_6\\text{Br}]^+ + \\text{FeBr}_4^- \\xrightarrow{\\text{fast}} \\textbf{C}_6\\text{H}_5\\text{Br (bromobenzene)} + \\text{HBr} + \\text{FeBr}_3" }
    ],
    answerSmiles: "Brc1ccccc1",
    finalAnswer: "\\text{Bromobenzene }(\\text{C}_6\\text{H}_5\\text{Br}) + \\text{HBr} \\;\\text{(catalyst FeBr}_3\\text{ regenerated)}",
    explanation: "Also appears in Final Oral Q4(3) and Q5(7) (with Cl2/FeCl3 → chlorobenzene)!",
    slide: "Mechanisms-1 p.2 · Final Oral Q4(3)"
  },
  {
    id: "O5-Q14", lec: "org-5", type: "org", pts: 3, isOfficial: true, examWeight: "Written Final",
    prompt: "GUARANTEED WRITTEN FINAL MECHANISMS #5 & #6: Write the 3-step mechanisms for (A) Friedel-Crafts Alkylation (Benzene + CH3Cl / AlCl3) and (B) Friedel-Crafts Acylation (Benzene + CH3COCl / AlCl3).",
    smiles: "c1ccccc1",
    hint: "Alkylation electrophile = CH3+ (+ AlCl4−) → Toluene. Acylation electrophile = acylium cation CH3–C+=O ↔ CH3–C≡O+ (+ AlCl4−) → Acetophenone.",
    steps: [
      { title: "(A) FC Alkylation — Step 1 (Electrophile)", math: "\\text{CH}_3\\text{Cl} + \\text{AlCl}_3 \\longrightarrow \\textbf{CH}_3^+ + \\text{AlCl}_4^-" },
      { title: "(A) FC Alkylation — Steps 2 & 3 (σ-Complex → Toluene)", math: "\\text{C}_6\\text{H}_6 + \\text{CH}_3^+ \\xrightarrow{\\text{slow}} [\\text{C}_6\\text{H}_6\\text{CH}_3]^+ \\xrightarrow{\\text{AlCl}_4^-\\;\\text{(fast)}} \\textbf{C}_6\\text{H}_5\\text{CH}_3\\text{ (toluene)} + \\text{HCl} + \\text{AlCl}_3" },
      { title: "(B) FC Acylation — Step 1 (Resonance-Stabilized Acylium Cation)", math: "\\text{CH}_3\\text{COCl} + \\text{AlCl}_3 \\longrightarrow [\\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{=O} \\leftrightarrow \\text{CH}_3\\text{–C}\\equiv\\overset{+}{\\text{O}}] + \\text{AlCl}_4^-" },
      { title: "(B) FC Acylation — Steps 2 & 3 (σ-Complex → Acetophenone)", math: "\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{CO}^+ \\xrightarrow{\\text{slow}} [\\text{C}_6\\text{H}_6\\text{COCH}_3]^+ \\xrightarrow{\\text{AlCl}_4^-\\;\\text{(fast)}} \\textbf{C}_6\\text{H}_5\\text{COCH}_3\\text{ (acetophenone)} + \\text{HCl} + \\text{AlCl}_3" }
    ],
    answerSmiles: [
      { smiles: "Cc1ccccc1", label: "(A) Toluene" },
      { smiles: "CC(=O)c1ccccc1", label: "(B) Acetophenone" }
    ],
    finalAnswer: "\\text{(A) Toluene + HCl \\;|\\; (B) Acetophenone + HCl}",
    explanation: "Prof. Bassem confirmed in Recording 1 that ALL 6 mechanisms in Mechanisms-1.pdf (E1 dehydration, HBr addition, Nitration, Halogenation, FC Alkylation, FC Acylation) are the ONLY mechanisms tested in the Written Final!",
    slide: "Mechanisms-1 p.3 · Lect 7–8 p.9, 11"
  },
  {
    id: "O5-Q15", lec: "org-5", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Mono- & Disubstituted Aromatic Nomenclature (Official Oral Q3): Write the correct ortho/meta/para AND numbered IUPAC names for these 5 benzene derivatives:",
    smiles: [
      { smiles: "Cc1ccc(Cl)cc1", label: "(1)" },
      { smiles: "Nc1ccccc1Cl", label: "(2)" },
      { smiles: "Oc1ccc(Br)cc1", label: "(3)" },
      { smiles: "O=C(O)c1cccc(O)c1", label: "(4)" },
      { smiles: "O=C(O)c1cccc(Br)c1", label: "(5)" }
    ],
    hint: "When one group gives benzene a retained common name (toluene, aniline, phenol, benzoic acid, anisole, benzaldehyde), that group is ALWAYS position 1! Note: 1,2 = ortho (o-), 1,3 = meta (m-), 1,4 = para (p-).",
    steps: [
      { title: "(1) Methyl + para-Cl", math: "\\textbf{p-chlorotoluene} \\text{ or } \\textbf{4-chlorotoluene}" },
      { title: "(2) NH2 (aniline) + ortho-Cl", math: "\\textbf{o-chloroaniline} \\text{ or } \\textbf{2-chloroaniline}" },
      { title: "(3) OH (phenol) + para-Br", math: "\\textbf{p-bromophenol} \\text{ or } \\textbf{4-bromophenol}" },
      { title: "(4) COOH (benzoic acid) + meta-OH", math: "\\textbf{m-hydroxybenzoic acid} \\text{ or } \\textbf{3-hydroxybenzoic acid}" },
      { title: "(5) COOH (benzoic acid) + meta-Br", math: "\\textbf{m-bromobenzoic acid} \\text{ or } \\textbf{3-bromobenzoic acid}" }
    ],
    finalAnswer: "\\text{(1) p-chlorotoluene \\;|\\; (2) o-chloroaniline \\;|\\; (3) p-bromophenol \\;|\\; (4) m-hydroxybenzoic acid \\;|\\; (5) m-bromobenzoic acid}",
    explanation: "Note: Polysubstituted benzenes (3+ groups, Lect 7–8 p.13) are CANCELLED — focus 100% on monosubstituted, disubstituted (o/m/p), and phenyl-substituted chains!",
    slide: "Final Oral Q3(1,3,4,6,9) · Lect 7–8 p.11–12"
  },
  {
    id: "O5-Q16", lec: "org-5", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Draw the skeletal structures for these 6 disubstituted & phenyl aromatic compounds (Official Oral Q1):\n(1) m-chlorobenzaldehyde, (2) 1,4-dichlorobenzene, (3) p-methoxytoluene, (4) m-nitrobenzoic acid, (5) 2-phenylpropanol, (6) 2-phenylpentane.",
    hint: "When a benzene ring is attached to an alkyl chain with a functional group (like −OH) or branched chain, the ring is named as the substituent 'phenyl' (C6H5−)!",
    steps: [
      { title: "Disubstituted benzenes (1–4)", math: "\\text{m- (1,3), p- (1,4); benzaldehyde = Ph-CHO, toluene = Ph-CH}_3\\text{, benzoic acid = Ph-COOH}" },
      { title: "Phenyl-substituted chains (5–6)", math: "\\text{(5) 3-C propan-1-ol with Ph at C-2 \\;|\\; (6) 5-C pentane with Ph at C-2}" }
    ],
    answerSmiles: [
      { smiles: "O=Cc1cccc(Cl)c1", label: "(1) m-chlorobenzaldehyde" },
      { smiles: "Clc1ccc(Cl)cc1", label: "(2) 1,4-dichlorobenzene" },
      { smiles: "COc1ccc(C)cc1", label: "(3) p-methoxytoluene" },
      { smiles: "O=C(O)c1cccc([N+](=O)[O-])c1", label: "(4) m-nitrobenzoic acid" },
      { smiles: "CC(CO)c1ccccc1", label: "(5) 2-phenylpropanol" },
      { smiles: "CCCC(C)c1ccccc1", label: "(6) 2-phenylpentane" }
    ],
    finalAnswer: "\\text{See the 6 skeletal structures above}",
    explanation: "In Recording 1, Prof. Bassem specifically reminded students not to forget 'phenyl' as a substituent on aliphatic chains!",
    slide: "Final Oral Q1(2,3,4,5,7,11) · Lect 7–8 p.12"
  },

  // =========================================================================
  // UNIT 6 (org-6): LECTURES 9–12 — DIRECTORS, SN2Ar, ARENES, ALCOHOLS, ETHERS & PHENOLS
  // (Excludes cancelled p.7/9 Benzyne, NaBH4/LiAlH4 structures, p.17-18 alc->RX mech,
  //  p.19 note, ether mechs, vanillin, oxocyclopropane, 3-chloro-1,2-epoxypropane, p.27 anisole)
  // =========================================================================
  {
    id: "O6-Q1", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which set consists ONLY of Activators and Ortho/Para Directors toward Electrophilic Aromatic Substitution (SE)?",
    options: [
      "−NO2, −CF3, −COOH, −CHO",
      "−OH (phenol), −NH2 (aniline), −OCH3 (anisole), −NHCOCH3 (acetanilide), −CH3 (toluene)",
      "−F, −Cl, −Br, −I",
      "−CN, −SO3H, −COCH3"
    ],
    answer: 1,
    explanation: "Activators (faster SE, o/p directors): Strong (+M): −OH, −NH2; Moderate (+M): −OCH3, −NHCOCH3; Weak (+I): −CH3 and alkyl groups (para is usually major, ortho minor).",
    slide: "Activators & Deactivators · Lect 9–12 p.1–2"
  },
  {
    id: "O6-Q2", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "How are Halogens (−F, −Cl, −Br, −I) classified in electrophilic aromatic substitution (SE) of halobenzenes?",
    smiles: "Brc1ccccc1",
    options: [
      "Activators and ortho/para directors",
      "Deactivators and meta directors",
      "Deactivators (slower SE due to −I) yet ORTHO/PARA directors (due to lone-pair +M): −I > +M",
      "Neither activating nor directing"
    ],
    answer: 2,
    explanation: "The classic exception! Halogens withdraw electrons inductively (−I > +M) so they DEACTIVATE the ring (slower than benzene), yet donate lone pairs by resonance (+M) to direct incoming E+ to ortho/para!",
    slide: "Activators & Deactivators · Lect 9–12 p.4"
  },
  {
    id: "O6-Q3", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Which statement about −CF3 (trifluoromethylbenzene) and −NO2 (nitrobenzene) is TRUE?",
    options: [
      "−CF3 is an activator and meta director",
      "Both −NO2 (−M, −I) and −CF3 (pure strong −I) are STRONG DEACTIVATORS and META directors",
      "Nitrobenzene reacts faster than benzene in SE",
      "Phenol is a strong deactivator and meta director"
    ],
    answer: 1,
    explanation: "Watch the Final Oral T/F traps! Phenol & aniline = strong ACTIVATORS + o/p directors; CH3 = weak ACTIVATOR + o/p director; CF3 & NO2 = strong DEACTIVATORS + meta directors!",
    slide: "Final Oral Q6(1,7,12,13) · Lect 9–12 p.3"
  },
  {
    id: "O6-Q4", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Under what condition do aromatic halo compounds (aryl halides like chlorobenzene) undergo Nucleophilic Aromatic Substitution (SN2Ar) with NaOH?",
    smiles: "Clc1ccc([N+](=O)[O-])cc1",
    options: [
      "Aryl halides react readily by SN2Ar even without any substituent",
      "Only when a strong electron-withdrawing group (such as −NO2) is located at the ORTHO or PARA position to the halogen",
      "Only when a methyl group is para to the halogen",
      "Only in the presence of cold KMnO4"
    ],
    answer: 1,
    explanation: "Plain chlorobenzene resists SN because of electron-cloud repulsion. A strong EWG (−NO2) at ortho or para stabilizes the negatively charged intermediate so NaOH replaces Cl → p-nitrophenol (+ NaCl)!",
    slide: "Lect 9–12 p.5 · Final Oral Q4(2)"
  },
  {
    id: "O6-Q5", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Oxidation of alkylbenzenes (toluene, ethylbenzene, n-propylbenzene, isopropylbenzene) with KMnO4 or Na2Cr2O7/H2SO4 ALWAYS yields:",
    smiles: "CCc1ccccc1",
    options: [
      "Benzaldehyde",
      "Phenol",
      "Benzoic acid (provided the benzylic carbon has at least one benzylic H)",
      "Cyclohexane"
    ],
    answer: 2,
    explanation: "Regardless of side-chain length, ANY alkylbenzene with ≥1 benzylic hydrogen oxidizes to benzoic acid (Ph–COOH). Note: tert-butylbenzene (no benzylic H) does NOT oxidize!",
    slide: "Lect 9–12 p.11 · Imp. Reagents #14(c)"
  },
  {
    id: "O6-Q6", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Why do alcohols (R–OH) have significantly HIGHER boiling points than ethers (R–O–R) of the same molecular weight?",
    options: [
      "Ethers have higher molecular weights",
      "Alcohols form strong intermolecular hydrogen bonds between their O–H molecules, whereas ethers cannot H-bond with themselves",
      "Alcohols are ionic compounds",
      "Ethers contain double bonds"
    ],
    answer: 1,
    explanation: "Extra thermal energy is required to break intermolecular H-bonds between R–OH molecules; ethers lack an O–H bond so they cannot H-bond with each other.",
    slide: "Lect 9–12 p.13–14"
  },
  {
    id: "O6-Q7", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Compare the reducing agents NaBH4 (mild) and LiAlH4 (very strong):",
    options: [
      "NaBH4 reduces carboxylic acids, aldehydes, and ketones; LiAlH4 reduces aldehydes only",
      "NaBH4 reduces aldehydes (→ 1° alcohol) and ketones (→ 2° alcohol) ONLY; LiAlH4 reduces aldehydes, ketones, AND carboxylic acids (→ 1° alcohol)",
      "Neither reduces ketones",
      "Both oxidize alcohols to carboxylic acids"
    ],
    answer: 1,
    explanation: "Prof. Bassem emphasized Alcohol Reduction & Oxidation in Recording 1! (Note: drawn structures of NaBH4/LiAlH4 are cancelled, but their REACTIONS are VERY IMPORTANT!)",
    slide: "Lect 9–12 p.15 · Imp. Reagents #16 & #17"
  },
  {
    id: "O6-Q8", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What alcohol class is produced when a Grignard reagent (CH3MgBr in THF, followed by H2O hydrolysis) reacts with (A) an aldehyde vs (B) a ketone?",
    options: [
      "(A) 1° alcohol | (B) 2° alcohol",
      "(A) 2° alcohol | (B) 3° alcohol",
      "(A) 3° alcohol | (B) 2° alcohol",
      "Both give 1° alcohols"
    ],
    answer: 1,
    explanation: "Grignard (RMgX, prepared from RX + Mg in THF) + Aldehyde (RCHO) → 2° alcohol; + Ketone (RCOR) → 3° alcohol! (Formaldehyde HCHO gives a 1° alcohol.)",
    slide: "Lect 9–12 p.16 · Imp. Reagents #18"
  },
  {
    id: "O6-Q9", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Compare oxidation of 1°, 2°, and 3° alcohols using PCC (mild) vs KMnO4 / H2Cr2O7 (strong):",
    options: [
      "1° alcohol + PCC → carboxylic acid; 1° alcohol + KMnO4 → aldehyde",
      "1° alcohol + PCC → aldehyde; 1° alcohol + KMnO4/H2Cr2O7 → carboxylic acid; 2° alcohol + either → ketone; 3° alcohol (e.g. tert-butyl alcohol) → NO reaction",
      "3° alcohols oxidize to ketones with KMnO4",
      "2° alcohols oxidize to aldehydes with PCC"
    ],
    answer: 1,
    explanation: "Watch the Lect 9–12 p.20 trap: 't-butyl alcohol + KMnO4 gives ___?' → NO REACTION (3° alcohols have no α-hydrogen on the C–OH carbon)!",
    slide: "Lect 9–12 p.20–21 · Imp. Reagents #14 & #15"
  },
  {
    id: "O6-Q10", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Why are phenols MORE acidic than aliphatic alcohols, and how do −NO2 and −CH3 affect phenol acidity?",
    smiles: [
      { smiles: "Oc1ccc([N+](=O)[O-])cc1", label: "p-Nitrophenol" },
      { smiles: "Oc1ccccc1", label: "Phenol" },
      { smiles: "Cc1ccc(O)cc1", label: "p-Cresol" }
    ],
    options: [
      "Phenols are less acidic than alcohols; CH3 increases acidity",
      "Phenols are more acidic because phenoxide anion (PhO−) is resonance-stabilized by the benzene ring. EWG (−NO2) INCREASES acidity; EDG (−CH3) DECREASES acidity: p-Nitrophenol > Phenol > p-Cresol",
      "p-Cresol is more acidic than p-nitrophenol",
      "Phenols do not react with NaOH"
    ],
    answer: 1,
    explanation: "Oral & Written favorite (Final Oral Q6(8) & Lect 9–12 p.25–26)! Acidity order: p-nitrophenol > phenol > p-cresol > aliphatic alcohols.",
    slide: "Lect 9–12 p.25–26 · Final Oral Q6(8)"
  },
  {
    id: "O6-Q11", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "Which reaction sequence is used to synthesize Aspirin (acetylsalicylic acid) starting from Phenol?",
    smiles: "CC(=O)Oc1ccccc1C(=O)O",
    options: [
      "Phenol + Br2/FeBr3 → then NaOH",
      "Step 1 (Kolbe's synthesis): Phenol + (1) NaOH/CO2, (2) HCl → Salicylic acid; Step 2: Salicylic acid + Acetic anhydride → Aspirin",
      "Phenol + KMnO4 → Benzoic acid",
      "Phenol + LiAlH4 → Salicylic acid"
    ],
    answer: 1,
    explanation: "High-yield pharmacy signature synthesis (Lect 9–12 p.27, Revision Q10, Imp. Reagents #20)! Remember: Kolbe's synthesis makes Salicylic acid, then acetylation with acetic anhydride gives Aspirin!",
    slide: "Lect 9–12 p.27 · Revision p.4–5 Q10"
  },
  {
    id: "O6-Q12", lec: "org-6", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "How are cyclic ethers (epoxides / alkene oxides) prepared from alkenes (e.g., 2-butene → 2-butene oxide)?",
    smiles: "CC1OC1C",
    options: [
      "Using a peracid (RCOOOH) or H2O2 / acetic acid (or via halohydrin formation + base)",
      "Using conc. H2SO4 at 180°C",
      "Using NaBH4 / H2O",
      "Using Cl2 / FeCl3"
    ],
    answer: 0,
    explanation: "Imp. Reagents #19: Peracid (RCOOOH) or H2O2/AcOH converts alkenes directly to epoxides (e.g., 2-butene → 2-butene oxide). Note: all ether MECHANISMS are cancelled!",
    slide: "Lect 9–12 p.24 · Imp. Reagents #19"
  },
  {
    id: "O6-Q13", lec: "org-6", type: "match", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Match each substituted benzene with its directing class in SE reactions (Official Final Oral Q7):",
    pairs: [
      { term: "Toluene (Ph–CH3) & Aniline (Ph–NH2)", match: "Activators · Ortho/Para directors" },
      { term: "Nitrobenzene (Ph–NO2) & Benzoic acid (Ph–COOH)", match: "Deactivators · Meta directors" },
      { term: "Bromobenzene (Ph–Br) & Chlorobenzene (Ph–Cl)", match: "Deactivators · Ortho/Para directors (−I > +M)" }
    ],
    distractors: ["Activators · Meta directors", "Undergo addition only"],
    explanation: "Straight from Activators and deactivators.pdf & Final Oral Q7!",
    slide: "Activators & Deactivators · Final Oral Q7"
  },
  {
    id: "O6-Q14", lec: "org-6", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Predict the MAJOR product(s) of these SE & Orientation reactions:\n(1) Anisole + HNO3 / H2SO4 → ?\n(2) Benzoic acid + HNO3 / H2SO4 → ?\n(3) Bromobenzene + HNO3 / H2SO4 → ?\n(4) p-Nitrotoluene + HNO3 / H2SO4 → ?\n(5) p-tert-Butyltoluene + HNO3 / H2SO4 → ?",
    smiles: [
      { smiles: "COc1ccccc1", label: "(1) Anisole" },
      { smiles: "O=C(O)c1ccccc1", label: "(2) Benzoic acid" },
      { smiles: "Cc1ccc([N+](=O)[O-])cc1", label: "(4) p-Nitrotoluene" }
    ],
    hint: "In disubstituted benzenes: (a) the STRONGER activating group controls orientation; (b) steric hindrance directs the incoming group ortho to the smaller group (CH3 instead of bulky tert-butyl)!",
    steps: [
      { title: "(1) Anisole (−OCH3 = moderate o/p activator)", math: "\\textbf{p-nitroanisole (major)} + \\text{o-nitroanisole (minor)}" },
      { title: "(2) Benzoic acid (−COOH = moderate meta deactivator)", math: "\\textbf{m-nitrobenzoic acid}" },
      { title: "(3) Bromobenzene (−Br = o/p deactivator)", math: "\\textbf{p-bromonitrobenzene (major)} + \\text{o-bromonitrobenzene (minor)}" },
      { title: "(4) p-Nitrotoluene (CH3 is activator > NO2 deactivator)", math: "\\text{CH}_3 \\text{ controls (ortho to CH}_3\\text{, which is also meta to NO}_2\\text{)} \\Rightarrow \\textbf{2,4-dinitrotoluene}" },
      { title: "(5) p-tert-Butyltoluene (steric effect)", math: "\\text{NO}_2^+ \\text{ enters at least hindered site: } \\textbf{ortho to } -\\text{CH}_3 \\text{ (away from bulky t-butyl)}" }
    ],
    answerSmiles: [
      { smiles: "COc1ccc([N+](=O)[O-])cc1", label: "(1) p-nitroanisole" },
      { smiles: "O=C(O)c1cccc([N+](=O)[O-])c1", label: "(2) m-nitrobenzoic acid" },
      { smiles: "Brc1ccc([N+](=O)[O-])cc1", label: "(3) p-bromonitrobenzene" }
    ],
    finalAnswer: "\\text{(1) p-nitroanisole \\;|\\; (2) m-nitrobenzoic acid \\;|\\; (3) p-bromonitrobenzene \\;|\\; (4) ortho to CH}_3\\text{ \\;|\\; (5) ortho to CH}_3",
    explanation: "Notice both rules of disubstituted benzene orientation on Lect 9–12 p.4: strongest activator wins, and bulky groups block their ortho sites.",
    slide: "Lect 9–12 p.2–4"
  },
  {
    id: "O6-Q15", lec: "org-6", type: "org", pts: 3, isOfficial: true, examWeight: "Oral Exam",
    prompt: "ORAL MECHANISM DRILL (Final Oral Q4 #2): Write the 2-step SN2 Aromatic (Addition–Elimination) mechanism for p-chloronitrobenzene + NaOH → p-nitrophenol + NaCl.",
    smiles: "Clc1ccc([N+](=O)[O-])cc1",
    hint: "Step 1: OH− attacks the C–Cl carbon to form a negatively charged intermediate with resonance placing the negative charge on the carbon bearing −NO2 (especially stable!). Step 2: Cl− departs to restore aromaticity.",
    steps: [
      { title: "Step 1 — Nucleophilic Attack (Slow → Resonance-Stabilized Anion)", math: "p\\text{-Cl–C}_6\\text{H}_4\\text{–NO}_2 + \\text{OH}^- \\xrightarrow{\\text{slow}} [\\text{Cl,OH-cyclohexadienyl anion}]^- \\;(\\text{negative charge delocalized to } -\\text{NO}_2\\text{ carbon = stable!})" },
      { title: "Step 2 — Elimination of Cl− (Fast → Aromaticity Restored)", math: "[\\text{Cl,OH-intermediate}]^- \\xrightarrow{\\text{fast}} \\textbf{p-nitrophenol} + \\text{NaCl}" }
    ],
    answerSmiles: "Oc1ccc([N+](=O)[O-])cc1",
    finalAnswer: "\\text{p-Nitrophenol} + \\text{NaCl}",
    explanation: "This is the p.5 SN2Ar mechanism that Prof. Bassem confirmed is in the Oral Exam (note: p.7 & p.9 Benzyne are cancelled!).",
    slide: "Lect 9–12 p.5 · Final Oral Q4(2)"
  },
  {
    id: "O6-Q16", lec: "org-6", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Alcohol Oxidation & Reduction Drill (Lect 9–12 p.15, 20–22 & Final Oral Q5 #1):\n(1) 2-Propanol (isopropanol) + H2Cr2O7 → ?\n(2) Benzyl alcohol (Ph–CH2OH) + PCC → ?\n(3) Benzyl alcohol (Ph–CH2OH) + KMnO4 → ?\n(4) Cyclohexanol + H2Cr2O7 → ?\n(5) Acetic acid (CH3COOH) + LiAlH4 / H2O → ?",
    smiles: [
      { smiles: "CC(O)C", label: "(1) 2-propanol" },
      { smiles: "OCc1ccccc1", label: "(2,3) benzyl alcohol" },
      { smiles: "OC1CCCCC1", label: "(4) cyclohexanol" }
    ],
    hint: "PCC stops 1° alcohol at aldehyde; KMnO4 takes 1° alcohol all the way to carboxylic acid; 2° alcohol always gives ketone; LiAlH4 reduces carboxylic acid to 1° alcohol.",
    steps: [
      { title: "(1) 2-Propanol + H2Cr2O7", math: "\\text{CH}_3\\text{CH(OH)CH}_3 \\xrightarrow{\\text{H}_2\\text{Cr}_2\\text{O}_7} \\textbf{acetone }(\\text{CH}_3\\text{COCH}_3)" },
      { title: "(2) Benzyl alcohol + PCC (mild)", math: "\\text{Ph–CH}_2\\text{OH} \\xrightarrow{\\text{PCC}} \\textbf{benzaldehyde }(\\text{Ph–CHO})" },
      { title: "(3) Benzyl alcohol + KMnO4 (strong)", math: "\\text{Ph–CH}_2\\text{OH} \\xrightarrow{\\text{KMnO}_4} \\textbf{benzoic acid }(\\text{Ph–COOH})" },
      { title: "(4) Cyclohexanol + H2Cr2O7", math: "\\text{Cyclohexanol} \\xrightarrow{\\text{H}_2\\text{Cr}_2\\text{O}_7} \\textbf{cyclohexanone}" },
      { title: "(5) Acetic acid + LiAlH4 / H2O", math: "\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{LiAlH}_4/\\text{H}_2\\text{O}} \\textbf{ethanol }(\\text{CH}_3\\text{CH}_2\\text{OH})" }
    ],
    answerSmiles: [
      { smiles: "CC(=O)C", label: "(1) Acetone" },
      { smiles: "O=Cc1ccccc1", label: "(2) Benzaldehyde" },
      { smiles: "O=C(O)c1ccccc1", label: "(3) Benzoic acid" },
      { smiles: "O=C1CCCCC1", label: "(4) Cyclohexanone" }
    ],
    finalAnswer: "\\text{(1) Acetone \\;|\\; (2) Benzaldehyde \\;|\\; (3) Benzoic acid \\;|\\; (4) Cyclohexanone \\;|\\; (5) Ethanol}",
    explanation: "Notice (1) is verbatim Final Oral Q5(1), and (2)–(5) are directly from Lect 9–12 p.15 & 21!",
    slide: "Lect 9–12 p.15, 21 · Final Oral Q5(1)"
  },
  {
    id: "O6-Q17", lec: "org-6", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
    prompt: "Williamson Ether Synthesis, Ether Cleavage & Phenol Reactions (Official Final Oral Q5 #9 & Lect 9–12):\n(1) 2 CH3CH2OH + 2 Na → [A] + CH3I → [B]\n(2) CH3–O–CH3 + excess HI (or HBr) → ?\n(3) Phenol + CH3COCl → ?\n(4) Phenol + (1) NaOH/CO2, (2) HCl → [C] + acetic anhydride → [D]",
    smiles: [
      { smiles: "CCO", label: "(1) Ethanol" },
      { smiles: "Oc1ccccc1", label: "(3,4) Phenol" }
    ],
    hint: "(1) Williamson gives ethyl methyl ether; (2) HI cleaves ethers into alkyl iodides + H2O; (3) Acylation of phenol gives phenyl acetate; (4) Kolbe's + acetylation gives Aspirin!",
    steps: [
      { title: "(1) Williamson Ether Synthesis", math: "2\\text{CH}_3\\text{CH}_2\\text{OH} + 2\\text{Na} \\rightarrow \\underbrace{\\text{CH}_3\\text{CH}_2\\text{ONa}}_{[A]} \\xrightarrow{+\\text{CH}_3\\text{I}} \\underbrace{\\textbf{CH}_3\\text{CH}_2\\text{OCH}_3}_{[B]\\text{ ethyl methyl ether}} + \\text{NaI}" },
      { title: "(2) Ether Cleavage with excess HI", math: "\\text{CH}_3\\text{–O–CH}_3 + \\text{excess HI} \\rightarrow 2\\textbf{CH}_3\\text{I} + \\text{H}_2\\text{O} \\;(\\text{with 1 mol HBr: }\\text{CH}_3\\text{OH} + \\text{CH}_3\\text{Br})" },
      { title: "(3) Acylation of Phenol (ester formation)", math: "\\text{Ph–OH} + \\text{CH}_3\\text{COCl} \\rightarrow \\textbf{phenyl acetate }(\\text{Ph–OCOCH}_3) + \\text{HCl}" },
      { title: "(4) Aspirin Synthesis (Kolbe's + Acetylation)", math: "\\text{Phenol} \\xrightarrow{\\text{1) NaOH/CO}_2\\;\\text{2) HCl}} \\underbrace{\\textbf{Salicylic acid}}_{[C]} \\xrightarrow{\\text{Ac}_2\\text{O}} \\underbrace{\\textbf{Aspirin (acetylsalicylic acid)}}_{[D]}" }
    ],
    answerSmiles: [
      { smiles: "CCOC", label: "[B] Ethyl methyl ether" },
      { smiles: "CC(=O)Oc1ccccc1", label: "(3) Phenyl acetate" },
      { smiles: "O=C(O)c1ccccc1O", label: "[C] Salicylic acid" },
      { smiles: "CC(=O)Oc1ccccc1C(=O)O", label: "[D] Aspirin" }
    ],
    finalAnswer: "\\text{(1) CH}_3\\text{CH}_2\\text{OCH}_3\\text{ \\;|\\; (2) 2 CH}_3\\text{I + H}_2\\text{O \\;|\\; (3) Phenyl acetate \\;|\\; (4) Salicylic acid }\\rightarrow\\text{ Aspirin}",
    explanation: "All four are high-yield Written & Oral reactions (and note: all ether mechanisms & p.27 phenol→anisole are excluded!).",
    slide: "Final Oral Q5(9) · Lect 9–12 p.19, 24–27"
  },
  {
    id: "O6-Q18", lec: "org-6", type: "org", pts: 2, isOfficial: false, examWeight: "Written Final",
    prompt: "Grignard Synthesis Practice: Predict the alcohol product of each Grignard reaction:\n(1) Acetone (CH3COCH3) + CH3MgBr / THF, then H2O → ?\n(2) Acetaldehyde (CH3CHO) + CH3MgBr / THF, then H2O → ?\n(3) Benzaldehyde (PhCHO) + CH3MgBr / THF, then H2O → ?",
    smiles: [
      { smiles: "CC(=O)C", label: "(1) Acetone" },
      { smiles: "CC=O", label: "(2) Acetaldehyde" },
      { smiles: "O=Cc1ccccc1", label: "(3) Benzaldehyde" }
    ],
    hint: "Add the −CH3 group to the C=O carbon and turn =O into −OH!",
    steps: [
      { title: "(1) Ketone + CH3MgBr → 3° Alcohol", math: "\\text{CH}_3\\text{COCH}_3 + \\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{H}_2\\text{O}} \\textbf{tert-butanol }\\;(\\text{2-methyl-2-propanol})" },
      { title: "(2) Aldehyde + CH3MgBr → 2° Alcohol", math: "\\text{CH}_3\\text{CHO} + \\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{H}_2\\text{O}} \\textbf{2-propanol }\\;(\\text{CH}_3\\text{CH(OH)CH}_3)" },
      { title: "(3) Benzaldehyde + CH3MgBr → 2° Alcohol", math: "\\text{Ph–CHO} + \\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{H}_2\\text{O}} \\textbf{1-phenylethanol }\\;(\\text{Ph–CH(OH)CH}_3)" }
    ],
    answerSmiles: [
      { smiles: "CC(C)(C)O", label: "(1) tert-Butanol (3°)" },
      { smiles: "CC(O)C", label: "(2) 2-Propanol (2°)" },
      { smiles: "CC(O)c1ccccc1", label: "(3) 1-Phenylethanol (2°)" }
    ],
    finalAnswer: "\\text{(1) tert-butanol \\;|\\; (2) 2-propanol \\;|\\; (3) 1-phenylethanol}",
    explanation: "Grignard preparation reminder: CH3Br + Mg (in THF) → CH3MgBr (methyl magnesium bromide).",
    slide: "Lect 9–12 p.16 · Imp. Reagents #18"
  },

  // =========================================================================
  // UNIT 7 (org-oral): FINAL REVISION 26–27 & OFFICIAL ORAL TRAINING BANK
  // =========================================================================
  {
    id: "OR-Q1", lec: "org-oral", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "PROF. BASSEM LIVE CORRECTION (Recording 1): What is the CORRECT IUPAC name for the 5-carbon chloro-alcohol shown in Final Revision 26–27 Example (2)?",
    smiles: "CCC(Cl)CCO",
    options: [
      "3-chlorobutan-1-ol",
      "3-chloropentan-1-ol (or 3-chloropentanol)",
      "3-chloro-5-pentanol",
      "2-chloropentan-1-ol"
    ],
    answer: 1,
    explanation: "Live fix from Prof. Bassem in Recording 1 (min 6:19): the handwritten PDF had 5 carbons numbered 1–5 but wrote 'butanol' by mistake — the correct IUPAC name is 3-chloropentan-1-ol!",
    slide: "Final Revision 26–27 p.1 · Recording 1 Fix"
  },
  {
    id: "OR-Q2", lec: "org-oral", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "PROF. BASSEM LIVE ADDITION (Recording 1): What is the structure of o-Cresol (which Prof. Bassem added live to the Common Names list)?",
    smiles: "Cc1ccccc1O",
    options: [
      "Benzene ring with −OH and −OCH3 at positions 1,2",
      "Benzene ring with −OH and −CH3 at positions 1,2 (2-methylphenol)",
      "Benzene ring with −NH2 and −CH3 at positions 1,2",
      "Benzene ring with −COOH and −OH at positions 1,2"
    ],
    answer: 1,
    explanation: "Prof. Bassem specifically paused in Recording 1 (min 0:44) to draw Cresol (methylphenol: o-, m-, or p-cresol) and told the class to add it to the mandatory common names!",
    slide: "Recording 1 · Common Names Addition"
  },
  {
    id: "OR-Q3", lec: "org-oral", type: "match", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "COMMON NAMES MASTER DRILL (Prof. Bassem: 'Guaranteed in the Final!'): Match each common name with its exact structure/formula:",
    pairs: [
      { term: "Anisole", match: "Ph–OCH3 (methoxybenzene)" },
      { term: "Acetophenone", match: "Ph–COCH3 (methyl phenyl ketone)" },
      { term: "Acetanilide", match: "Ph–NHCOCH3 (N-phenylethanamide)" }
    ],
    distractors: ["Ph–CHO (benzaldehyde)", "Ph–NH2 (aniline)"],
    explanation: "Also know Aniline (Ph-NH2), Toluene (Ph-CH3), Phenol (Ph-OH), Benzaldehyde (Ph-CHO), Benzoic acid (Ph-COOH), Cresol (CH3-Ph-OH), Ethylene, Propylene, Isobutylene, Acetylene, and Ethylene oxide!",
    slide: "Final Revision 26–27 p.2–3"
  },
  {
    id: "OR-Q4", lec: "org-oral", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "Final Revision 26–27 Nomenclature Drill: Draw the skeletal structures for (1) 2-heptene, (2) 3-hexanol, (3) 2-chloropentane, (4) 2-methoxybutane, and name (5) below:",
    smiles: "CCCCCCC#C",
    hint: "Count every carbon! Hept = 7, hex = 6, pent = 5, but = 4, oct = 8. Remember −OCH3 = methoxy.",
    steps: [
      { title: "(1)–(4) Skeletal Structures", math: "\\text{2-heptene (7C, C=C at C2) \\;|\\; 3-hexanol (6C, OH at C3) \\;|\\; 2-chloropentane (5C, Cl at C2) \\;|\\; 2-methoxybutane (4C, OCH}_3\\text{ at C2)}" },
      { title: "(5) Name the 8-carbon terminal alkyne shown", math: "\\text{8 carbons with C}\\equiv\\text{C at C-1} \\Rightarrow \\textbf{1-octyne}" }
    ],
    answerSmiles: [
      { smiles: "CCCCC=CC", label: "(1) 2-heptene" },
      { smiles: "CCCC(O)CC", label: "(2) 3-hexanol" },
      { smiles: "CCCC(C)Cl", label: "(3) 2-chloropentane" },
      { smiles: "CCC(C)OC", label: "(4) 2-methoxybutane" }
    ],
    finalAnswer: "\\text{(5) 1-octyne \\;|\\; See structures (1)–(4) above}",
    explanation: "Directly from Final Revision 26–27 pages 1–2 (discussed line-by-line in Recording 1!).",
    slide: "Final Revision 26–27 p.1–2"
  },
  {
    id: "OR-Q5", lec: "org-oral", type: "org", pts: 3, isOfficial: true, examWeight: "Written Final",
    prompt: "FINAL REVISION 1-STEP CONVERSIONS SET A (Prof. Bassem: 'Final conversions come from these exact ideas!'):\n(1) Propane → 2-bromopropane\n(2) Propane → 2-chloropropane + 1-chloropropane\n(3) Propene → 2-bromopropane\n(4) Propene → 1-bromopropane\n(5) Propene → 3-bromopropene\n(6) Ethylene → Ethylene glycol (1,2-ethanediol)",
    hint: "Every single one of these 6 is a 1-STEP reagent conversion! Distinguish Br2/UV vs Cl2/UV vs HBr vs HBr/H2O2 vs NBS vs cold KMnO4.",
    steps: [
      { title: "(1) Selective alkane bromination", math: "\\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\textbf{Br}_2 / \\textbf{UV} \\rightarrow \\text{CH}_3\\text{CH(Br)CH}_3" },
      { title: "(2) Non-selective alkane chlorination", math: "\\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\textbf{Cl}_2 / \\textbf{UV} \\rightarrow \\text{2-chloropropane} + \\text{1-chloropropane}" },
      { title: "(3) Markovnikov addition", math: "\\text{CH}_3\\text{CH=CH}_2 + \\textbf{HBr} \\rightarrow \\text{CH}_3\\text{CH(Br)CH}_3" },
      { title: "(4) Anti-Markovnikov (Kharasch effect)", math: "\\text{CH}_3\\text{CH=CH}_2 + \\textbf{HBr / H}_2\\textbf{O}_2\\text{ (or ROOR)} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}" },
      { title: "(5) Allylic bromination", math: "\\text{CH}_3\\text{CH=CH}_2 + \\textbf{NBS} \\rightarrow \\text{BrCH}_2\\text{CH=CH}_2" },
      { title: "(6) Weak syn-oxidation", math: "\\text{CH}_2\\text{=CH}_2 + \\textbf{cold KMnO}_4 \\rightarrow \\text{HOCH}_2\\text{–CH}_2\\text{OH (ethylene glycol)}" }
    ],
    finalAnswer: "\\text{(1) Br}_2\\text{/UV \\;|\\; (2) Cl}_2\\text{/UV \\;|\\; (3) HBr \\;|\\; (4) HBr/ROOR \\;|\\; (5) NBS \\;|\\; (6) cold KMnO}_4",
    explanation: "Conversions 1–6 verbatim from Final Revision 26–27 p.4–5!",
    slide: "Final Revision 26–27 p.4–5 · Q2(1–6)"
  },
  {
    id: "OR-Q6", lec: "org-oral", type: "org", pts: 3, isOfficial: true, examWeight: "Written Final",
    prompt: "FINAL REVISION 1-STEP CONVERSIONS SET B:\n(7) Sodium acetylide → Propyne\n(8) Benzene → Nitrobenzene, Bromobenzene, Toluene, and Acetophenone (write ALL 4 reagents with catalysts!)\n(9) 2-Butyne → (a) cis-2-butene AND (b) trans-2-butene\n(10) Phenol → Aspirin (2 steps)\n(12) 2-Butanol → 2-butene (major product)",
    hint: "In (8), DO NOT forget AlCl3 for toluene & acetophenone (Prof. Bassem's live reminder in Recording 1!).",
    steps: [
      { title: "(7) Terminal alkyne elongation", math: "\\text{HC}\\equiv\\text{C}^-\\text{Na}^+ + \\textbf{CH}_3\\textbf{Cl} \\rightarrow \\text{CH}_3\\text{C}\\equiv\\text{CH} + \\text{NaCl}" },
      { title: "(8) Benzene → Substituted Benzene (4 SE reactions)", math: "\\textbf{HNO}_3/\\text{H}_2\\text{SO}_4 \\rightarrow \\text{PhNO}_2 \\;|\\; \\textbf{Br}_2/\\text{FeBr}_3 \\rightarrow \\text{PhBr} \\;|\\; \\textbf{CH}_3\\text{Cl/AlCl}_3 \\rightarrow \\text{PhCH}_3 \\;|\\; \\textbf{CH}_3\\text{COCl/AlCl}_3 \\rightarrow \\text{PhCOCH}_3" },
      { title: "(9) Stereoselective alkyne reduction", math: "\\text{2-Butyne} + \\textbf{H}_2/\\text{Lindlar} \\rightarrow \\text{cis-2-butene} \\quad|\\quad + \\textbf{Na / liq. NH}_3 \\rightarrow \\text{trans-2-butene}" },
      { title: "(10) Phenol → Aspirin", math: "\\text{Phenol} \\xrightarrow{\\text{1) NaOH/CO}_2\\;\\text{2) HCl}} \\text{Salicylic acid} \\xrightarrow{\\text{Ac}_2\\text{O}} \\textbf{Aspirin}" },
      { title: "(12) E1 Alcohol Dehydration (Saytzeff)", math: "\\text{2-Butanol} + \\textbf{conc. H}_2\\textbf{SO}_4 / 180^\\circ\\text{C} \\rightarrow \\textbf{2-butene (major)}" }
    ],
    answerSmiles: [
      { smiles: "C/C=C\\C", label: "(9a) cis-2-butene" },
      { smiles: "C/C=C/C", label: "(9b) trans-2-butene" },
      { smiles: "CC(=O)Oc1ccccc1C(=O)O", label: "(10) Aspirin" }
    ],
    finalAnswer: "\\text{Master all 5 conversions above — guaranteed high marks on the Written Final!}",
    explanation: "Directly from Final Revision 26–27 p.4–5 (with Prof. Bassem's live AlCl3 fix applied and cancelled #11 phenol→anisole excluded).",
    slide: "Final Revision 26–27 p.4–5 · Q2(7–10,12)"
  },
  {
    id: "OR-Q7", lec: "org-oral", type: "org", pts: 2, isOfficial: true, examWeight: "Oral Exam",
    prompt: "OFFICIAL ORAL NOMENCLATURE MIX (Final Oral Q3 #2,5,7,8): Write the IUPAC name for each of these 4 non-aromatic structures:",
    smiles: [
      { smiles: "CCCC(O)CC", label: "(2)" },
      { smiles: "CC(C)=C(C)C(C)C", label: "(5)" },
      { smiles: "CC1=CCCCC1", label: "(7)" },
      { smiles: "CC=CCC(C)OC", label: "(8)" }
    ],
    hint: "In (8), the C=C double bond has higher numbering priority than the −OCH3 (methoxy) substituent!",
    steps: [
      { title: "(2) 6-C alcohol with OH on C-3", math: "\\textbf{3-hexanol}" },
      { title: "(5) 5-C alkene with C=C at C-2 and methyls at C-2, 3, 4", math: "\\textbf{2,3,4-trimethyl-2-pentene}" },
      { title: "(7) Cyclohexene with CH3 on C=C carbon", math: "\\textbf{1-methyl-1-cyclohexene} \\text{ (or methylcyclohexene)}" },
      { title: "(8) 6-C alkene: C=C at C-2, −OCH3 at C-5", math: "\\textbf{5-methoxy-2-hexene}" }
    ],
    finalAnswer: "\\text{(2) 3-hexanol \\;|\\; (5) 2,3,4-trimethyl-2-pentene \\;|\\; (7) 1-methylcyclohexene \\;|\\; (8) 5-methoxy-2-hexene}",
    explanation: "All 4 are straight from Final Oral Training Q3!",
    slide: "Final Oral Training · Q3(2,5,7,8)"
  },
  {
    id: "OR-Q8", lec: "org-oral", type: "mcq", pts: 1, isOfficial: true, examWeight: "Oral Exam",
    prompt: "OFFICIAL ORAL T/F CHECK: Which of the following statements from Final Oral Q6 is FALSE?",
    options: [
      "SN1 is a two-step mechanism with formation of a carbocation",
      "Allylic chlorination occurs by reacting with Cl2 / 500°C",
      "Reaction of alkenes with cold KMnO4 gives a vicinal diol",
      "Cyclobutadiene is an aromatic compound"
    ],
    answer: 3,
    explanation: "Cyclobutadiene (C4H4) has 4 π electrons (4n+2 = 4 → n = 1/2), so it is ANTI-AROMATIC and very unstable — NOT aromatic! (All other 3 statements are TRUE.)",
    slide: "Final Oral Training · Q6(2,4,6,9)"
  },
  {
    id: "OR-Q9", lec: "org-oral", type: "mcq", pts: 1, isOfficial: true, examWeight: "Oral Exam",
    prompt: "OFFICIAL ORAL T/F CHECK: Which of the following statements from Final Oral Q6 is TRUE?",
    options: [
      "3° alkyl halides react faster by SN2 mechanism",
      "CH3 group is an activator and meta director",
      "p-Nitrophenol is more acidic than phenol",
      "Cyclopentadienyl anion is an anti-aromatic compound"
    ],
    answer: 2,
    explanation: "p-Nitrophenol IS more acidic than phenol (the −NO2 EWG stabilizes the phenoxide anion). Corrections to the false ones: 1° RX are faster in SN2; −CH3 is an o/p director; C5H5− (6 πe) is AROMATIC!",
    slide: "Final Oral Training · Q6(3,7,8,15)"
  },
  {
    id: "OR-Q10", lec: "org-oral", type: "org", pts: 2, isOfficial: true, examWeight: "Oral Exam",
    prompt: "OFFICIAL ORAL Q5 #3,5,6,7 + Q8: Complete these 4 reactions & draw ONE example of an anti-aromatic compound:\n(1) 1-Pentene + HBr + ROOR → ?\n(2) Benzene + fuming H2SO4 → ?\n(3) Benzene + Cl2 + FeCl3 → ?\n(4) Draw an example of an anti-aromatic compound and justify why.",
    smiles: "CCCC=C",
    hint: "(1) Anti-Markovnikov (Kharasch) → 1-bromopentane; (4) Cyclobutadiene (4 πe) or Cyclopentadienyl cation (4 πe) or Cycloheptatrienyl anion (8 πe).",
    steps: [
      { title: "(1) 1-Pentene + HBr + ROOR (Kharasch)", math: "\\text{CH}_2\\text{=CHCH}_2\\text{CH}_2\\text{CH}_3 + \\text{HBr/ROOR} \\rightarrow \\textbf{1-bromopentane}" },
      { title: "(2) Sulfonation of Benzene", math: "\\text{C}_6\\text{H}_6 + \\text{fuming H}_2\\text{SO}_4 \\rightarrow \\textbf{benzenesulfonic acid }(\\text{C}_6\\text{H}_5\\text{SO}_3\\text{H}) + \\text{H}_2\\text{O}" },
      { title: "(3) Chlorination of Benzene", math: "\\text{C}_6\\text{H}_6 + \\text{Cl}_2/\\text{FeCl}_3 \\rightarrow \\textbf{chlorobenzene }(\\text{C}_6\\text{H}_5\\text{Cl}) + \\text{HCl}" },
      { title: "(4) Example of Anti-Aromatic Compound", math: "\\textbf{Cyclobutadiene }(\\text{C}_4\\text{H}_4)\\text{: cyclic, planar, fully conjugated, } 4\\,\\pi e \\neq 4n+2\\; (n = \\tfrac{1}{2})" }
    ],
    answerSmiles: [
      { smiles: "CCCCCBr", label: "(1) 1-bromopentane" },
      { smiles: "O=S(=O)(O)c1ccccc1", label: "(2) Benzenesulfonic acid" },
      { smiles: "Clc1ccccc1", label: "(3) Chlorobenzene" }
    ],
    finalAnswer: "\\text{(1) 1-bromopentane \\;|\\; (2) benzenesulfonic acid \\;|\\; (3) chlorobenzene \\;|\\; (4) cyclobutadiene (4 }\\pi e\\text{)}",
    explanation: "All 4 items are directly from Prof. Bassem's Final Oral Training sheet!",
    slide: "Final Oral Training · Q5(3,5,7) & Q8"
  },
  {
    id: "OR-Q11", lec: "org-oral", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "SCIENTISTS & NAMED RULES DRILL (Imp. Reagents & Scientists p.6): Write ONE balanced chemical equation illustrating each of:\n(1) Saytzeff's rule\n(2) Markovnikov's rule\n(3) Kharasch effect\n(4) Lindlar catalyst",
    hint: "Prof. Bassem specifically mentioned in Recording 1: 'Write one equation to illustrate the role or use of the following scientists'!",
    steps: [
      { title: "(1) Saytzeff's rule (2-chlorobutane + alc. KOH)", math: "\\text{CH}_3\\text{CH(Cl)CH}_2\\text{CH}_3 \\xrightarrow{\\text{alc. KOH/}\\Delta} \\text{CH}_3\\text{CH=CHCH}_3\\text{ (major)} + \\text{CH}_2\\text{=CHCH}_2\\text{CH}_3" },
      { title: "(2) Markovnikov's rule (propene + HBr)", math: "\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{CH(Br)CH}_3" },
      { title: "(3) Kharasch effect (propene + HBr/H2O2)", math: "\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr/H}_2\\text{O}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}" },
      { title: "(4) Lindlar catalyst (2-butyne + H2/Pd-CaCO3)", math: "\\text{CH}_3\\text{C}\\equiv\\text{CCH}_3 + \\text{H}_2 \\xrightarrow{\\text{Pd/CaCO}_3} \\text{cis-2-butene}" }
    ],
    finalAnswer: "\\text{All 4 scientist equations verified from Imp. Reagents \\& Scientists p.6}",
    explanation: "Keep your example molecules simple (propene, 2-butene, 2-butyne) so you never make a carbon-counting mistake under exam time pressure.",
    slide: "Imp. Reagents & Scientists · p.6 (1–4)"
  },
  {
    id: "OR-Q12", lec: "org-oral", type: "org", pts: 2, isOfficial: true, examWeight: "Written Final",
    prompt: "SCIENTISTS & NAMED RULES DRILL PART 2 (Imp. Reagents & Scientists p.6): Write ONE balanced chemical equation illustrating each of:\n(5) Friedel-Crafts Alkylation & Acylation\n(6) Williamson Synthesis\n(7) Kolbe's Synthesis\n(8) Grignard Reagent",
    hint: "Include AlCl3 for Friedel-Crafts, 1° RX for Williamson, NaOH/CO2 + HCl for Kolbe's, and H2O hydrolysis for Grignard!",
    steps: [
      { title: "(5) Friedel-Crafts Alkylation & Acylation", math: "\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{Cl}/\\text{AlCl}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{HCl} \\quad|\\quad \\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl}/\\text{AlCl}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}" },
      { title: "(6) Williamson Ether Synthesis", math: "\\text{CH}_3\\text{O}^-\\text{Na}^+ + \\text{CH}_3\\text{Cl} \\rightarrow \\text{CH}_3\\text{OCH}_3 + \\text{NaCl}" },
      { title: "(7) Kolbe's Synthesis (Phenol → Salicylic acid)", math: "\\text{C}_6\\text{H}_5\\text{OH} + \\text{CO}_2/\\text{NaOH} \\xrightarrow{\\text{HCl}} o\\text{-HO–C}_6\\text{H}_4\\text{–COOH}" },
      { title: "(8) Grignard Reagent (Acetone + CH3MgBr)", math: "\\text{CH}_3\\text{COCH}_3 + \\text{CH}_3\\text{MgBr} \\xrightarrow{\\text{H}_2\\text{O}} (\\text{CH}_3)_3\\text{COH}" }
    ],
    finalAnswer: "\\text{All 4 scientist equations verified from Imp. Reagents \\& Scientists p.6}",
    explanation: "Together with OR-Q11, these 8 scientists are 100% of page 6 of Prof. Bassem's summary!",
    slide: "Imp. Reagents & Scientists · p.6 (5–8)"
  }
];

const ORGANIC_MOCKS = [
  {
    id: "org-mock-1",
    title: "Formative Assessments 1 & 2 (Lectures 1–3)",
    subtitle: "Official BUE MCQs + Alkane/Alkene IUPAC Naming & Br2/Cl2 Halogenation",
    timeMin: 35,
    questionIds: [
      "O1-Q1","O1-Q3","O1-Q4","O1-Q5","O1-Q6","O1-Q7","O1-Q9","O1-Q10",
      "O2-Q1","O2-Q2","O2-Q4","O2-Q6","O2-Q8","O2-Q9","O2-Q10","O2-Q11","O2-Q14","O2-Q17",
      "O3-Q1","O3-Q3","O3-Q5","O3-Q7","O3-Q8"
    ]
  },
  {
    id: "org-mock-2",
    title: "Midterm Coverage Mock (Lectures 1–6)",
    subtitle: "Alkanes, Alkenes (E1/E2, Markovnikov, Ozonolysis), Alkynes & Haloalkanes (SN1/SN2)",
    timeMin: 45,
    questionIds: [
      "O1-Q8","O1-Q13","O2-Q8","O2-Q9","O2-Q15","O2-Q19",
      "O3-Q2","O3-Q4","O3-Q9","O3-Q10","O3-Q11","O3-Q12","O3-Q14","O3-Q15","O3-Q16","O3-Q17",
      "O4-Q1","O4-Q2","O4-Q3","O4-Q4","O4-Q6","O4-Q8","O4-Q9","O4-Q10"
    ]
  },
  {
    id: "org-mock-3",
    title: "Official Oral Exam Simulator (10 Marks)",
    subtitle: "Exact Prof. Bassem Oral Sheet Format: Naming, SN2 Order, Aromaticity, Complete, T/F & Oral Mechanisms",
    timeMin: 25,
    questionIds: [
      "OR-Q7","O5-Q15","O5-Q16","O4-Q9","O5-Q11","O5-Q3","O5-Q4",
      "O3-Q15","O6-Q15","O5-Q13","O6-Q13","O4-Q12","O6-Q17","OR-Q8","OR-Q9","OR-Q10"
    ]
  },
  {
    id: "org-mock-4",
    title: "Full PMC102 Written Final Simulation (100-Mark Style)",
    subtitle: "Balanced across all 12 Lectures: MCQs + Common Names + Aromaticity + 1-Step Conversions + All 6 Guaranteed Final Mechanisms",
    timeMin: 75,
    questionIds: [
      "O1-Q4","O1-Q9","O2-Q8","O2-Q9","O2-Q13","O3-Q1","O3-Q3","O3-Q10","O3-Q11",
      "O4-Q2","O4-Q3","O4-Q6","O4-Q7","O5-Q2","O5-Q3","O5-Q6","O5-Q8","O5-Q10",
      "O6-Q1","O6-Q2","O6-Q3","O6-Q5","O6-Q7","O6-Q8","O6-Q9","O6-Q10","O6-Q11",
      "OR-Q1","OR-Q2","OR-Q3","OR-Q4","OR-Q5","OR-Q6","O5-Q11",
      "O3-Q14","O3-Q15","O5-Q12","O5-Q13","O5-Q14","OR-Q11","OR-Q12"
    ]
  }
];

