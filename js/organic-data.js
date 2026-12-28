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
    code: "Lectures 9 & 10",
    title: "Directing Effects, SN2Ar & Arenes",
    subtitle: "Activators (+M/+I), meta deactivators (−M/−I), halogen exception (−I > +M), disubstituted orientation & sterics, SN2Ar & benzylic oxidation",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "🧭",
    examTip: "Meisenheimer details on p.7 and benzyne on p.9 are excluded. Master directing effects, disubstituted orientation, addition–elimination SN2Ar, and benzylic oxidation."
  },
  {
    id: "org-7",
    code: "Lectures 11 & 12",
    title: "Alcohols, Ethers, Epoxides & Phenols",
    subtitle: "IUPAC naming, H-bonding BP, NaBH4/LiAlH4, Grignard, PCC/KMnO4/H2Cr2O7, Williamson, ether cleavage, epoxides, phenol acidity, cresol & Aspirin (Kolbe)",
    prof: "Prof. Bassem Heshmat Naguib",
    icon: "💊",
    examTip: "NaBH4/LiAlH4 structures, alcohol→RX mechanisms, ether mechanisms, vanillin, and phenol→anisole alkylation are excluded. Focus on products, selectivity, acidity, and Aspirin synthesis."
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
    code: "Lectures 9 & 10 Videos",
    title: "Directing Effects, SN2Ar & Arenes",
    videos: [
      { id: "BDooDi7zQxo", title: "Ortho, Meta, Para Directors — Activating & Deactivating Groups", channel: "The Organic Chemistry Tutor" },
      { id: "IaplvqRJL1I", title: "Nucleophilic Aromatic Substitution (SN2Ar Meisenheimer)", channel: "The Organic Chemistry Tutor" },
      { id: "UnL46hdLhTU", title: "Benzene Side Chain Oxidation (Arenes → Benzoic Acid)", channel: "The Organic Chemistry Tutor" }
    ]
  },
  {
    unitId: "org-7",
    code: "Lectures 11 & 12 Videos",
    title: "Alcohols, Ethers, Epoxides & Phenols",
    videos: [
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
    prompt: "What are the common names for Ethene, Propene, and 2-Methylpropene?",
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
    prompt: "Write the complete 3-step E1 mechanism for the dehydration of 2-butanol (CH3–CH2–CH(OH)–CH3) with conc. H2SO4 at 180°C.",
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
    prompt: "Write the complete 2-step electrophilic addition mechanism of propene (CH3–CH=CH2) + HBr (Markovnikov's rule).",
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
    prompt: "Classify each alkyl chloride below as 1°, 2°, or 3°, then arrange them in decreasing order of reactivity toward SN2 reaction:",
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
    prompt: "Explain and write the key differences & steps of SN2 (1° RX + OH−) vs SN1 (3° RX + Nu−).",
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
    prompt: "Match each Benzene electrophilic substitution (SE) reaction with its exact electrophile:",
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
    prompt: "Write the complete 3-step mechanism for the Nitration of Benzene (Benzene + HNO3 / H2SO4 → Nitrobenzene).",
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
    prompt: "Write the complete 3-step mechanism for the Bromination (or Chlorination) of Benzene (Benzene + Br2 / FeBr3).",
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
    prompt: "Write the 3-step mechanisms for (A) Friedel-Crafts Alkylation (Benzene + CH3Cl / AlCl3) and (B) Friedel-Crafts Acylation (Benzene + CH3COCl / AlCl3).",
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
    prompt: "Write the correct ortho/meta/para and numbered IUPAC names for these 5 benzene derivatives:",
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
    prompt: "Draw the skeletal structures for these 6 disubstituted and phenyl aromatic compounds:\n(1) m-chlorobenzaldehyde, (2) 1,4-dichlorobenzene, (3) p-methoxytoluene, (4) m-nitrobenzoic acid, (5) 2-phenylpropanol, (6) 2-phenylpentane.",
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
  // UNIT 6 (org-6): LECTURES 9 & 10 — DIRECTORS, SN2Ar & ARENES
  // (Excludes cancelled p.7 Meisenheimer details and p.9 benzyne)
  // O6-Q6–Q12 and O6-Q16–Q18 belong to org-7; their IDs remain unchanged for mock compatibility.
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
    id: "O6-Q6", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q7", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q8", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q9", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q10", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Both Written & Oral",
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
    id: "O6-Q11", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q12", lec: "org-7", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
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
    id: "O6-Q16", lec: "org-7", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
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
    id: "O6-Q17", lec: "org-7", type: "org", pts: 2, isOfficial: true, examWeight: "Both Written & Oral",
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
    id: "O6-Q18", lec: "org-7", type: "org", pts: 2, isOfficial: false, examWeight: "Written Final",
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
  // ORAL UNIT (org-oral): FINAL REVISION 26–27 & OFFICIAL ORAL TRAINING BANK
  // =========================================================================
  {
    id: "OR-Q1", lec: "org-oral", type: "mcq", pts: 1, isOfficial: true, examWeight: "Written Final",
    prompt: "What is the correct IUPAC name for the 5-carbon chloro-alcohol shown below?",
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
    prompt: "What is the chemical structure of o-Cresol (required common name)?",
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
    prompt: "Match each required common name with its exact structure or formula:",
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
    prompt: "Complete these 1-step organic conversions (Set A):\n(1) Propane → 2-bromopropane\n(2) Propane → 2-chloropropane + 1-chloropropane\n(3) Propene → 2-bromopropane\n(4) Propene → 1-bromopropane\n(5) Propene → 3-bromopropene\n(6) Ethylene → Ethylene glycol (1,2-ethanediol)",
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
    prompt: "Complete these 1-step organic conversions (Set B):\n(7) Sodium acetylide → Propyne\n(8) Benzene → Nitrobenzene, Bromobenzene, Toluene, and Acetophenone (write ALL 4 reagents with catalysts!)\n(9) 2-Butyne → (a) cis-2-butene AND (b) trans-2-butene\n(10) Phenol → Aspirin (2 steps)\n(12) 2-Butanol → 2-butene (major product)",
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
    prompt: "Write the IUPAC name for each of these 4 non-aromatic structures:",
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
    prompt: "True or False Check: Which of the following Organic Chemistry statements is FALSE?",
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
    prompt: "True or False Check: Which of the following Organic Chemistry statements is TRUE?",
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
    prompt: "Complete these 4 reactions and draw one example of an anti-aromatic compound:\n(1) 1-Pentene + HBr + ROOR → ?\n(2) Benzene + fuming H2SO4 → ?\n(3) Benzene + Cl2 + FeCl3 → ?\n(4) Draw an example of an anti-aromatic compound and justify why.",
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
    prompt: "Write one balanced chemical equation illustrating each named rule or catalyst (Part 1):\n(1) Saytzeff's rule\n(2) Markovnikov's rule\n(3) Kharasch effect\n(4) Lindlar catalyst",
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
    prompt: "Write one balanced chemical equation illustrating each named reaction or reagent (Part 2):\n(5) Friedel-Crafts Alkylation & Acylation\n(6) Williamson Synthesis\n(7) Kolbe's Synthesis\n(8) Grignard Reagent",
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

const organicMcq = (id, lec, prompt, options, answer, explanation, smiles, answerSmiles) => ({
  id, lec, type: "mcq", pts: 1, isOfficial: false, examWeight: "Written Final",
  prompt, options, answer, explanation, ...(smiles ? { smiles } : {}), ...(answerSmiles ? { answerSmiles } : {}),
  slide: "Focused PMC102 syllabus drill"
});
const organicReveal = (id, lec, prompt, finalAnswer, answerSmiles, hint, steps) => ({
  id, lec, type: "org", pts: 2, isOfficial: false, examWeight: "Written Final",
  prompt, hint: hint || "Apply the lecture rule, then check the revealed answer.",
  steps: steps || [{ title: "Answer check", math: finalAnswer }],
  ...(answerSmiles ? { answerSmiles } : {}), finalAnswer,
  explanation: "Single-focus PMC102 drill aligned to the active lecture syllabus.",
  slide: "Focused PMC102 syllabus drill"
});
const organicMatch = (id, lec, prompt, pairs, distractors, explanation) => ({
  id, lec, type: "match", pts: 2, isOfficial: false, examWeight: "Written Final",
  prompt, pairs, distractors, explanation, slide: "Focused PMC102 syllabus drill"
});

ORGANIC_QUESTIONS.push(
  // org-1: nineteen additional single-focus bonding and formula drills.
  organicMcq("O1-Q17", "org-1", "Which Pauling electronegativity order is correct?", ["O > N > C > H", "N > O > H > C", "C > O > N > H", "H > C > N > O"], 0, "Pauling values are O 3.5, N 3.0, C 2.5, and H 2.1."),
  organicMcq("O1-Q18", "org-1", "Which atom is more electronegative: nitrogen or carbon?", ["Carbon, because it has four bonds", "Nitrogen, because EN 3.0 exceeds 2.5", "They have equal EN", "Carbon, because it is larger"], 1, "Nitrogen attracts shared electrons more strongly than carbon."),
  organicMcq("O1-Q19", "org-1", "Which halogen has the higher Pauling electronegativity?", ["Br", "I", "Cl", "They are equal"], 2, "Electronegativity decreases down Group 17: Cl 3.0 is greater than Br 2.8."),
  organicMcq("O1-Q20", "org-1", "Which electronegativity comparison is correct?", ["I > Br", "Br > I", "I = Br", "Both exceed F"], 1, "Br 2.8 is more electronegative than I 2.5."),
  organicMcq("O1-Q21", "org-1", "Which alkali metal is less electronegative?", ["Na", "K", "They have equal EN", "Neither attracts electrons"], 1, "K 0.8 is lower than Na 0.9 on the Pauling scale."),
  organicMcq("O1-Q22", "org-1", "Using K = 0.8 and Cl = 3.0, classify the K–Cl bond.", ["Non-polar covalent", "Polar covalent", "Ionic", "Metallic"], 2, "ΔEN = 2.2, above the ionic threshold of 1.7."),
  organicMcq("O1-Q23", "org-1", "Using Na = 0.9 and Br = 2.8, classify the Na–Br bond.", ["Ionic", "Polar covalent", "Non-polar covalent", "Coordinate"], 0, "ΔEN = 1.9, so electron transfer gives an ionic bond."),
  organicMcq("O1-Q24", "org-1", "Using Na = 0.9 and Cl = 3.0, classify the Na–Cl bond.", ["Non-polar covalent", "Ionic", "Polar covalent", "Hydrogen bond"], 1, "ΔEN = 2.1, greater than 1.7."),
  organicMcq("O1-Q25", "org-1", "Using C = 2.5 and Cl = 3.0, classify a C–Cl bond by the lecture cutoffs.", ["Ionic", "Non-polar covalent", "Polar covalent", "Metallic"], 2, "ΔEN = 0.5 lies in the polar covalent range."),
  organicMcq("O1-Q26", "org-1", "Which bond has ΔEN = 1.0 and is polar covalent?", ["C–O", "C–H", "O–O", "Br–Br"], 0, "For C–O, ΔEN = 3.5 − 2.5 = 1.0."),
  organicMcq("O1-Q27", "org-1", "What is the classification of C–N using C = 2.5 and N = 3.0?", ["Non-polar covalent", "Polar covalent", "Ionic", "Metallic"], 1, "ΔEN = 0.5, so the bond is polar covalent."),
  organicMcq("O1-Q28", "org-1", "Which polarity assignment is correct for O–H?", ["Oδ+–Hδ−", "Oδ−–Hδ+", "Both atoms δ+", "No bond dipole"], 1, "Oxygen is more electronegative and carries δ−."),
  organicMcq("O1-Q29", "org-1", "Why is Br–Br non-polar covalent?", ["ΔEN = 0", "ΔEN = 1.0", "It transfers electrons", "It contains oxygen"], 0, "Identical atoms share electrons equally."),
  organicMcq("O1-Q30", "org-1", "What is the bond dipole of O–O?", ["Toward the left O", "Toward the right O", "Zero", "Ionic in both directions"], 2, "Equal electronegativities give ΔEN = 0 and no bond dipole."),
  organicMcq("O1-Q31", "org-1", "In H–Cl, toward which atom does the bond polarity arrow point?", ["Hδ+", "Clδ−", "Neither atom", "Both atoms equally"], 1, "The arrow points toward the more electronegative chlorine atom."),
  organicMcq("O1-Q32", "org-1", "Which substituent exerts a +I effect?", ["−NO2", "−F", "−CH2CH3", "−Cl"], 2, "Alkyl groups donate electron density through sigma bonds."),
  organicMcq("O1-Q33", "org-1", "Which order shows decreasing −I strength for halogens?", ["I > Br > Cl > F", "F > Cl > Br > I", "Cl > F > I > Br", "Br > I > F > Cl"], 1, "The −I effect follows electronegativity: F > Cl > Br > I."),
  organicMcq("O1-Q34", "org-1", "How many hydrogens are implicit in the line-angle structure of 2-methylbutane?", ["10", "11", "12", "14"], 2, "The formula is C5H12, so twelve C–H hydrogens are omitted in the skeletal drawing.", "CCC(C)C"),
  organicReveal("O1-Q35", "org-1", "Convert the condensed formula CH3CH2OH into a line-angle structure.", "\\text{Ethanol: a two-carbon zigzag ending in }-\\text{OH}", "CCO", "Keep O and its attached H explicit; omit only the C–H hydrogens."),

  // org-2: thirty additional alkane, nomenclature, and sigma/pi drills.
  organicMcq("O2-Q21", "org-2", "What is the molecular formula of tetradecane, an acyclic alkane with 14 carbons?", ["C14H28", "C14H30", "C14H26", "C14H32"], 1, "For an acyclic alkane, H = 2n + 2 = 30."),
  organicMcq("O2-Q22", "org-2", "What is the molecular formula of cyclononane?", ["C9H20", "C9H18", "C9H16", "C9H14"], 1, "A monocyclic cycloalkane follows CnH2n: C9H18."),
  organicMcq("O2-Q23", "org-2", "Which prefix denotes 13 carbons in an unbranched alkane?", ["Dodeca-", "Trideca-", "Tetradeca-", "Undeca-"], 1, "Undeca = 11, dodeca = 12, trideca = 13, tetradeca = 14."),
  organicMcq("O2-Q24", "org-2", "What is the normal physical state of pentane at room temperature?", ["Gas", "Liquid", "Waxy solid", "Plasma"], 1, "C5–C17 alkanes are liquids."),
  organicMcq("O2-Q25", "org-2", "What is the normal physical state of octadecane, C18H38?", ["Gas", "Liquid", "Waxy solid", "Aqueous solution"], 2, "Alkanes with more than 17 carbons are waxy solids."),
  organicMcq("O2-Q26", "org-2", "Which process separates petroleum into fractions such as gasoline and kerosene?", ["Fractional distillation", "Ozonolysis", "Hydrogenation", "Esterification"], 0, "Petroleum fractions are separated according to boiling range by fractional distillation."),
  organicMcq("O2-Q27", "org-2", "Classify the central carbon in 2,2-dimethylpropane.", ["Primary", "Secondary", "Tertiary", "Quaternary"], 3, "The central carbon is bonded to four other carbons and has no hydrogen.", "CC(C)(C)C"),
  organicMcq("O2-Q28", "org-2", "Classify C-2 in 2-methylbutane.", ["Primary", "Secondary", "Tertiary", "Quaternary"], 2, "C-2 is bonded to three carbons and one hydrogen.", "CCC(C)C"),
  organicMcq("O2-Q29", "org-2", "How many primary carbons are present in 2-methylbutane?", ["2", "3", "4", "5"], 1, "The three methyl groups are primary; the CH2 is secondary and CH is tertiary.", "CCC(C)C"),
  organicMcq("O2-Q30", "org-2", "Name CH3CH2CH(CH3)CH2CH3.", ["2-methylpentane", "3-methylpentane", "3-ethylpentane", "2-ethylbutane"], 1, "The longest chain is pentane with a methyl at C-3.", "CCC(C)CC"),
  organicMcq("O2-Q31", "org-2", "Name the shown alkane.", ["2,2-dimethylbutane", "2,3-dimethylbutane", "3,3-dimethylbutane", "2-methylpentane"], 1, "The parent is butane with methyl groups at C-2 and C-3.", "CC(C)C(C)C"),
  organicMcq("O2-Q32", "org-2", "Name the shown alkane.", ["2,2-dimethylbutane", "2,3-dimethylbutane", "3-ethyl-3-methylbutane", "2-methylpentane"], 0, "Lowest locants give 2,2-dimethylbutane.", "CC(C)(C)CC"),
  organicMcq("O2-Q33", "org-2", "Name CH3CH2CH(CH2CH3)CH2CH3.", ["3-ethylhexane", "3-ethylpentane", "3-methylhexane", "4-ethylpentane"], 1, "The longest chain is pentane and the ethyl substituent is at C-3.", "CCC(CC)CC"),
  organicMcq("O2-Q34", "org-2", "Name the shown cycloalkane.", ["sec-Butylcyclohexane", "Isobutylcyclohexane", "Isopropylcyclohexane", "tert-Butylcyclohexane"], 2, "The substituent −CH(CH3)2 is isopropyl.", "CC(C)C1CCCCC1"),
  organicMcq("O2-Q35", "org-2", "Name the shown branched alkane.", ["2,5-dimethylhexane", "2,4-dimethylhexane", "3,4-dimethylhexane", "2,5-dimethylpentane"], 0, "The six-carbon parent has methyl groups at C-2 and C-5.", "CC(C)CCC(C)C"),
  organicReveal("O2-Q36", "org-2", "Draw sec-butylcyclohexane.", "\\text{sec-Butylcyclohexane}", "CCC(C)C1CCCCC1", "Attach the ring to the secondary carbon of the butyl group."),
  organicReveal("O2-Q37", "org-2", "Draw isobutylcyclopentane.", "\\text{Isobutylcyclopentane}", "CC(C)CC1CCCC1", "Isobutyl is −CH2CH(CH3)2."),
  organicMcq("O2-Q38", "org-2", "How many sigma bonds are in ethane, C2H6?", ["5", "6", "7", "8"], 2, "Six C–H sigma bonds plus one C–C sigma bond give seven."),
  organicMcq("O2-Q39", "org-2", "What are the sigma and pi bond counts in ethene?", ["4σ, 2π", "5σ, 1π", "6σ, 0π", "5σ, 2π"], 1, "Ethene has five sigma bonds and one pi bond."),
  organicMcq("O2-Q40", "org-2", "What are the sigma and pi bond counts in ethyne?", ["3σ, 2π", "2σ, 3π", "4σ, 1π", "5σ, 0π"], 0, "Two C–H sigma bonds, one C–C sigma bond, and two pi bonds."),
  organicMcq("O2-Q41", "org-2", "How many sigma bonds are in propene?", ["6", "7", "8", "9"], 2, "Six C–H and two C–C sigma bonds give eight; there is also one pi bond."),
  organicMcq("O2-Q42", "org-2", "What are the sigma and pi bond counts in propyne?", ["6σ, 2π", "5σ, 2π", "6σ, 1π", "8σ, 1π"], 0, "Four C–H and two C–C sigma bonds give six, with two pi bonds."),
  organicMcq("O2-Q43", "org-2", "How many total sigma bonds are in 1-butene, C4H8?", ["10", "11", "12", "13"], 1, "Eight C–H and three C–C sigma bonds total eleven."),
  organicMcq("O2-Q44", "org-2", "How many sigma bonds are in 2-butyne, C4H6?", ["8", "9", "10", "11"], 1, "Six C–H and three C–C sigma bonds total nine; the triple bond adds two pi bonds."),
  organicMcq("O2-Q45", "org-2", "What are the sigma and pi bond counts in benzene?", ["6σ, 6π", "12σ, 3π", "9σ, 3π", "12σ, 6π"], 1, "Benzene has six C–H and six C–C sigma bonds, plus three pi bonds in a Kekulé form."),
  organicMcq("O2-Q46", "org-2", "How many sigma bonds are in cyclohexane, C6H12?", ["12", "15", "18", "24"], 2, "Twelve C–H plus six C–C bonds gives eighteen sigma bonds."),
  organicMcq("O2-Q47", "org-2", "What are the products of complete combustion of propane?", ["CO and H2", "CO2 and H2O", "C and H2O", "CH3OH only"], 1, "Complete combustion gives carbon dioxide, water, and heat."),
  organicMcq("O2-Q48", "org-2", "What is the major product when 2-methylbutane reacts with Br2 under UV?", ["1-bromo-2-methylbutane", "2-bromo-2-methylbutane", "2-bromo-3-methylbutane", "1-bromopentane"], 1, "Selective bromination replaces the tertiary hydrogen at C-2.", "CCC(C)C"),
  organicMcq("O2-Q49", "org-2", "Why can bromination not replace a hydrogen on a quaternary carbon?", ["It has four hydrogens", "It has no C–H bond", "It is always primary", "It contains a pi bond"], 1, "A quaternary carbon is bonded to four carbons and therefore has no hydrogen."),
  organicMatch("O2-Q50", "org-2", "Match each molecule to its carbon–carbon bond composition.", [
    { term: "Ethane", match: "One C–C sigma bond" },
    { term: "Ethene", match: "One C–C sigma and one pi bond" },
    { term: "Ethyne", match: "One C–C sigma and two pi bonds" }
  ], ["Three pi bonds", "No sigma bonds"], "Every carbon–carbon multiple bond contains one sigma bond; double adds one pi and triple adds two pi."),

  // org-3: forty additional alkene drills, including ten new ozonolysis cases.
  organicMcq("O3-Q21", "org-3", "Which suffix identifies an alkene in IUPAC nomenclature?", ["-ane", "-ene", "-yne", "-ol"], 1, "The alkane ending -ane changes to -ene."),
  organicMcq("O3-Q22", "org-3", "Name CH2=CHCH2CH3.", ["1-Butene", "2-Butene", "1-Butyne", "Butane"], 0, "Number from the end nearest the double bond: but-1-ene.", "C=CCC"),
  organicMcq("O3-Q23", "org-3", "Name CH3CH=CHCH2CH3.", ["1-Pentene", "2-Pentene", "3-Pentene", "2-Pentyne"], 1, "The five-carbon chain has its double bond at C-2.", "CC=CCC"),
  organicMcq("O3-Q24", "org-3", "Name the shown alkene.", ["2-Methyl-1-butene", "2-Methyl-2-butene", "3-Methyl-2-butene", "2-Methylpentene"], 1, "The parent is but-2-ene with a methyl at C-2.", "CC(C)=CC"),
  organicMcq("O3-Q25", "org-3", "What is the IUPAC name of CH2=CH–CH=CH2?", ["1,2-Butadiene", "1,3-Butadiene", "1,4-Butadiene", "2-Butene"], 1, "The double bonds are at C-1 and C-3: buta-1,3-diene.", "C=CC=C"),
  organicMcq("O3-Q26", "org-3", "Name CH2=CHCH2CH=CH2.", ["1,3-Pentadiene", "1,4-Pentadiene", "2,4-Pentadiene", "1-Pentene"], 1, "The double bonds occupy C-1 and C-4.", "C=CCC=C"),
  organicMcq("O3-Q27", "org-3", "Name the five-membered ring containing one double bond.", ["Cyclopentane", "Cyclopentene", "Cyclopentyne", "1,3-Cyclopentadiene"], 1, "A cycloalkene with one double bond is cyclopentene.", "C1=CCCC1"),
  organicMcq("O3-Q28", "org-3", "Name the shown cycloalkene.", ["1-Methylcyclopentene", "2-Methylcyclopentene", "3-Methylcyclopentene", "Methylcyclopentane"], 0, "The double-bond carbons are C-1 and C-2; choose C-1 to give methyl the lower locant.", "CC1=CCCC1"),
  organicReveal("O3-Q29", "org-3", "Draw 2-methyl-2-pentene.", "\\text{2-Methyl-2-pentene}", "CC(C)=CCC", "The parent has five carbons, C=C at C-2, and methyl at C-2."),
  organicMcq("O3-Q30", "org-3", "What is the product of chloroethane plus alcoholic KOH and heat?", ["Ethanol", "Ethene", "Ethane", "1,2-Dichloroethane"], 1, "E2 dehydrohalogenation removes HCl to form ethene."),
  organicMcq("O3-Q31", "org-3", "What is the major product of 2-bromopentane plus alcoholic KOH and heat?", ["1-Pentene", "2-Pentene", "2-Pentanol", "Pentane"], 1, "Saytzeff elimination favors the more substituted 2-pentene.", "CCCC(Br)C"),
  organicMcq("O3-Q32", "org-3", "What is the major dehydration product of 2-methyl-2-butanol with conc. H2SO4 at 180°C?", ["2-Methyl-1-butene", "2-Methyl-2-butene", "3-Methyl-1-butene", "2-Methylbutane"], 1, "Elimination gives the trisubstituted alkene 2-methyl-2-butene as major.", "CCC(C)(C)O"),
  organicMcq("O3-Q33", "org-3", "In dehydration of 2-butanol, which alkene is minor?", ["1-Butene", "2-Butene", "Isobutylene", "1,3-Butadiene"], 0, "2-Butene is major; the less substituted terminal 1-butene is minor."),
  organicMcq("O3-Q34", "org-3", "Which alkene is more stable?", ["Propene", "2-Methylpropene", "Ethene", "They are equally stable"], 1, "2-Methylpropene is disubstituted, whereas propene is monosubstituted."),
  organicMcq("O3-Q35", "org-3", "What is the product of propene plus HCl?", ["1-Chloropropane", "2-Chloropropane", "1,2-Dichloropropane", "Propanol"], 1, "Markovnikov addition places Cl on the more substituted carbon.", null, "CC(Cl)C"),
  organicMcq("O3-Q36", "org-3", "What is the product of 2-methylpropene plus HI?", ["1-Iodo-2-methylpropane", "2-Iodo-2-methylpropane", "1-Iodobutane", "2-Iodobutane"], 1, "Protonation gives the tertiary carbocation, followed by iodide attack.", null, "CC(C)(C)I"),
  organicMcq("O3-Q37", "org-3", "What is the major product of 1-pentene plus HBr?", ["1-Bromopentane", "2-Bromopentane", "3-Bromopentane", "1,2-Dibromopentane"], 1, "Ordinary HBr addition follows Markovnikov's rule.", "CCCC=C"),
  organicMcq("O3-Q38", "org-3", "What alcohol forms when 1-butene undergoes acid-catalyzed hydration?", ["1-Butanol", "2-Butanol", "2-Methyl-1-propanol", "Butanal"], 1, "Water adds with OH on the more substituted carbon.", null, "CCC(O)C"),
  organicMcq("O3-Q39", "org-3", "What is the product of 2-methylpropene plus H2O/H2SO4?", ["tert-Butyl alcohol", "Isobutyl alcohol", "2-Butanol", "Butanone"], 0, "Markovnikov hydration gives 2-methyl-2-propanol.", null, "CC(C)(C)O"),
  organicMcq("O3-Q40", "org-3", "What is the product of 1-butene plus HBr/H2O2?", ["1-Bromobutane", "2-Bromobutane", "1,2-Dibromobutane", "2-Butanol"], 0, "The Kharasch effect gives anti-Markovnikov 1-bromobutane.", null, "CCCCBr"),
  organicMcq("O3-Q41", "org-3", "Which hydrogen halide shows the Kharasch anti-Markovnikov effect with peroxides?", ["HF", "HCl", "HBr", "HI"], 2, "The lecture's peroxide effect applies specifically to HBr."),
  organicMcq("O3-Q42", "org-3", "What is the product of propene plus Br2/CCl4?", ["1-Bromopropane", "2-Bromopropane", "1,2-Dibromopropane", "1,3-Dibromopropane"], 2, "Bromine adds across the double bond to give a vicinal dibromide.", null, "CC(Br)CBr"),
  organicMcq("O3-Q43", "org-3", "What observation is a positive Br2/CCl4 test for an alkene?", ["Reddish-brown color disappears", "Blue precipitate forms", "Silver mirror forms", "Gas turns limewater milky"], 0, "Consumption of bromine by addition decolorizes the reddish-brown reagent."),
  organicMcq("O3-Q44", "org-3", "What is the product of propene plus H2/Ni?", ["Propane", "Propyne", "2-Propanol", "Cyclopropane"], 0, "Catalytic hydrogenation converts the alkene into an alkane."),
  organicMcq("O3-Q45", "org-3", "Cyclohexene + NBS gives which allylic bromination product?", ["3-Bromocyclohexene", "1,2-Dibromocyclohexane", "1-Bromocyclohexene", "Bromocyclohexane"], 0, "NBS substitutes bromine selectively at the allylic C-3 position without touching the double bond.", "C1=CCCCC1", "BrC1CCCC=C1"),
  organicMcq("O3-Q46", "org-3", "Which conditions convert propene to 3-chloropropene by allylic chlorination?", ["Cl2 at 500°C", "Cl2 in the dark", "HCl/H2O2", "Cold KMnO4"], 0, "High-temperature Cl2 gives allylic substitution, not ordinary double-bond addition."),
  organicMcq("O3-Q47", "org-3", "What is the product of propene plus cold KMnO4?", ["Propanal", "Propanone", "Propane-1,2-diol", "Propane-1,3-diol"], 2, "Syn addition of two OH groups gives a vicinal diol.", null, "CC(O)CO"),
  organicMcq("O3-Q48", "org-3", "What carbonyl product forms from ozonolysis of ethene with O3 then Zn/AcOH?", ["Two molecules of methanal", "One molecule of ethanal", "Two molecules of propanone", "One molecule of ethane"], 0, "Each alkene carbon is CH2, so cleavage gives two HCHO molecules.", null, "C=O"),
  organicMcq("O3-Q49", "org-3", "What are the ozonolysis products of propene?", ["Ethanal and methanal", "Propanal only", "Propanone and methanal", "Two molecules of ethanal"], 0, "CH3CH=CH2 cleaves to CH3CHO and HCHO."),
  organicMcq("O3-Q50", "org-3", "What are the ozonolysis products of 1-butene?", ["Butanal and methanal", "Propanal and methanal", "Ethanal and ethanal", "Butanone and water"], 1, "CH2=CHCH2CH3 gives HCHO and CH3CH2CHO."),
  organicMcq("O3-Q51", "org-3", "What is the carbonyl product from ozonolysis of 2-butene?", ["Two molecules of methanal", "Two molecules of ethanal", "Two molecules of propanone", "Ethanal and propanone"], 1, "Each alkene carbon is CH3CH–, producing two CH3CHO molecules."),
  organicMcq("O3-Q52", "org-3", "What are the ozonolysis products of 2-methylpropene?", ["Propanone and methanal", "Propanal and methanal", "Two molecules of propanone", "Ethanal and methanal"], 0, "(CH3)2C=CH2 gives acetone and formaldehyde."),
  organicReveal("O3-Q53", "org-3", "Predict the single ring-opened dicarbonyl product of 1-methylcyclohexene ozonolysis.", "\\text{6-Oxoheptanal}", "CC(=O)CCCCC=O", "The methyl-bearing alkene carbon becomes a ketone; the other becomes an aldehyde."),
  organicMcq("O3-Q54", "org-3", "An alkene gives propanone and methanal on ozonolysis. Identify the alkene.", ["Propene", "2-Methylpropene", "2-Butene", "2-Methyl-2-butene"], 1, "Join (CH3)2C= and =CH2 to obtain 2-methylpropene."),
  organicMcq("O3-Q55", "org-3", "An alkene gives two molecules of propanal on ozonolysis. Identify it.", ["2-Pentene", "3-Hexene", "2-Hexene", "1-Hexene"], 1, "Join two CH3CH2CH= fragments to form CH3CH2CH=CHCH2CH3."),
  organicReveal("O3-Q56", "org-3", "Reverse ozonolysis: benzaldehyde and acetone arise from which alkene?", "\\text{2-Methyl-1-phenylpropene}", "CC(C)=Cc1ccccc1", "Join the two carbonyl carbons as PhCH=C(CH3)2."),
  organicMcq("O3-Q57", "org-3", "Which pair forms when 2-pentene undergoes O3 then Zn/AcOH?", ["Ethanal and propanal", "Methanal and butanal", "Propanone and ethanal", "Two molecules of propanal"], 0, "Cleavage gives CH3CHO and CH3CH2CHO."),
  organicMcq("O3-Q58", "org-3", "Which step is rate-limiting in E1 dehydration of a secondary alcohol?", ["Protonation of OH", "Loss of water to form a carbocation", "Final deprotonation", "Hydrogenation of C=C"], 1, "Formation of the carbocation by loss of water is the slow step."),
  organicMcq("O3-Q59", "org-3", "Why does HBr add to propene through a secondary rather than primary carbocation?", ["Secondary carbocations are more stable", "Primary carbocations have more alkyl groups", "Bromide repels secondary carbons", "The product must be terminal"], 0, "Carbocation stability is 3° > 2° > 1° > methyl."),
  organicMatch("O3-Q60", "org-3", "Match each alkene reagent to its reaction type.", [
    { term: "Cold KMnO4", match: "Syn vicinal diol formation" },
    { term: "Br2/CCl4", match: "Anti dibromide addition" },
    { term: "H2/Ni", match: "Catalytic reduction to alkane" }
  ], ["Anti-Markovnikov HBr addition", "Allylic substitution"], "These three reagents are distinguished by oxidation, halogen addition, and reduction."),

  // org-4: thirty-two additional alkyne and haloalkane drills.
  organicMcq("O4-Q14", "org-4", "What is the common name of ethyne?", ["Ethylene", "Acetylene", "Methane", "Acetaldehyde"], 1, "HC≡CH is commonly called acetylene.", "C#C"),
  organicMcq("O4-Q15", "org-4", "Name HC≡CCH2CH2CH3.", ["1-Pentene", "1-Pentyne", "2-Pentyne", "Pentane"], 1, "The five-carbon parent has a terminal triple bond: pent-1-yne.", "C#CCCC"),
  organicMcq("O4-Q16", "org-4", "Name the shown alkyne.", ["4-Methyl-1-pentyne", "4-Methyl-2-pentyne", "2-Methyl-3-pentyne", "4-Methyl-2-pentene"], 1, "Number to give the triple bond priority over the methyl substituent.", "CC#CC(C)C"),
  organicMcq("O4-Q17", "org-4", "What is the molecular formula of 1-heptyne?", ["C7H14", "C7H12", "C7H10", "C7H16"], 1, "An acyclic alkyne follows CnH2n−2: C7H12."),
  organicMcq("O4-Q18", "org-4", "What is the geometry around each carbon of a C≡C triple bond?", ["Linear, 180°", "Trigonal planar, 120°", "Tetrahedral, 109.5°", "Bent, 90°"], 0, "The alkyne unit is linear with a 180° bond angle."),
  organicMcq("O4-Q19", "org-4", "Which bonds compose a carbon–carbon triple bond?", ["Three sigma bonds", "One sigma and two pi bonds", "Two sigma and one pi bond", "Three pi bonds"], 1, "A triple bond contains one strong sigma bond and two weaker pi bonds."),
  organicMcq("O4-Q20", "org-4", "Which carbon has 50% s-character in its C–H bond?", ["Alkane carbon", "Alkene carbon", "Terminal alkyne carbon", "Aromatic ring carbon"], 2, "Terminal alkyne carbon is sp; alkene is 33% and alkane is 25% s-character."),
  organicMcq("O4-Q21", "org-4", "Why does NaOH fail to deprotonate a terminal alkyne efficiently in this syllabus?", ["NaOH is not strong enough", "The alkyne has no hydrogen", "NaOH adds bromine", "The product is always an alkane"], 0, "NaNH2 in liquid NH3 is used as the sufficiently strong base."),
  organicMcq("O4-Q22", "org-4", "What forms when acetylene reacts with NaNH2 in liquid NH3?", ["Sodium acetylide", "Sodium ethoxide", "Ethane", "Sodium benzoate"], 0, "Deprotonation of HC≡CH gives HC≡C−Na+."),
  organicMcq("O4-Q23", "org-4", "Acetylene is treated with NaNH2/liquid NH3 and then CH3CH2Br. What is the product?", ["Propyne", "1-Butyne", "2-Butyne", "1-Pentyne"], 1, "Acetylide attacks the primary ethyl halide to give HC≡CCH2CH3.", null, "CCC#C"),
  organicMcq("O4-Q24", "org-4", "Propyne is treated with NaNH2/liquid NH3 and then CH3CH2Br. What is the product?", ["2-Pentyne", "1-Pentyne", "2-Hexyne", "3-Methyl-1-butyne"], 0, "CH3C≡C− adds an ethyl group to form CH3C≡CCH2CH3.", null, "CCC#CC"),
  organicMcq("O4-Q25", "org-4", "1-Butyne is deprotonated and then treated with CH3Br. What is the product?", ["1-Pentyne", "2-Pentyne", "2-Hexyne", "3-Pentyne"], 1, "The acetylide adds one methyl carbon to form CH3CH2C≡CCH3.", null, "CCC#CC"),
  organicMcq("O4-Q26", "org-4", "Which alkyl halide is appropriate for terminal alkyne elongation?", ["Primary RX", "Tertiary RX", "Aryl fluoride only", "Quaternary carbon"], 0, "The acetylide substitution uses a primary alkyl halide."),
  organicReveal("O4-Q27", "org-4", "Give the two-step conversion of ethene to ethyne.", "\\text{1) Br}_2/\\text{CCl}_4\\text{; 2) two mol NaNH}_2/\\text{liquid NH}_3", "C#C", "First make the vicinal dibromide, then eliminate two HBr molecules."),
  organicReveal("O4-Q28", "org-4", "Give the two-step conversion of propene to propyne.", "\\text{1) Br}_2/\\text{CCl}_4\\text{; 2) two mol NaNH}_2/\\text{liquid NH}_3", "CC#C", "Brominate C=C, then perform double dehydrohalogenation."),
  organicMcq("O4-Q29", "org-4", "What is the product of propyne plus two moles of HBr?", ["1,1-Dibromopropane", "2,2-Dibromopropane", "1,2-Dibromopropane", "1,3-Dibromopropane"], 1, "Two Markovnikov additions put both bromines on C-2.", null, "CC(Br)(Br)C"),
  organicMcq("O4-Q30", "org-4", "What is the product of 1-butyne plus two moles of HCl?", ["1,1-Dichlorobutane", "2,2-Dichlorobutane", "1,2-Dichlorobutane", "2,3-Dichlorobutane"], 1, "Both chlorines attach to the more substituted C-2.", null, "CCC(C)(Cl)Cl"),
  organicMcq("O4-Q31", "org-4", "What is the product of acetylene plus two moles of Br2?", ["1,2-Dibromoethene", "1,1,2,2-Tetrabromoethane", "1,1-Dibromoethane", "Bromoethane"], 1, "Two bromine molecules add across the triple bond to give a tetrabromide.", null, "BrC(Br)C(Br)Br"),
  organicMcq("O4-Q32", "org-4", "What is the final product of exhaustive hydrogenation of 2-butyne with H2/Ni?", ["cis-2-Butene", "trans-2-Butene", "Butane", "2-Butanol"], 2, "Full catalytic reduction consumes both pi bonds to give butane."),
  organicMcq("O4-Q33", "org-4", "What stereochemistry results from 3-hexyne + H2 / Lindlar catalyst?", ["cis-3-Hexene", "trans-3-Hexene", "Hexane", "1-Hexene"], 0, "Lindlar poisoned catalyst delivers syn addition to yield cis-3-hexene.", "CCC#CCC", "CC/C=C\\CC"),
  organicMcq("O4-Q34", "org-4", "What stereochemistry results from 3-hexyne + Na / liquid NH3?", ["cis-3-Hexene", "trans-3-Hexene", "Hexane", "2-Hexyne"], 1, "Dissolving-metal reduction adds hydrogens anti to yield trans-3-hexene.", "CCC#CCC", "CC/C=C/CC"),
  organicMcq("O4-Q35", "org-4", "Which reagent converts an alkane into a chloroalkane?", ["Cl2/UV", "HCl alone", "NaCl/acetone", "Cold KMnO4"], 0, "Free-radical chlorination substitutes alkane hydrogens under UV."),
  organicMcq("O4-Q36", "org-4", "What is the product of ethanol plus HBr?", ["Bromoethane", "Chloroethane", "Ethene only", "Ethoxyethane"], 0, "The OH group is replaced by Br, with water as the other product."),
  organicMcq("O4-Q37", "org-4", "Which hydrogen halide is most reactive in converting alcohols to haloalkanes?", ["HF", "HCl", "HBr", "HI"], 3, "The lecture order is HI > HBr > HCl > HF."),
  organicMcq("O4-Q38", "org-4", "Which set lists all products of ethanol plus SOCl2?", ["Chloroethane, SO2, HCl", "Ethanol, SO3, H2", "Ethene, SO2, H2O", "Chloroethane, POCl3, HCl"], 0, "ROH + SOCl2 → RCl + SO2 + HCl."),
  organicMcq("O4-Q39", "org-4", "What is the SN1 rate law?", ["rate = k[RX][Nu−]", "rate = k[RX]", "rate = k[Nu−]²", "rate is independent of RX"], 1, "Only substrate ionization occurs in the slow step."),
  organicMcq("O4-Q40", "org-4", "What is the SN2 rate law?", ["rate = k[RX]", "rate = k[RX][Nu−]", "rate = k[Nu−] only", "rate = k[RX]²"], 1, "The single bimolecular step involves both reactants."),
  organicMcq("O4-Q41", "org-4", "Which species forms as an intermediate in SN1?", ["Carbocation", "Transition state only", "Alkyne", "Phenoxide"], 0, "Slow loss of the leaving group gives a carbocation intermediate."),
  organicMcq("O4-Q42", "org-4", "What occurs in the single SN2 step?", ["Frontside attack with carbocation", "Backside attack through a transition state", "Two separate carbocation steps", "Electrophilic addition"], 1, "Bond formation and leaving-group departure occur simultaneously."),
  organicMatch("O4-Q43", "org-4", "Match each substitution pathway to its favored solvent and substrate trend.", [
    { term: "SN1", match: "Water/alcohol; 3° > 2° > 1°" },
    { term: "SN2", match: "Acetone/DMF; 1° > 2° > 3°" },
    { term: "Leaving-group rate", match: "I > Br > Cl > F" }
  ], ["1° > 3° for SN1", "F > I"], "Solvent, sterics, and leaving-group ability distinguish the two mechanisms."),
  organicMcq("O4-Q44", "org-4", "What is the product of bromoethane plus NaOCH3?", ["Methoxyethane", "Ethanol", "Dimethyl ether", "Ethene only"], 0, "Methoxide performs SN2 substitution to give CH3CH2OCH3.", null, "CCOC"),
  organicMcq("O4-Q45", "org-4", "What organic product forms when bromoethane reacts with NH3?", ["Ethylamine", "Acetonitrile", "Ethanol", "Methoxyethane"], 0, "Ammonia substitutes for bromide to give ethylamine.", null, "CCN"),

  // org-5: forty-four additional aromaticity, SE, and nomenclature drills.
  organicMcq("O5-Q17", "org-5", "What is the molecular formula of benzene?", ["C6H12", "C6H6", "C6H14", "C8H8"], 1, "Benzene is C6H6.", "c1ccccc1"),
  organicMcq("O5-Q18", "org-5", "What is the length of each carbon–carbon bond in benzene?", ["1.34 Å", "1.40 Å", "1.46 Å", "Alternating 1.34 and 1.46 Å"], 1, "All bonds are equal and intermediate between double 1.34 Å and single 1.46 Å."),
  organicMcq("O5-Q19", "org-5", "What best describes the real structure of benzene?", ["One frozen Kekulé form", "A resonance hybrid with delocalized pi electrons", "A non-planar ring", "Three isolated double bonds"], 1, "The two Kekulé contributors represent one delocalized resonance hybrid."),
  organicMcq("O5-Q20", "org-5", "What is the consequence of benzene's resonance energy?", ["Lower stability than cyclohexatriene", "Extra thermodynamic stability", "Only addition reactions", "Unequal bond lengths"], 1, "Delocalization gives benzene unusual stability and favors substitution."),
  organicMcq("O5-Q21", "org-5", "Classify cyclopropenyl cation.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Non-cyclic"], 0, "It is cyclic, planar, conjugated, and has 2 pi electrons with n = 0."),
  organicMcq("O5-Q22", "org-5", "Why is cyclopropene non-aromatic?", ["It has 4 pi electrons", "It contains an sp3 CH2 carbon", "It is not cyclic", "It is a cation"], 1, "The sp3 carbon interrupts full conjugation."),
  organicMcq("O5-Q23", "org-5", "Classify cyclopropenyl anion.", ["Aromatic with 2 pi electrons", "Anti-aromatic with 4 pi electrons", "Non-aromatic because acyclic", "Aromatic with 6 pi electrons"], 1, "It is planar and conjugated but has 4 pi electrons."),
  organicMcq("O5-Q24", "org-5", "Classify cyclobutadienyl dication.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Saturated"], 0, "Loss of two electrons leaves 2 pi electrons, satisfying 4n + 2 with n = 0."),
  organicMcq("O5-Q25", "org-5", "Classify cyclobutadiene.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Non-conjugated"], 1, "It is cyclic, planar, conjugated, and has 4 pi electrons."),
  organicMcq("O5-Q26", "org-5", "Classify cyclopentadienyl anion.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Non-planar"], 0, "The anion has 6 pi electrons and is fully conjugated."),
  organicMcq("O5-Q27", "org-5", "Why is cyclopentadiene non-aromatic?", ["It has 8 pi electrons", "An sp3 CH2 interrupts conjugation", "It is acyclic", "It has a positive charge"], 1, "The saturated CH2 carbon prevents continuous overlap."),
  organicMcq("O5-Q28", "org-5", "Classify cyclopentadienyl cation.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Saturated"], 1, "The planar conjugated cation has 4 pi electrons."),
  organicMcq("O5-Q29", "org-5", "Classify benzene by Hückel's rule.", ["Aromatic with 6 pi electrons", "Anti-aromatic with 6 pi electrons", "Non-aromatic with 4 pi electrons", "Anti-aromatic with 8 pi electrons"], 0, "Six pi electrons satisfy 4n + 2 for n = 1."),
  organicMcq("O5-Q30", "org-5", "Classify tropylium cation, C7H7+.", ["Aromatic", "Anti-aromatic", "Non-aromatic", "Non-conjugated"], 0, "It is cyclic, planar, conjugated, and has 6 pi electrons."),
  organicMcq("O5-Q31", "org-5", "Why is cycloheptatriene non-aromatic?", ["It has an sp3 CH2 carbon", "It has only 2 pi electrons", "It is acyclic", "It has a full positive charge"], 0, "The saturated CH2 interrupts full conjugation."),
  organicMcq("O5-Q32", "org-5", "Classify cycloheptatrienyl anion.", ["Aromatic with 6 pi electrons", "Anti-aromatic with 8 pi electrons", "Non-aromatic because non-planar", "Non-aromatic because acyclic"], 1, "The planar conjugated anion has 8 pi electrons."),
  organicMcq("O5-Q33", "org-5", "Which structural feature makes cyclooctatetraene non-aromatic?", ["An sp3 CH2", "A tub-shaped non-planar ring", "Only 2 pi electrons", "A positive charge"], 1, "The tub conformation avoids planarity and continuous conjugation."),
  organicMcq("O5-Q34", "org-5", "How does cyclooctatetraene react with Br2?", ["Aromatic substitution", "Alkene-like addition", "No reaction under any conditions", "Benzylic oxidation"], 1, "Its non-aromatic double bonds behave like ordinary alkene bonds."),
  organicMcq("O5-Q35", "org-5", "Which value of n gives 6 pi electrons in Hückel's 4n + 2 rule?", ["0", "1", "2", "1/2"], 1, "4(1) + 2 = 6."),
  organicMcq("O5-Q36", "org-5", "Which pi-electron count is a 4n count associated with anti-aromaticity in a planar conjugated ring?", ["2", "4", "6", "10"], 1, "Four is 4n for n = 1; 2, 6, and 10 are 4n + 2 counts."),
  organicMcq("O5-Q37", "org-5", "Which reagent mixture nitrates benzene?", ["HNO3/H2SO4", "H2SO4 only", "HNO2/NaOH", "NH3/AlCl3"], 0, "Concentrated nitric and sulfuric acids generate nitronium ion."),
  organicMcq("O5-Q38", "org-5", "What is the electrophile in benzene nitration?", ["NO2+", "NO3−", "SO3", "CH3+"], 0, "Nitronium cation NO2+ attacks the ring."),
  organicMcq("O5-Q39", "org-5", "What is the product of benzene nitration?", ["Aniline", "Nitrobenzene", "Benzoic acid", "Phenol"], 1, "A nitro group replaces one aromatic hydrogen.", null, "[O-][N+](=O)c1ccccc1"),
  organicMcq("O5-Q40", "org-5", "Which reagent is used for benzene sulfonation?", ["Fuming H2SO4", "Dilute NaOH", "SOCl2", "HNO3 only"], 0, "Fuming sulfuric acid supplies SO3."),
  organicMcq("O5-Q41", "org-5", "What is the active electrophile in sulfonation?", ["SO2", "SO3", "HSO4−", "H3O+"], 1, "SO3 is the required electrophile; its detailed mechanism is not tested."),
  organicMcq("O5-Q42", "org-5", "What is the product and key reversibility feature of benzene sulfonation?", ["Benzenesulfonic acid; reversible", "Nitrobenzene; irreversible", "Phenol; reversible", "Benzoic acid; irreversible"], 0, "Sulfonation gives benzenesulfonic acid and is reversible.", null, "O=S(=O)(O)c1ccccc1"),
  organicMcq("O5-Q43", "org-5", "Which reagent system chlorinates benzene?", ["Cl2/FeCl3", "Cl2/UV", "HCl/NaOH", "CH3Cl only"], 0, "FeCl3 activates chlorine for aromatic substitution."),
  organicMcq("O5-Q44", "org-5", "Which reagent system brominates benzene?", ["Br2/FeBr3", "Br2/H2O", "HBr/ROOR", "NBS"], 0, "FeBr3 is the Lewis-acid catalyst for bromination."),
  organicMcq("O5-Q45", "org-5", "Which reagents are required for Friedel–Crafts alkylation of benzene with methyl chloride?", ["CH3Cl/AlCl3", "CH3Cl/FeBr3", "CH3COCl/AlCl3", "CH4/UV"], 0, "The alkyl chloride and Lewis acid AlCl3 are both required."),
  organicMcq("O5-Q46", "org-5", "What product forms when benzene reacts with CH3CH2Cl/AlCl3?", ["Toluene", "Ethylbenzene", "Acetophenone", "Chlorobenzene"], 1, "Friedel–Crafts alkylation installs an ethyl group.", null, "CCc1ccccc1"),
  organicMcq("O5-Q47", "org-5", "Which reagents convert benzene to acetophenone?", ["CH3COCl/AlCl3", "CH3Cl/AlCl3", "CH3COOH/NaOH", "CH3OH/H+"], 0, "Friedel–Crafts acylation uses acetyl chloride and AlCl3."),
  organicMcq("O5-Q48", "org-5", "What is the acylation electrophile generated from CH3COCl/AlCl3?", ["CH3+", "CH3CO+", "NO2+", "Cl−"], 1, "The resonance-stabilized acylium cation is CH3C+=O."),
  organicMcq("O5-Q49", "org-5", "Name the product PhCOCH3 of benzene acetylation.", ["Benzaldehyde", "Acetophenone", "Benzoic acid", "Anisole"], 1, "Acetophenone is 1-phenylethanone.", "CC(=O)c1ccccc1"),
  organicMcq("O5-Q50", "org-5", "Why is electrophile addition to benzene slow in an SE mechanism?", ["It temporarily destroys aromaticity", "It forms an alkane", "It requires no energy", "It produces two rings"], 0, "Formation of the sigma complex interrupts aromatic stabilization."),
  organicMcq("O5-Q51", "org-5", "What is the role of the final deprotonation step in SE?", ["Destroy the ring", "Restore aromaticity", "Add a second electrophile", "Reduce benzene"], 1, "Loss of H+ restores the aromatic pi system."),
  organicMcq("O5-Q52", "org-5", "Which catalyst is regenerated at the end of benzene bromination?", ["FeBr3", "AlCl4−", "Ni", "Pd"], 0, "FeBr4− removes H+ and regenerates FeBr3 while forming HBr."),
  organicMcq("O5-Q53", "org-5", "Why is the acylium ion resonance-stabilized?", ["Charge is delocalized between C and O", "It contains benzene", "It has four alkyl groups", "It is an anion"], 0, "CH3–C+=O ↔ CH3–C≡O+ distributes the positive charge."),
  organicMcq("O5-Q54", "org-5", "What is the name of C6H5Br?", ["Bromocyclohexane", "Bromobenzene", "Benzyl bromide", "m-Dibromobenzene"], 1, "A bromine directly attached to benzene gives bromobenzene.", "Brc1ccccc1"),
  organicMcq("O5-Q55", "org-5", "What is the name of C6H5NO2?", ["Nitrobenzene", "Aniline", "Benzonitrile", "Nitrocyclohexane"], 0, "The monosubstituted compound is nitrobenzene.", "[O-][N+](=O)c1ccccc1"),
  organicMcq("O5-Q56", "org-5", "What is the common disubstituted name of 1,2-dimethylbenzene?", ["o-Xylene", "m-Xylene", "p-Xylene", "o-Cresol"], 0, "Two methyl groups at 1,2 positions give ortho-xylene.", "Cc1ccccc1C"),
  organicMcq("O5-Q57", "org-5", "What is the ortho/meta/para name of 1,3-dichlorobenzene?", ["o-Dichlorobenzene", "m-Dichlorobenzene", "p-Dichlorobenzene", "Chlorobenzene"], 1, "The 1,3 relationship is meta.", "Clc1cccc(Cl)c1"),
  organicMcq("O5-Q58", "org-5", "Name the shown disubstituted phenol.", ["o-Chlorophenol", "m-Chlorophenol", "p-Chlorophenol", "p-Chloroanisole"], 2, "OH is position 1 and Cl is para at position 4.", "Oc1ccc(Cl)cc1"),
  organicReveal("O5-Q59", "org-5", "Draw p-nitroanisole.", "\\text{p-Nitroanisole}", "COc1ccc([N+](=O)[O-])cc1", "Place OCH3 and NO2 in a 1,4 relationship."),
  organicReveal("O5-Q60", "org-5", "Draw 1-phenylpropane, using phenyl as the chain substituent.", "\\text{1-Phenylpropane}", "CCCc1ccccc1", "Attach the benzene ring to C-1 of propane."),

  // org-6: deep Lectures 9–10 coverage with twenty individual SE product drills.
  organicMcq("O6-Q19", "org-6", "Classify the OH group of phenol in SE.", ["Strong activator; o/p director", "Strong deactivator; meta director", "Weak deactivator; o/p director", "No directing effect"], 0, "Phenol donates by +M and reacts faster than benzene."),
  organicMcq("O6-Q20", "org-6", "Which effect makes aniline a strong activator?", ["−M", "+M lone-pair donation", "Pure −I", "No resonance"], 1, "The NH2 lone pair donates electron density to the ring by resonance."),
  organicMcq("O6-Q21", "org-6", "Classify anisole's OCH3 group.", ["Strong deactivator", "Moderate activator; o/p director", "Weak activator; meta director", "Moderate deactivator; meta director"], 1, "Anisole activates by +M and directs ortho/para."),
  organicMcq("O6-Q22", "org-6", "Classify acetanilide's NHCOCH3 group.", ["Moderate activator; o/p director", "Strong deactivator; meta director", "Pure −I deactivator", "Weak activator; meta director"], 0, "The nitrogen lone pair donates by +M, moderated by the adjacent carbonyl."),
  organicMcq("O6-Q23", "org-6", "Why is toluene a weak activator?", ["CH3 donates by +I", "CH3 withdraws by −M", "CH3 has a lone pair", "CH3 is strongly electronegative"], 0, "Alkyl groups donate electron density through sigma bonds."),
  organicMcq("O6-Q24", "org-6", "How does an activating group change the rate of SE relative to benzene?", ["Slower", "Faster", "No change", "Stops all substitution"], 1, "Activation increases ring electron density and electrophilic attack rate."),
  organicMcq("O6-Q25", "org-6", "What is the usual ortho/para product distribution for an activated ring?", ["Ortho major, para absent", "Para major, ortho minor", "Meta only", "Equal meta and para"], 1, "Para is usually major and ortho minor."),
  organicMcq("O6-Q26", "org-6", "Which effects make nitrobenzene a strong deactivator?", ["+M and +I", "−M and −I", "+M only", "+I only"], 1, "NO2 withdraws by both resonance and induction and directs meta."),
  organicMcq("O6-Q27", "org-6", "Which electronic effect operates in CF3 on trifluoromethylbenzene?", ["Pure strong −I", "+M only", "+I only", "Pure +M"], 0, "CF3 is a strong meta deactivator through induction only."),
  organicMcq("O6-Q28", "org-6", "Where does benzaldehyde direct an incoming electrophile?", ["Ortho", "Meta", "Para only", "No substitution"], 1, "CHO is a moderate −M/−I deactivator and meta director."),
  organicMcq("O6-Q29", "org-6", "Where does benzoic acid direct an incoming electrophile?", ["Ortho/para", "Meta", "Benzylic carbon", "No preferred position"], 1, "COOH is a moderate meta deactivator."),
  organicMcq("O6-Q30", "org-6", "Classify acetophenone's COCH3 substituent.", ["Activator; o/p", "Deactivator; meta", "Activator; meta", "Deactivator; o/p halogen exception"], 1, "The acyl group withdraws by −M/−I and directs meta."),
  organicMcq("O6-Q31", "org-6", "What is the directing class of SO3H in benzenesulfonic acid?", ["Moderate deactivator; meta", "Strong activator; o/p", "Weak activator; o/p", "Deactivator; o/p"], 0, "SO3H withdraws electron density and directs meta."),
  organicMcq("O6-Q32", "org-6", "What is the directing class of CN in benzonitrile?", ["Moderate deactivator; meta", "Strong activator; o/p", "Weak activator; meta", "Halogen exception"], 0, "CN withdraws by −M/−I and directs meta."),
  organicMcq("O6-Q33", "org-6", "How does a meta deactivator affect SE rate?", ["Faster than benzene", "Slower than benzene", "Identical to phenol", "Always instantaneous"], 1, "Reduced electron density slows electrophilic attack."),
  organicMcq("O6-Q34", "org-6", "Classify fluorobenzene in SE.", ["Activator; meta", "Deactivator; o/p", "Activator; o/p only because +I", "Deactivator; meta"], 1, "Fluorine is deactivating overall but its lone pairs direct o/p."),
  organicMcq("O6-Q35", "org-6", "Which relationship explains chlorobenzene's behavior?", ["+I > −M", "−I > +M", "+M > −I with activation", "No inductive effect"], 1, "Inductive withdrawal dominates rate, while resonance donation controls orientation."),
  organicMcq("O6-Q36", "org-6", "Where does bromobenzene direct nitration?", ["Meta only", "Ortho/para", "No reaction", "Side chain"], 1, "Bromine is an o/p director despite being deactivating."),
  organicMcq("O6-Q37", "org-6", "Why is –Cl an unusual substituent on benzene?", ["It activates and directs meta", "It deactivates and directs o/p", "It deactivates and directs meta", "It has no resonance effect"], 1, "Halogens withdraw inductively (deactivating) yet donate lone pairs by resonance (ortho/para-directing)."),
  organicMcq("O6-Q38", "org-6", "Predict the major product of anisole plus HNO3/H2SO4.", ["m-Nitroanisole", "p-Nitroanisole", "Benzoic acid", "p-Bromoanisole"], 1, "OCH3 directs para as the major site.", null, "COc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q39", "org-6", "Predict the major product of anisole plus Br2/FeBr3.", ["p-Bromoanisole", "m-Bromoanisole", "Bromobenzene", "o-Bromophenol only"], 0, "Anisole undergoes SE mainly para.", null, "COc1ccc(Br)cc1"),
  organicMcq("O6-Q40", "org-6", "Predict the major product of toluene nitration.", ["m-Nitrotoluene", "p-Nitrotoluene", "Benzoic acid", "Benzyl nitrate"], 1, "CH3 is an o/p director, with para major.", null, "Cc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q41", "org-6", "Predict the major product of toluene plus Cl2/FeCl3.", ["m-Chlorotoluene", "p-Chlorotoluene", "Benzyl chloride", "Chlorobenzene"], 1, "Ring chlorination occurs mainly para to CH3.", null, "Cc1ccc(Cl)cc1"),
  organicMcq("O6-Q42", "org-6", "Predict the major product of toluene sulfonation with fuming H2SO4.", ["p-Toluenesulfonic acid", "m-Toluenesulfonic acid", "Benzenesulfonic acid", "Benzoic acid"], 0, "SO3H enters mainly para to methyl.", null, "Cc1ccc(S(=O)(=O)O)cc1"),
  organicMcq("O6-Q43", "org-6", "Predict the major product of toluene plus CH3COCl/AlCl3.", ["p-Methylacetophenone", "m-Methylacetophenone", "Benzoic acid", "Acetophenone only"], 0, "Acylation occurs mainly para to CH3.", null, "CC(=O)c1ccc(C)cc1"),
  organicMcq("O6-Q44", "org-6", "Predict the product of benzoic acid nitration.", ["o-Nitrobenzoic acid", "m-Nitrobenzoic acid", "p-Nitrobenzoic acid", "Nitrobenzene"], 1, "COOH directs the incoming nitro group meta.", null, "O=C(O)c1cccc([N+](=O)[O-])c1"),
  organicMcq("O6-Q45", "org-6", "Predict the product of benzoic acid plus Br2/FeBr3.", ["m-Bromobenzoic acid", "p-Bromobenzoic acid", "o-Bromobenzoic acid", "Bromobenzene"], 0, "The carboxyl group directs meta.", null, "O=C(O)c1cccc(Br)c1"),
  organicMcq("O6-Q46", "org-6", "Predict the product orientation for nitrobenzene plus Cl2/FeCl3.", ["Ortho", "Meta", "Para", "Benzylic"], 1, "NO2 directs chlorine meta.", null, "Clc1cccc([N+](=O)[O-])c1"),
  organicMcq("O6-Q47", "org-6", "Nitrobenzene + Br2 / FeBr3 gives which major product?", ["o-Bromonitrobenzene", "p-Bromonitrobenzene", "m-Bromonitrobenzene", "Bromobenzene"], 2, "The strongly deactivating –NO2 group directs electrophilic bromination to the meta position.", "[O-][N+](=O)c1ccccc1", "Brc1cccc([N+](=O)[O-])c1"),
  organicMcq("O6-Q48", "org-6", "Predict the major product of bromobenzene plus Br2/FeBr3.", ["p-Dibromobenzene", "m-Dibromobenzene", "Bromocyclohexane", "Nitrobenzene"], 0, "The existing Br directs the second Br mainly para.", null, "Brc1ccc(Br)cc1"),
  organicMcq("O6-Q49", "org-6", "Predict the major product of bromobenzene plus CH3COCl/AlCl3.", ["p-Bromoacetophenone", "m-Bromoacetophenone", "o-Bromobenzoic acid", "Acetophenone"], 0, "Br directs the incoming acyl group mainly para.", null, "CC(=O)c1ccc(Br)cc1"),
  organicMcq("O6-Q50", "org-6", "Phenol + dilute HNO3 (mononitration) yields which para-predominant isomer?", ["p-Nitrophenol (with o-nitrophenol)", "m-Nitrophenol", "Nitrobenzene", "Picric acid only"], 0, "The strongly activating –OH group directs dilute mononitration to the ortho and para positions.", "Oc1ccccc1", "Oc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q51", "org-6", "Anisole + CH3COCl / AlCl3 gives which major Friedel–Crafts acylation product?", ["p-Methoxyacetophenone", "m-Methoxyacetophenone", "Phenyl acetate", "Acetophenone"], 0, "The strongly activating –OCH3 group directs Friedel–Crafts acylation predominantly para to give p-methoxyacetophenone.", "COc1ccccc1", "COc1ccc(C(=O)C)cc1"),
  organicMcq("O6-Q52", "org-6", "Predict the major product of acetanilide nitration.", ["p-Nitroacetanilide", "m-Nitroacetanilide", "Nitrobenzene", "Aniline"], 0, "NHCOCH3 directs mainly para.", null, "CC(=O)Nc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q53", "org-6", "Predict the major product of acetanilide plus Br2/FeBr3.", ["m-Bromoacetanilide", "p-Bromoacetanilide", "Bromobenzene", "Benzoic acid"], 1, "Bromination occurs mainly para to NHCOCH3.", null, "CC(=O)Nc1ccc(Br)cc1"),
  organicMcq("O6-Q54", "org-6", "Predict the major product orientation for acetanilide plus CH3COCl/AlCl3.", ["Ortho to NHCOCH3 only", "Para to NHCOCH3", "Meta to NHCOCH3", "No orientation"], 1, "The amide substituent directs the second acyl group mainly para.", null, "CC(=O)Nc1ccc(C(C)=O)cc1"),
  organicMcq("O6-Q55", "org-6", "Predict the product of benzaldehyde nitration.", ["m-Nitrobenzaldehyde", "p-Nitrobenzaldehyde", "o-Nitrobenzaldehyde", "Benzoic acid"], 0, "CHO directs nitro meta.", null, "O=Cc1cccc([N+](=O)[O-])c1"),
  organicMcq("O6-Q56", "org-6", "Predict the product of benzaldehyde plus Br2/FeBr3.", ["p-Bromobenzaldehyde", "m-Bromobenzaldehyde", "o-Bromobenzaldehyde", "Benzyl bromide"], 1, "Bromine enters meta to CHO.", null, "O=Cc1cccc(Br)c1"),
  organicMcq("O6-Q57", "org-6", "Benzaldehyde + Cl2 / FeCl3 gives which major product?", ["o-Chlorobenzaldehyde", "p-Chlorobenzaldehyde", "m-Chlorobenzaldehyde", "Chlorobenzene"], 2, "The deactivating –CHO group directs electrophilic chlorination to the meta position.", "O=Cc1ccccc1", "O=Cc1cccc(Cl)c1"),
  organicMcq("O6-Q58", "org-6", "During nitration of p-nitrotoluene, which group controls orientation?", ["NO2", "CH3", "Neither", "The entering NO2"], 1, "The stronger activating group CH3 controls, giving entry ortho to CH3."),
  organicMcq("O6-Q59", "org-6", "Where does nitration occur in p-tert-butyltoluene because of sterics?", ["Ortho to methyl", "Ortho to tert-butyl", "Meta to both groups", "On tert-butyl"], 0, "The electrophile uses the less hindered site ortho to CH3."),
  organicMcq("O6-Q60", "org-6", "In p-cresol nitration, which position is favored?", ["Ortho to OH", "Meta to OH", "On CH3", "Para to OH"], 0, "The stronger activator OH controls orientation; para is occupied, so entry is ortho to OH.", null, "Cc1ccc(O)c([N+](=O)[O-])c1"),
  organicMcq("O6-Q61", "org-6", "Why does plain chlorobenzene resist nucleophilic substitution?", ["The ring electron cloud repels the nucleophile", "It has no chlorine", "It is a strong acid", "It contains an alkyne"], 0, "An unactivated aromatic ring resists direct nucleophilic attack."),
  organicMcq("O6-Q62", "org-6", "Which substituent position activates chlorobenzene toward SN2Ar?", ["NO2 ortho or para to Cl", "CH3 meta to Cl", "CH3 para to Cl", "NO2 meta only"], 0, "An ortho/para nitro group stabilizes the anionic addition intermediate."),
  organicMcq("O6-Q63", "org-6", "What is the product of p-chloronitrobenzene plus NaOH?", ["p-Nitrophenol", "p-Nitroanisole", "Chlorobenzene", "p-Cresol"], 0, "Hydroxide replaces Cl by addition–elimination.", null, "Oc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q64", "org-6", "What is the product of p-chloronitrobenzene plus CH3ONa/CH3OH?", ["p-Nitrophenol", "p-Nitroanisole", "p-Nitrotoluene", "Anisole"], 1, "Methoxide replaces Cl with OCH3.", null, "COc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q65", "org-6", "What is the product of p-chloronitrobenzene plus CH3NH2?", ["N-Methyl-p-nitroaniline", "p-Nitrophenol", "p-Nitroanisole", "Benzylamine"], 0, "Methylamine replaces Cl with NHCH3.", null, "CNc1ccc([N+](=O)[O-])cc1"),
  organicMcq("O6-Q66", "org-6", "What is the first step of SN2Ar addition–elimination?", ["Cl− leaves before attack", "Nucleophile attacks to form an anionic intermediate", "The ring is hydrogenated", "A carbocation forms"], 1, "Addition of the nucleophile forms the resonance-stabilized anion."),
  organicMcq("O6-Q67", "org-6", "What is the second step of SN2Ar addition–elimination?", ["Protonation of NO2", "Loss of Cl− restores aromaticity", "Addition of a second nucleophile", "Oxidation of the ring"], 1, "Elimination of chloride restores the aromatic ring."),
  organicMcq("O6-Q68", "org-6", "What is the product of toluene oxidation with alkaline KMnO4?", ["Benzaldehyde", "Benzoic acid", "Phenol", "Benzyl alcohol"], 1, "The benzylic CH3 has hydrogens and oxidizes to COOH.", null, "O=C(O)c1ccccc1"),
  organicMcq("O6-Q69", "org-6", "What is the product of ethylbenzene oxidation with Na2Cr2O7/H2SO4?", ["Acetophenone", "Benzoic acid", "Phenylacetic acid", "Styrene"], 1, "The entire side chain oxidizes to one carboxyl group on the ring.", null, "O=C(O)c1ccccc1"),
  organicMcq("O6-Q70", "org-6", "What is the product of n-propylbenzene benzylic oxidation?", ["Benzoic acid", "Phenylpropanoic acid", "Propiophenone", "p-Cresol"], 0, "Side-chain length does not change the benzoic acid outcome.", null, "O=C(O)c1ccccc1"),
  organicMcq("O6-Q71", "org-6", "Does isopropylbenzene oxidize to benzoic acid?", ["No, no benzylic carbon", "Yes, its benzylic CH has one H", "No, it is aromatic", "Only to phenol"], 1, "The benzylic carbon has one hydrogen, so oxidation proceeds.", null, "O=C(O)c1ccccc1"),
  organicMcq("O6-Q72", "org-6", "What is the product of isobutylbenzene benzylic oxidation?", ["Benzoic acid", "Isobutyric acid", "Benzaldehyde", "No product because no benzylic H"], 0, "Its benzylic CH2 has hydrogens and gives benzoic acid.", null, "O=C(O)c1ccccc1"),
  organicMcq("O6-Q73", "org-6", "What happens when tert-butylbenzene is subjected to benzylic oxidation conditions?", ["Benzoic acid forms rapidly", "No reaction because no benzylic H", "Phenol forms", "Toluene forms"], 1, "The benzylic carbon is quaternary and lacks the required hydrogen.", "CC(C)(C)c1ccccc1"),
  organicMcq("O6-Q74", "org-6", "Name the arene with an isopropyl group attached to benzene.", ["Isopropylbenzene", "Isobutylbenzene", "n-Propylbenzene", "tert-Butylbenzene"], 0, "The substituent is −CH(CH3)2.", "CC(C)c1ccccc1"),
  organicMcq("O6-Q75", "org-6", "What structural requirement must an alkylbenzene meet for benzylic oxidation to benzoic acid?", ["At least one benzylic H", "A quaternary benzylic C", "A nitro group", "A double bond in the ring"], 0, "The carbon directly attached to the ring must carry hydrogen."),

  // org-7: eighty individual Lectures 11–12 drills; ten retained O6 items bring the unit above 65.
  organicMcq("O7-Q1", "org-7", "Classify ethanol as an alcohol.", ["Primary", "Secondary", "Tertiary", "Quaternary"], 0, "The carbon bearing OH is attached to one carbon."),
  organicMcq("O7-Q2", "org-7", "Classify 2-propanol as an alcohol.", ["Primary", "Secondary", "Tertiary", "Phenolic"], 1, "The carbinol carbon is attached to two carbons.", "CC(O)C"),
  organicMcq("O7-Q3", "org-7", "Classify tert-butyl alcohol.", ["Primary", "Secondary", "Tertiary", "Aromatic"], 2, "The carbinol carbon is attached to three methyl groups.", "CC(C)(C)O"),
  organicMcq("O7-Q4", "org-7", "Name the shown alcohol.", ["1-Pentanol", "2-Pentanol", "3-Pentanol", "2-Hexanol"], 1, "The five-carbon parent has OH at C-2.", "CCCC(O)C"),
  organicMcq("O7-Q5", "org-7", "Name ClCH2CH2CH(Cl)CH2CH2OH.", ["3,5-Dichloropentan-1-ol", "1,3-Dichloropentan-5-ol", "3-Chloropentan-1-ol", "2,4-Dichloropentan-1-ol"], 0, "The principal –OH group defines pentan-1-ol (C-1); chlorines occur at C-3 and C-5.", "OCCC(Cl)CCCl"),
  organicMcq("O7-Q6", "org-7", "Name HOCH2CH2OH.", ["1,2-Ethanediol", "1,3-Propanediol", "Ethanol", "Glycerol"], 0, "Two OH groups on adjacent carbons give ethane-1,2-diol.", "OCCO"),
  organicMcq("O7-Q7", "org-7", "Name HOCH2CH(OH)CH2OH.", ["1,2-Propanediol", "1,2,3-Propanetriol", "1,3-Propanediol", "2-Propanol"], 1, "Three OH groups on propane give propane-1,2,3-triol.", "OCC(O)CO"),
  organicMcq("O7-Q8", "org-7", "Name the shown cyclic alcohol.", ["1-Methylcyclohexanol", "2-Methylcyclohexanol", "Cyclohexylmethanol", "1-Methylcyclohexene"], 0, "OH and methyl share C-1 of cyclohexanol.", "CC1(O)CCCCC1"),
  organicMcq("O7-Q9", "org-7", "Name the six-membered ring bearing one OH group.", ["Cyclohexane", "Cyclohexanol", "Cyclohexanone", "Phenol"], 1, "The saturated ring alcohol is cyclohexanol.", "OC1CCCCC1"),
  organicMcq("O7-Q10", "org-7", "Which has the higher boiling point: ethanol or dimethyl ether?", ["Ethanol", "Dimethyl ether", "Exactly equal", "Neither can boil"], 0, "Ethanol molecules form intermolecular O–H hydrogen bonds."),
  organicMcq("O7-Q11", "org-7", "Why can pure ethers not hydrogen-bond with one another?", ["They have no oxygen", "They have no O–H bond", "They are ionic", "They always contain OH"], 1, "Ether oxygen can accept H-bonds from water, but pure ether lacks an H-bond donor O–H."),
  organicMcq("O7-Q12", "org-7", "What is the product of acid-catalyzed hydration of propene?", ["1-Propanol", "2-Propanol", "Propanal", "Propane"], 1, "Markovnikov addition places OH on C-2.", null, "CC(O)C"),
  organicMcq("O7-Q13", "org-7", "What happens when propene is mixed with water without an acid catalyst?", ["2-Propanol forms", "1-Propanol forms", "No reaction", "Propanone forms"], 2, "Pi-electron and oxygen lone-pair repulsion prevents hydration without H+."),
  organicMcq("O7-Q14", "org-7", "What is the product of acetaldehyde plus NaBH4, then water?", ["Ethanol", "Methanol", "2-Propanol", "Acetic acid"], 0, "Aldehyde reduction gives a primary alcohol.", null, "CCO"),
  organicMcq("O7-Q15", "org-7", "What is the product of acetone plus NaBH4, then water?", ["1-Propanol", "2-Propanol", "Propanal", "Acetic acid"], 1, "Ketone reduction gives a secondary alcohol.", null, "CC(O)C"),
  organicMcq("O7-Q16", "org-7", "What is the product of benzaldehyde plus NaBH4, then water?", ["Benzyl alcohol", "Benzoic acid", "Phenol", "1-Phenylethanol"], 0, "PhCHO is reduced to PhCH2OH.", null, "OCc1ccccc1"),
  organicMcq("O7-Q17", "org-7", "What is the product of cyclohexanone plus NaBH4, then water?", ["Cyclohexanol", "Cyclohexane", "Phenol", "Cyclohexene"], 0, "The ketone becomes the secondary alcohol cyclohexanol.", null, "OC1CCCCC1"),
  organicMcq("O7-Q18", "org-7", "What happens when acetic acid is treated with NaBH4?", ["Ethanol forms", "Methanol forms", "No reduction", "Ethanal only"], 2, "NaBH4 reduces aldehydes and ketones, not carboxylic acids."),
  organicMcq("O7-Q19", "org-7", "What is the product of acetic acid plus LiAlH4, then water?", ["Methanol", "Ethanol", "2-Propanol", "No reaction"], 1, "LiAlH4 reduces carboxylic acids to primary alcohols.", null, "CCO"),
  organicMcq("O7-Q20", "org-7", "What is the product of benzoic acid plus LiAlH4, then water?", ["Phenol", "Benzyl alcohol", "Benzaldehyde", "Cyclohexanol"], 1, "PhCOOH is reduced to PhCH2OH.", null, "OCc1ccccc1"),
  organicMcq("O7-Q21", "org-7", "What is the product of propanal plus LiAlH4, then water?", ["1-Propanol", "2-Propanol", "Propanoic acid", "1-Butanol"], 0, "The aldehyde gives the corresponding primary alcohol.", null, "CCCO"),
  organicMcq("O7-Q22", "org-7", "What is the product of butanone plus LiAlH4, then water?", ["1-Butanol", "2-Butanol", "Butanal", "2-Methyl-2-propanol"], 1, "The ketone gives 2-butanol.", null, "CCC(O)C"),
  organicMcq("O7-Q23", "org-7", "What is the product of formaldehyde plus NaBH4, then water?", ["Methanol", "Ethanol", "Formic acid", "Ethylene glycol"], 0, "HCHO is reduced to CH3OH.", null, "CO"),
  organicMcq("O7-Q24", "org-7", "What is the product of pentan-3-one plus NaBH4, then water?", ["Pentan-1-ol", "Pentan-2-ol", "Pentan-3-ol", "Pentanal"], 2, "The ketone carbon becomes the secondary alcohol center.", null, "CCC(O)CC"),
  organicMcq("O7-Q25", "org-7", "What is the product of phenylacetaldehyde plus LiAlH4, then water?", ["1-Phenylethanol", "2-Phenylethanol", "Benzyl alcohol", "Benzoic acid"], 1, "PhCH2CHO is reduced to PhCH2CH2OH.", null, "OCCc1ccccc1"),
  organicMcq("O7-Q26", "org-7", "How is CH3MgBr prepared?", ["CH3Br + Mg in THF", "CH3OH + NaOH", "CH4 + Br2/UV", "CH3COOH + PCC"], 0, "Methyl bromide reacts with magnesium in dry THF."),
  organicMcq("O7-Q27", "org-7", "Formaldehyde reacts with CH3MgBr, then H2O. What is the alcohol?", ["Methanol", "Ethanol", "2-Propanol", "tert-Butanol"], 1, "The Grignard adds one methyl carbon to formaldehyde, giving ethanol.", null, "CCO"),
  organicMcq("O7-Q28", "org-7", "Acetaldehyde reacts with CH3MgBr, then H2O. What is the alcohol?", ["Ethanol", "2-Propanol", "2-Butanol", "tert-Butanol"], 1, "An aldehyde other than formaldehyde gives a secondary alcohol.", null, "CC(O)C"),
  organicMcq("O7-Q29", "org-7", "Propanal reacts with CH3MgBr, then H2O. Name the product.", ["1-Butanol", "2-Butanol", "2-Pentanol", "2-Methyl-2-propanol"], 1, "CH3CH2CHO plus CH3− gives CH3CH2CH(OH)CH3.", null, "CCC(O)C"),
  organicMcq("O7-Q30", "org-7", "Acetone reacts with CH3MgBr, then H2O. Name the product.", ["2-Propanol", "2-Methyl-2-propanol", "2-Butanol", "2-Methyl-2-butanol"], 1, "A ketone gives a tertiary alcohol: tert-butanol.", null, "CC(C)(C)O"),
  organicMcq("O7-Q31", "org-7", "Butanone reacts with CH3MgBr, then H2O. Name the product.", ["2-Methyl-2-butanol", "2-Butanol", "3-Methyl-2-butanol", "2-Pentanol"], 0, "The product is CH3C(OH)(CH3)CH2CH3.", null, "CCC(C)(C)O"),
  organicMcq("O7-Q32", "org-7", "Benzaldehyde reacts with CH3MgBr, then H2O. Name the product.", ["Benzyl alcohol", "1-Phenylethanol", "2-Phenylethanol", "Acetophenone"], 1, "The product is PhCH(OH)CH3.", null, "CC(O)c1ccccc1"),
  organicMcq("O7-Q33", "org-7", "Formaldehyde reacts with CH3CH2MgBr, then H2O. Name the product.", ["Ethanol", "1-Propanol", "2-Propanol", "1-Butanol"], 1, "Formaldehyde plus an ethyl Grignard gives a primary alcohol with one added ethyl group.", null, "CCCO"),
  organicMcq("O7-Q34", "org-7", "Acetone reacts with CH3CH2MgBr, then H2O. Name the product.", ["2-Methyl-2-butanol", "2-Butanol", "3-Pentanol", "2-Methyl-2-propanol"], 0, "The tertiary alcohol has methyl, methyl, and ethyl on the carbinol carbon.", null, "CCC(C)(C)O"),
  organicMcq("O7-Q35", "org-7", "Which starting pair gives 2-butanol by a Grignard reaction?", ["Propanal + CH3MgBr", "Acetone + CH3MgBr", "Formaldehyde + CH3MgBr", "Benzaldehyde + CH3MgBr"], 0, "Propanal supplies three carbons and methylmagnesium bromide supplies the fourth."),
  organicMcq("O7-Q36", "org-7", "Which starting pair gives 1-phenylethanol by a Grignard reaction?", ["Benzaldehyde + CH3MgBr", "Acetophenone + CH3MgBr", "Formaldehyde + PhMgBr", "Benzoic acid + CH3MgBr"], 0, "Benzaldehyde plus methyl Grignard gives PhCH(OH)CH3 after hydrolysis."),
  organicMcq("O7-Q37", "org-7", "What is the organic product of ethanol plus HCl?", ["Chloroethane", "Bromoethane", "Ethene", "Ethoxyethane"], 0, "OH is replaced by Cl and water forms.", null, "CCCl"),
  organicMcq("O7-Q38", "org-7", "What is the product of 1-propanol plus SOCl2?", ["1-Chloropropane", "2-Chloropropane", "Propanal", "Propene"], 0, "SOCl2 converts the primary alcohol to the corresponding alkyl chloride.", null, "CCCCl"),
  organicMcq("O7-Q39", "org-7", "Which products form when ethanol reacts with PCl5?", ["Chloroethane, POCl3, HCl", "Chloroethane, SO2, HCl", "Ethene, H3PO3", "Ethanol, PCl3"], 0, "ROH + PCl5 → RCl + POCl3 + HCl."),
  organicMcq("O7-Q40", "org-7", "Complete: 3 CH3CH2OH + PCl3 →", ["3 CH3CH2Cl + H3PO3", "CH3CH2Cl + POCl3", "3 CH3CH2Br + H3PO4", "3 CH3CHO + HCl"], 0, "Three alcohol molecules give three alkyl chlorides and phosphorous acid."),
  organicMcq("O7-Q41", "org-7", "What forms when ethanol reacts with sodium metal?", ["Sodium ethoxide and H2", "Sodium hydroxide and ethane", "Ethanal and NaH", "Ethyl sodium and water"], 0, "2 EtOH + 2 Na → 2 EtONa + H2."),
  organicMcq("O7-Q42", "org-7", "What ether forms from sodium ethoxide plus CH3I?", ["Methoxyethane", "Ethoxyethane", "Methoxymethane", "1-Propanol"], 0, "Williamson synthesis gives CH3CH2OCH3.", null, "CCOC"),
  organicMcq("O7-Q43", "org-7", "What ether forms from sodium methoxide plus bromoethane?", ["Methoxyethane", "Ethoxyethane", "Methoxymethane", "2-Methoxypropane"], 0, "Methoxide attacks the primary ethyl halide to form ethyl methyl ether.", null, "CCOC"),
  organicMcq("O7-Q44", "org-7", "What is the product of 1-propanol plus PCC?", ["Propanal", "Propanoic acid", "Propanone", "No reaction"], 0, "PCC stops primary alcohol oxidation at the aldehyde.", null, "CCC=O"),
  organicMcq("O7-Q45", "org-7", "What is the product of 1-propanol plus strong KMnO4 oxidation?", ["Propanal", "Propanoic acid", "Propanone", "2-Propanol"], 1, "Strong oxidation carries a primary alcohol to the carboxylic acid.", null, "CCC(=O)O"),
  organicMcq("O7-Q46", "org-7", "What is the product of 2-propanol plus PCC?", ["Propanal", "Propanoic acid", "Propanone", "No reaction"], 2, "Both mild and strong oxidants convert secondary alcohols to ketones.", null, "CC(=O)C"),
  organicMcq("O7-Q47", "org-7", "What is the product of 1-butanol plus PCC?", ["Butanal", "Butanoic acid", "Butanone", "No reaction"], 0, "PCC gives butanal from the primary alcohol.", null, "CCCC=O"),
  organicMcq("O7-Q48", "org-7", "What is the product of 1-butanol plus H2Cr2O7?", ["Butanal", "Butanoic acid", "Butanone", "2-Butanol"], 1, "Strong chromic oxidation gives butanoic acid.", null, "CCCC(=O)O"),
  organicMcq("O7-Q49", "org-7", "What is the product of 2-butanol plus H2Cr2O7?", ["Butanal", "Butanoic acid", "Butanone", "No reaction"], 2, "A secondary alcohol gives a ketone.", null, "CCC(=O)C"),
  organicMcq("O7-Q50", "org-7", "What happens when tert-butyl alcohol is treated with PCC?", ["Butanone forms", "2-Methylpropanal forms", "No reaction", "Isobutyric acid forms"], 2, "The tertiary carbinol carbon has no alpha hydrogen."),
  organicMcq("O7-Q51", "org-7", "What happens when 2-methyl-2-pentanol is treated with strong H2Cr2O7?", ["2-Methylpentanal forms", "2-Methyl-2-pentanone forms", "No reaction", "A primary alcohol forms"], 2, "Tertiary alcohols resist both mild and strong oxidation.", "CCCC(C)(C)O"),
  organicMcq("O7-Q52", "org-7", "What is the product of cyclohexanol plus PCC?", ["Cyclohexanone", "Cyclohexanal", "Benzoic acid", "No reaction"], 0, "Cyclohexanol is secondary and gives cyclohexanone.", null, "O=C1CCCCC1"),
  organicMcq("O7-Q53", "org-7", "Strong oxidation of ethanol with KMnO4 / H2Cr2O7 yields:", ["Acetaldehyde only", "Acetic acid", "Acetone", "Ethene"], 1, "Strong oxidants oxidize primary alcohols like ethanol all the way to the carboxylic acid (acetic acid).", null, "CC(=O)O"),
  organicMcq("O7-Q54", "org-7", "What is the IUPAC name of CH3CH2OCH3?", ["Methoxyethane", "Ethoxyethane", "Methoxymethane", "2-Methoxypropane"], 0, "The ethyl group is the parent chain and OCH3 is methoxy.", "CCOC"),
  organicMcq("O7-Q55", "org-7", "What is the IUPAC name of CH3CH2OCH2CH3?", ["Methoxyethane", "Ethoxyethane", "Ethoxymethane", "Diethyl alcohol"], 1, "One ethyl group is the parent and the other is ethoxy.", "CCOCC"),
  organicMcq("O7-Q56", "org-7", "Name CH3OCH2CH(Br)CH3 using alkoxy nomenclature.", ["2-Bromo-1-methoxypropane", "1-Bromo-2-methoxypropane", "2-Bromomethoxyethane", "2-Bromo-2-methoxypropane"], 0, "The parent is propane with methoxy at C-1 and bromo at C-2.", "COCC(Br)C"),
  organicMcq("O7-Q57", "org-7", "What is the common name of methoxymethane?", ["Dimethyl ether", "Ethyl methyl ether", "Diethyl ether", "Ethylene oxide"], 0, "CH3OCH3 is commonly called dimethyl ether.", "COC"),
  organicMcq("O7-Q58", "org-7", "What is the common name of methoxyethane?", ["Dimethyl ether", "Ethyl methyl ether", "Diethyl ether", "Methyl propyl ether"], 1, "CH3OCH2CH3 contains methyl and ethyl groups.", "CCOC"),
  organicMcq("O7-Q59", "org-7", "What is the IUPAC name of ethylene oxide?", ["Oxirane", "Cyclopropanol", "Ethylene glycol", "Methoxyethane"], 0, "The three-membered cyclic ether is oxirane, commonly ethylene oxide.", "C1CO1"),
  organicMcq("O7-Q60", "org-7", "Heating 2 equivalents of ethanol with conc. H2SO4 at 140°C forms which symmetric ether?", ["Ethoxyethane (diethyl ether)", "Methoxymethane", "Methoxyethane", "Ethene"], 0, "Intermolecular dehydration of ethanol at 140°C gives diethyl ether (whereas 180°C favors elimination to ethene).", null, "CCOCC"),
  organicMcq("O7-Q61", "org-7", "What forms from isobutylene plus CH3OH/H+?", ["tert-Butyl methyl ether", "Ethyl methyl ether", "tert-Butyl alcohol", "Diethyl ether"], 0, "Markovnikov addition gives MTBE, also called 2-methoxy-2-methylpropane.", null, "CC(C)(C)OC"),
  organicMcq("O7-Q62", "org-7", "What products form when dimethyl ether reacts with one mole of HI?", ["Methanol and CH3I", "Two CH3I only", "Ethanol and CH3I", "Methane and water"], 0, "One cleavage gives CH3OH + CH3I."),
  organicMcq("O7-Q63", "org-7", "What products form when ethoxyethane reacts with excess HI?", ["Two CH3CH2I and H2O", "Ethanol only", "CH3I and ethanol", "Ethene and water only"], 0, "Excess HI cleaves both sides to two alkyl iodides and water."),
  organicMcq("O7-Q64", "org-7", "What is the product of ethene plus a peracid, RCOOOH?", ["Oxirane", "Ethylene glycol", "Ethoxyethane", "Ethanol"], 0, "Epoxidation gives ethylene oxide, IUPAC oxirane.", null, "C1CO1"),
  organicMcq("O7-Q65", "org-7", "What is the product of 2-butene plus H2O2/AcOH?", ["2,3-Dimethyloxirane", "2,3-Butanediol", "2-Butanone", "Ethoxyethane"], 0, "The alkene is converted to 2-butene oxide, an epoxide.", null, "CC1OC1C"),
  organicMcq("O7-Q66", "org-7", "What product forms when a vicinal halohydrin is treated with base in the epoxide preparation route?", ["Epoxide", "Alkyne", "Carboxylic acid", "Aromatic ring"], 0, "Intramolecular ring closure gives the three-membered cyclic ether."),
  organicMcq("O7-Q67", "org-7", "What structural feature defines a phenol?", ["OH directly bonded to an aromatic ring", "OH bonded to any saturated carbon", "An ether with two methyls", "A carboxyl group on benzene"], 0, "Phenol is hydroxybenzene, PhOH.", null, "Oc1ccccc1"),
  organicMcq("O7-Q68", "org-7", "What is the systematic name of o-cresol?", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "2-Methoxyphenol"], 0, "Ortho cresol has OH and CH3 at positions 1 and 2.", null, "Cc1ccccc1O"),
  organicMcq("O7-Q69", "org-7", "What is the systematic name of m-cresol?", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "3-Methoxyphenol"], 1, "Meta cresol has a 1,3 OH/CH3 relationship.", null, "Cc1cccc(O)c1"),
  organicMcq("O7-Q70", "org-7", "What is the systematic name of p-cresol?", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "4-Methoxyphenol"], 2, "Para cresol has a 1,4 OH/CH3 relationship.", null, "Cc1ccc(O)cc1"),
  organicMcq("O7-Q71", "org-7", "What forms when phenol reacts with NaOH?", ["Sodium phenoxide and water", "Anisole and water", "Benzyl alcohol", "No reaction"], 0, "Phenol is acidic enough to form PhONa with NaOH.", null, "[Na+].[O-]c1ccccc1"),
  organicMcq("O7-Q72", "org-7", "Why is phenol more acidic than ethanol?", ["Phenoxide is resonance-stabilized", "Ethoxide is aromatic", "Phenol has no oxygen", "Ethanol is ionic"], 0, "The phenoxide negative charge delocalizes into the aromatic ring."),
  organicMcq("O7-Q73", "org-7", "How does a para NO2 group affect phenol acidity?", ["Increases acidity", "Decreases acidity", "No effect", "Removes oxygen"], 0, "The electron-withdrawing nitro group stabilizes phenoxide."),
  organicMcq("O7-Q74", "org-7", "How does a para CH3 group affect phenol acidity?", ["Increases acidity strongly", "Decreases acidity", "No effect", "Converts it to an alcohol"], 1, "The electron-donating methyl group destabilizes phenoxide relative to unsubstituted phenoxide."),
  organicMcq("O7-Q75", "org-7", "Which acidity order is correct?", ["p-Cresol > phenol > p-nitrophenol", "p-Nitrophenol > phenol > p-cresol", "Phenol > p-nitrophenol > p-cresol", "All are equally acidic"], 1, "Electron withdrawal increases acidity; electron donation decreases it."),
  organicMcq("O7-Q76", "org-7", "What is the product of phenol plus CH3COCl?", ["Phenyl acetate", "Anisole", "Aspirin", "Benzoic acid"], 0, "Phenol acylation gives PhOCOCH3 plus HCl.", null, "CC(=O)Oc1ccccc1"),
  organicMcq("O7-Q77", "org-7", "Which sequence is Kolbe's synthesis of salicylic acid from phenol?", ["NaOH/CO2, then HCl", "CH3I, then NaOH", "KMnO4, then PCC", "Br2/FeBr3, then HCl"], 0, "Carboxylation with NaOH/CO2 followed by acidification gives salicylic acid."),
  organicMcq("O7-Q78", "org-7", "What is the structure of salicylic acid?", ["o-Hydroxybenzoic acid", "p-Methylphenol", "Phenyl acetate", "Benzenesulfonic acid"], 0, "Salicylic acid has adjacent OH and COOH groups.", null, "O=C(O)c1ccccc1O"),
  organicMcq("O7-Q79", "org-7", "Which reagent converts salicylic acid to Aspirin?", ["Acetic anhydride", "NaBH4", "Fuming H2SO4", "NBS"], 0, "Acetylation of the phenolic OH gives acetylsalicylic acid."),
  organicMcq("O7-Q80", "org-7", "What is the chemical name of Aspirin?", ["Acetylsalicylic acid", "Benzoic acid", "Phenyl acetate", "Sodium phenoxide"], 0, "Aspirin is acetylsalicylic acid.", "CC(=O)Oc1ccccc1C(=O)O"),

  // org-oral: every common name and Final Revision conversion as a separate rapid-fire item.
  organicMcq("OR-Q13", "org-oral", "Which common name corresponds to ethene?", ["Ethylene", "Propylene", "Acetylene", "Isobutylene"], 0, "Ethylene is the common name of ethene.", "C=C"),
  organicMcq("OR-Q14", "org-oral", "Which common name corresponds to propene?", ["Ethylene", "Propylene", "Isobutylene", "Acetylene"], 1, "Propylene is CH3CH=CH2.", "CC=C"),
  organicMcq("OR-Q15", "org-oral", "Which common name corresponds to 2-methylpropene?", ["Propylene", "Isobutane", "Isobutylene", "Acetylene"], 2, "Isobutylene is CH2=C(CH3)2.", "CC(C)=C"),
  organicMcq("OR-Q16", "org-oral", "Which common name corresponds to ethyne?", ["Ethylene", "Acetylene", "Propylene", "Methane"], 1, "Acetylene is HC≡CH.", "C#C"),
  organicMcq("OR-Q17", "org-oral", "Identify the common name of PhNH2.", ["Phenol", "Aniline", "Acetanilide", "Benzylamine"], 1, "Aniline is aminobenzene.", "Nc1ccccc1"),
  organicMcq("OR-Q18", "org-oral", "Identify the common name of PhCH3.", ["Toluene", "Anisole", "Phenol", "Xylene"], 0, "Toluene is methylbenzene.", "Cc1ccccc1"),
  organicMcq("OR-Q19", "org-oral", "Identify the common name of PhOCH3.", ["Phenol", "Anisole", "Aniline", "Cresol"], 1, "Anisole is methoxybenzene.", "COc1ccccc1"),
  organicMcq("OR-Q20", "org-oral", "Identify the common name of PhOH.", ["Anisole", "Phenol", "Cresol", "Benzyl alcohol"], 1, "Phenol is hydroxybenzene.", "Oc1ccccc1"),
  organicMcq("OR-Q21", "org-oral", "Identify o-cresol.", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "Methoxybenzene"], 0, "o-Cresol has adjacent OH and CH3 groups.", null, "Cc1ccccc1O"),
  organicMcq("OR-Q22", "org-oral", "Identify m-cresol.", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "3-Methoxyphenol"], 1, "m-Cresol is 3-methylphenol.", null, "Cc1cccc(O)c1"),
  organicMcq("OR-Q23", "org-oral", "Identify p-cresol.", ["2-Methylphenol", "3-Methylphenol", "4-Methylphenol", "4-Methoxyphenol"], 2, "p-Cresol is 4-methylphenol.", null, "Cc1ccc(O)cc1"),
  organicMcq("OR-Q24", "org-oral", "Identify the common name of PhCOCH3.", ["Benzaldehyde", "Acetophenone", "Acetanilide", "Benzoic acid"], 1, "Acetophenone is methyl phenyl ketone.", "CC(=O)c1ccccc1"),
  organicMcq("OR-Q25", "org-oral", "Identify the common name of PhNHCOCH3.", ["Aniline", "Acetanilide", "Acetophenone", "Benzamide"], 1, "Acetanilide is N-phenylethanamide.", "CC(=O)Nc1ccccc1"),
  organicMcq("OR-Q26", "org-oral", "Identify the common name of PhCHO.", ["Benzaldehyde", "Benzoic acid", "Acetophenone", "Benzyl alcohol"], 0, "Benzaldehyde is benzenecarbaldehyde.", "O=Cc1ccccc1"),
  organicMcq("OR-Q27", "org-oral", "Identify the common name of PhCOOH.", ["Benzaldehyde", "Benzoic acid", "Phenol", "Salicylic acid"], 1, "Benzoic acid is benzenecarboxylic acid.", "O=C(O)c1ccccc1"),
  organicMcq("OR-Q28", "org-oral", "Identify the common name of CH3OCH3.", ["Ethyl methyl ether", "Dimethyl ether", "Diethyl ether", "Ethylene oxide"], 1, "Methoxymethane is dimethyl ether.", "COC"),
  organicMcq("OR-Q29", "org-oral", "Identify the common name of CH3OCH2CH3.", ["Dimethyl ether", "Ethyl methyl ether", "Diethyl ether", "Ethylene oxide"], 1, "Methoxyethane is ethyl methyl ether.", "CCOC"),
  organicMcq("OR-Q30", "org-oral", "Identify the common name of oxirane.", ["Ethylene glycol", "Ethylene oxide", "Dimethyl ether", "Epoxyethanol"], 1, "Oxirane is commonly called ethylene oxide.", "C1CO1"),
  organicMcq("OR-Q31", "org-oral", "Final Revision conversion: propane → 2-bromopropane. Choose the reagent.", ["Br2/UV", "HBr", "NBS", "Cl2/UV"], 0, "Selective bromination substitutes the secondary hydrogen."),
  organicMcq("OR-Q32", "org-oral", "Final Revision conversion: propane → 2-chloropropane plus 1-chloropropane. Choose the reagent.", ["Br2/UV", "Cl2/UV", "HCl", "SOCl2"], 1, "Cl2/UV is non-selective and gives both isomers."),
  organicMcq("OR-Q33", "org-oral", "Final Revision conversion: propene → 2-bromopropane. Choose the reagent.", ["HBr", "HBr/ROOR", "NBS", "Br2/CCl4"], 0, "Ordinary HBr addition is Markovnikov."),
  organicMcq("OR-Q34", "org-oral", "Final Revision conversion: propene → 1-bromopropane. Choose the reagent.", ["HBr", "HBr/H2O2 or ROOR", "NBS", "Br2/UV"], 1, "Peroxides give anti-Markovnikov HBr addition."),
  organicMcq("OR-Q35", "org-oral", "Final Revision conversion: propene → 3-bromopropene. Choose the reagent.", ["HBr", "Br2/CCl4", "NBS", "Cold KMnO4"], 2, "NBS replaces an allylic hydrogen."),
  organicMcq("OR-Q36", "org-oral", "Final Revision conversion: ethylene → ethylene glycol. Choose the reagent.", ["H2/Lindlar", "Cold KMnO4", "O3/Zn", "H2/Ni"], 1, "Cold KMnO4 gives syn vicinal diol formation."),
  organicMcq("OR-Q37", "org-oral", "Final Revision conversion: sodium acetylide → propyne. Choose the second reactant.", ["CH3Cl", "CH3COCl", "Cl2/UV", "NaNH2 only"], 0, "Acetylide is alkylated by methyl chloride."),
  organicMcq("OR-Q38", "org-oral", "Final Revision conversion: benzene → nitrobenzene. Choose the reagents.", ["HNO3/H2SO4", "Fuming H2SO4", "NO2/UV", "NH3/AlCl3"], 0, "Nitration uses mixed nitric and sulfuric acids."),
  organicMcq("OR-Q39", "org-oral", "Final Revision conversion: benzene → bromobenzene. Choose the reagents.", ["Br2/FeBr3", "HBr/ROOR", "NBS", "Br2/UV"], 0, "Aromatic bromination requires FeBr3."),
  organicMcq("OR-Q40", "org-oral", "Final Revision conversion: benzene → toluene. Choose the reagents.", ["CH3Cl/AlCl3", "CH4/UV", "CH3COCl/AlCl3", "CH3OH/H+"], 0, "Friedel–Crafts methylation uses CH3Cl and AlCl3."),
  organicMcq("OR-Q41", "org-oral", "Final Revision conversion: benzene → acetophenone. Choose the reagents.", ["CH3COCl/AlCl3", "CH3Cl/AlCl3", "CH3COOH/NaOH", "CH3CHO/PCC"], 0, "Friedel–Crafts acylation uses acetyl chloride and AlCl3."),
  organicMcq("OR-Q42", "org-oral", "Final Revision conversion: 2-butyne → cis-2-butene. Choose the conditions.", ["H2/Lindlar", "Na/liquid NH3", "Excess H2/Ni", "Cold KMnO4"], 0, "Lindlar gives syn partial reduction."),
  organicMcq("OR-Q43", "org-oral", "Final Revision conversion: 2-butyne → trans-2-butene. Choose the conditions.", ["H2/Lindlar", "Na/liquid NH3", "H2/Ni", "NaNH2/liquid NH3"], 1, "Dissolving sodium gives anti partial reduction."),
  organicMcq("OR-Q44", "org-oral", "Final Revision conversion: phenol → Aspirin. Choose the sequence.", ["NaOH/CO2 then HCl; then acetic anhydride", "CH3I then NaOH", "PCC then KMnO4", "Br2/FeBr3 then acetyl chloride"], 0, "Kolbe synthesis gives salicylic acid, which is then acetylated."),
  organicMcq("OR-Q45", "org-oral", "Final Revision conversion: 2-butanol → 2-butene as major product. Choose the conditions.", ["Conc. H2SO4/180°C", "NaBH4/H2O", "PCC", "H2/Ni"], 0, "Acid-catalyzed dehydration follows Saytzeff's rule."),
  organicMcq("OR-Q46", "org-oral", "Which named rule predicts the more substituted alkene as the major elimination product?", ["Markovnikov's rule", "Saytzeff's rule", "Kharasch effect", "Hückel's rule"], 1, "Saytzeff's rule is summarized as poor gets poorer."),
  organicMcq("OR-Q47", "org-oral", "Which named rule predicts 2-bromopropane from propene plus HBr?", ["Saytzeff's rule", "Markovnikov's rule", "Kharasch effect", "Kolbe's synthesis"], 1, "Markovnikov addition proceeds through the more stable carbocation."),
  organicMcq("OR-Q48", "org-oral", "Which named effect predicts 1-bromopropane from propene plus HBr/ROOR?", ["Kharasch effect", "Saytzeff's rule", "Williamson synthesis", "Friedel–Crafts reaction"], 0, "Kharasch is anti-Markovnikov HBr addition with peroxides."),
  organicMcq("OR-Q49", "org-oral", "Which named catalyst system converts 2-butyne to cis-2-butene?", ["Lindlar catalyst", "Friedel–Crafts catalyst", "Grignard reagent", "PCC"], 0, "H2/Lindlar gives a cis-alkene."),
  organicMcq("OR-Q50", "org-oral", "Which named reaction uses RCl/AlCl3 or RCOCl/AlCl3 on benzene?", ["Williamson synthesis", "Friedel–Crafts alkylation or acylation", "Kolbe synthesis", "Kharasch effect"], 1, "Friedel–Crafts reactions install alkyl or acyl groups on benzene."),
  organicMcq("OR-Q51", "org-oral", "Which named synthesis uses an alkoxide and a primary alkyl halide to make an ether?", ["Kolbe synthesis", "Williamson synthesis", "Friedel–Crafts acylation", "Saytzeff elimination"], 1, "Williamson synthesis forms ROR′ and sodium halide."),
  organicMcq("OR-Q52", "org-oral", "Which named synthesis converts phenol to salicylic acid using NaOH/CO2 then HCl?", ["Williamson synthesis", "Kolbe's synthesis", "Grignard reaction", "Kharasch effect"], 1, "Kolbe carboxylation is the first step toward Aspirin."),
  organicMcq("OR-Q53", "org-oral", "Which named reagent is RMgX and forms alcohols from carbonyl compounds after hydrolysis?", ["Grignard reagent", "Lindlar catalyst", "Tollens reagent", "NBS"], 0, "Grignard reagents add carbon groups to aldehydes and ketones."),
  organicReveal("OR-Q54", "org-oral", "Final Oral true/false: Phenol is a strong deactivator and meta director.", "\\text{False}", null, "Recall phenol's +M donation.", [{ title: "Correction", math: "\\text{Phenol is a strong activator and ortho/para director.}" }]),
  organicReveal("OR-Q55", "org-oral", "Final Oral true/false: SN1 is a two-step mechanism with formation of a carbocation.", "\\text{True}", null, "Separate ionization and nucleophilic attack.", [{ title: "Reason", math: "\\text{Step 1 forms the carbocation; step 2 is nucleophilic attack.}" }]),
  organicReveal("OR-Q56", "org-oral", "Final Oral true/false: Tertiary alkyl halides react faster by SN2.", "\\text{False}", null, "Consider backside steric hindrance.", [{ title: "Correction", math: "\\text{SN2 reactivity is }1^\\circ > 2^\\circ > 3^\\circ" }]),
  organicReveal("OR-Q57", "org-oral", "Final Oral true/false: Allylic chlorination uses Cl2 at 500°C.", "\\text{True}", null, "High temperature favors allylic substitution.", [{ title: "Reason", math: "\\text{Cl}_2/500^\\circ\\text{C replaces an allylic H.}" }]),
  organicReveal("OR-Q58", "org-oral", "Final Oral true/false: Alkanes are unsaturated compounds.", "\\text{False}", null, "Check for pi bonds.", [{ title: "Correction", math: "\\text{Alkanes are saturated and contain only sigma bonds.}" }]),
  organicReveal("OR-Q59", "org-oral", "Final Oral true/false: Cyclobutadiene is aromatic.", "\\text{False}", null, "Count its 4 pi electrons.", [{ title: "Correction", math: "\\text{Cyclobutadiene is anti-aromatic.}" }]),
  organicReveal("OR-Q60", "org-oral", "Final Oral true/false: CH3 is an activator and meta director.", "\\text{False}", null, "Recall the alkyl +I effect.", [{ title: "Correction", math: "\\text{CH}_3\\text{ is a weak activator and ortho/para director.}" }]),
  organicReveal("OR-Q61", "org-oral", "Final Oral true/false: p-Nitrophenol is more acidic than phenol.", "\\text{True}", null, "NO2 stabilizes phenoxide.", [{ title: "Reason", math: "\\text{The electron-withdrawing NO}_2\\text{ group stabilizes phenoxide.}" }]),
  organicReveal("OR-Q62", "org-oral", "Final Oral true/false: Alkenes with cold KMnO4 give a vicinal diol.", "\\text{True}", null, "Two OH groups add syn.", [{ title: "Reason", math: "\\text{Cold KMnO}_4\\text{ breaks only the pi bond and adds two OH groups.}" }]),
  organicReveal("OR-Q63", "org-oral", "Final Oral true/false: Benzene reacts by electrophilic substitution.", "\\text{True}", null, "Substitution preserves aromaticity.", [{ title: "Reason", math: "\\text{Electrophilic substitution restores the aromatic ring.}" }]),
  organicReveal("OR-Q64", "org-oral", "Final Oral true/false: Primary alkyl halides are more reactive than tertiary RX by SN2.", "\\text{True}", null, "Less hindered backside attack is faster.", [{ title: "Reason", math: "\\text{Primary substrates have the least steric hindrance.}" }]),
  organicReveal("OR-Q65", "org-oral", "Final Oral true/false: CF3 is an activator and meta director.", "\\text{False}", null, "CF3 is pure −I.", [{ title: "Correction", math: "\\text{CF}_3\\text{ is a strong deactivator and meta director.}" }]),
  organicReveal("OR-Q66", "org-oral", "Final Oral true/false: Aniline is an activator and ortho/para director.", "\\text{True}", null, "NH2 donates by +M.", [{ title: "Reason", math: "\\text{Aniline is a strong activator through lone-pair donation.}" }]),
  organicReveal("OR-Q67", "org-oral", "Final Oral true/false: Terminal alkynes have acidic protons.", "\\text{True}", null, "The acetylide anion has 50% s-character stabilization.", [{ title: "Reason", math: "\\text{NaNH}_2\\text{ removes the terminal alkyne proton.}" }]),
  organicReveal("OR-Q68", "org-oral", "Final Oral true/false: Cyclopentadienyl anion is anti-aromatic.", "\\text{False}", null, "The anion has 6 pi electrons.", [{ title: "Correction", math: "\\text{Cyclopentadienyl anion is aromatic.}" }]),

  // Official oral draw/name drills that remain inside the active mono-/disubstituted syllabus.
  organicReveal("OR-Q69", "org-oral", "Final Oral: draw 2-methyl-2-pentene.", "\\text{2-Methyl-2-pentene}", "CC(C)=CCC", "Use a five-carbon parent with C=C and CH3 at C-2."),
  organicReveal("OR-Q70", "org-oral", "Final Oral: draw 2-phenylpropan-1-ol.", "\\text{2-Phenylpropan-1-ol}", "CC(CO)c1ccccc1", "Put phenyl on C-2 of the three-carbon alcohol."),
  organicReveal("OR-Q71", "org-oral", "Final Oral: draw m-chlorobenzaldehyde.", "\\text{m-Chlorobenzaldehyde}", "O=Cc1cccc(Cl)c1", "Place Cl meta to CHO."),
  organicReveal("OR-Q72", "org-oral", "Final Oral: draw 1,4-dichlorobenzene.", "\\text{1,4-Dichlorobenzene}", "Clc1ccc(Cl)cc1", "The chlorine atoms are para."),
  organicReveal("OR-Q73", "org-oral", "Final Oral: draw p-methoxytoluene.", "\\text{p-Methoxytoluene}", "COc1ccc(C)cc1", "Place OCH3 para to CH3."),
  organicReveal("OR-Q74", "org-oral", "Final Oral: draw 3-methylcyclohexene.", "\\text{3-Methylcyclohexene}", "CC1C=CCCC1", "Number C=C as C-1/C-2 and place methyl at C-3."),
  organicReveal("OR-Q75", "org-oral", "Final Oral: draw m-nitrobenzoic acid.", "\\text{m-Nitrobenzoic acid}", "O=C(O)c1cccc([N+](=O)[O-])c1", "Place NO2 meta to COOH."),
  organicReveal("OR-Q76", "org-oral", "Final Oral: draw p-hydroxybenzaldehyde.", "\\text{p-Hydroxybenzaldehyde}", "O=Cc1ccc(O)cc1", "Place OH para to CHO."),
  organicReveal("OR-Q77", "org-oral", "Final Oral: draw 4-methoxy-2-pentene.", "\\text{4-Methoxy-2-pentene}", "CC=CC(C)OC", "The parent is pent-2-ene with OCH3 at C-4."),
  organicReveal("OR-Q78", "org-oral", "Final Oral: draw 2-phenylpentane.", "\\text{2-Phenylpentane}", "CCCC(C)c1ccccc1", "Attach phenyl to C-2 of pentane."),
  organicReveal("OR-Q79", "org-oral", "Final Oral: draw 1,2-dimethylcyclopentene.", "\\text{1,2-Dimethylcyclopentene}", "CC1=C(C)CCC1", "Both double-bond carbons carry a methyl group."),
  organicReveal("OR-Q80", "org-oral", "Final Oral: draw 4-methyl-2-pentyne.", "\\text{4-Methyl-2-pentyne}", "CC#CC(C)C", "Give C≡C the lower locant."),
  organicReveal("OR-Q81", "org-oral", "Final Oral: draw 5-methoxy-2-hexyne.", "\\text{5-Methoxy-2-hexyne}", "CC#CCC(C)OC", "Use hex-2-yne and put OCH3 at C-5."),
  organicReveal("OR-Q82", "org-oral", "Final Oral: draw trifluoromethylbenzene.", "\\text{Trifluoromethylbenzene}", "FC(F)(F)c1ccccc1", "Attach CF3 directly to the ring."),
  organicReveal("OR-Q83", "org-oral", "Final Oral: draw p-chloroanisole.", "\\text{p-Chloroanisole}", "COc1ccc(Cl)cc1", "Place Cl para to OCH3."),
  organicReveal("OR-Q84", "org-oral", "Final Oral: draw p-chloronitrobenzene.", "\\text{p-Chloronitrobenzene}", "Clc1ccc([N+](=O)[O-])cc1", "Place NO2 para to Cl."),
  organicMcq("OR-Q85", "org-oral", "Final Oral: name the shown disubstituted toluene.", ["p-Chlorotoluene", "m-Chlorotoluene", "o-Chlorotoluene", "p-Chloroanisole"], 0, "CH3 is C-1 and Cl is para at C-4.", "Cc1ccc(Cl)cc1"),
  organicMcq("OR-Q86", "org-oral", "Final Oral: name the shown alcohol.", ["2-Hexanol", "3-Hexanol", "3-Pentanol", "Hexan-1-ol"], 1, "The six-carbon alcohol is hexan-3-ol.", "CCCC(O)CC"),
  organicMcq("OR-Q87", "org-oral", "Final Oral: name the shown chloroaniline.", ["o-Chloroaniline", "m-Chloroaniline", "p-Chloroaniline", "o-Chlorophenol"], 0, "Cl is ortho to NH2.", "Nc1ccccc1Cl"),
  organicMcq("OR-Q88", "org-oral", "Final Oral: name the shown bromophenol.", ["o-Bromophenol", "m-Bromophenol", "p-Bromophenol", "p-Bromoanisole"], 2, "Br is para to OH.", "Oc1ccc(Br)cc1"),
  organicMcq("OR-Q89", "org-oral", "Final Oral: name the shown alkene.", ["2,3,4-Trimethyl-2-pentene", "2,3,4-Trimethyl-3-pentene", "2,4-Dimethyl-2-hexene", "2-Methyl-2-pentene"], 0, "The pent-2-ene parent has methyl groups at C-2, C-3, and C-4.", "CC(C)=C(C)C(C)C"),
  organicMcq("OR-Q90", "org-oral", "Final Oral: name the shown hydroxybenzoic acid.", ["o-Hydroxybenzoic acid", "m-Hydroxybenzoic acid", "p-Hydroxybenzoic acid", "m-Methoxybenzoic acid"], 1, "OH is meta to COOH.", "O=C(O)c1cccc(O)c1"),
  organicMcq("OR-Q91", "org-oral", "Final Oral: name the shown cycloalkene.", ["1-Methylcyclohexene", "3-Methylcyclohexene", "2-Methylcyclohexene", "Methylcyclohexane"], 0, "The methyl-bearing alkene carbon is C-1.", "CC1=CCCCC1"),
  organicMcq("OR-Q92", "org-oral", "Final Oral: name the shown methoxyalkene.", ["4-Methoxy-2-hexene", "5-Methoxy-2-hexene", "2-Methoxy-4-hexene", "5-Methoxy-1-hexene"], 1, "Double-bond priority gives hex-2-ene with methoxy at C-5.", "CC=CCC(C)OC"),
  organicMcq("OR-Q93", "org-oral", "Final Oral: name the shown bromobenzoic acid.", ["o-Bromobenzoic acid", "m-Bromobenzoic acid", "p-Bromobenzoic acid", "m-Bromobenzaldehyde"], 1, "Br is meta to COOH.", "O=C(O)c1cccc(Br)c1"),
  organicMcq("OR-Q94", "org-oral", "Written-exam strategy: which omission loses a key mark in Friedel–Crafts mechanisms?", ["Writing AlCl3", "Omitting AlCl3", "Showing the sigma complex", "Restoring aromaticity"], 1, "Always include AlCl3 in alkylation and acylation electrophile formation."),
  organicMcq("OR-Q95", "org-oral", "Oral-exam strategy: after classifying aromaticity, what should you state next?", ["Only the final label", "Cyclic/planar/conjugated checks and pi-electron count", "A random reaction mechanism", "Only the molecular weight"], 1, "A full oral answer justifies the label using the structural rules and Hückel count."),
  organicMcq("OR-Q96", "org-oral", "Final Oral completion: 2-propanol + H2Cr2O7 →", ["Propanal", "Acetone", "Propanoic acid", "No reaction"], 1, "The secondary alcohol gives acetone.", null, "CC(=O)C"),
  organicMcq("OR-Q97", "org-oral", "Final Oral completion: CH3Cl + NaOH → product and mechanism?", ["CH3OH; SN2", "CH3OH; SN1", "CH4; SN2", "CH3CN; SN1"], 0, "Methyl chloride undergoes backside SN2 attack to form methanol.", null, "CO"),
  organicMcq("OR-Q98", "org-oral", "Final Oral completion: 1-pentene + HBr/ROOR →", ["1-Bromopentane", "2-Bromopentane", "3-Bromopentane", "1,2-Dibromopentane"], 0, "The Kharasch effect gives the anti-Markovnikov product.", null, "CCCCCBr"),
  organicMcq("OR-Q99", "org-oral", "Final Oral completion: p-chloronitrobenzene + NaOH →", ["p-Nitrophenol", "p-Nitroanisole", "Chlorobenzene", "p-Cresol"], 0, "Hydroxide replaces chloride by SN2Ar addition–elimination.", null, "Oc1ccc([N+](=O)[O-])cc1"),
  organicMcq("OR-Q100", "org-oral", "Final Oral completion: benzene + fuming H2SO4 →", ["Nitrobenzene", "Benzenesulfonic acid", "Phenol", "Benzoic acid"], 1, "Sulfonation installs SO3H.", null, "O=S(=O)(O)c1ccccc1"),
  organicReveal("OR-Q101", "org-oral", "Final Oral completion with mechanism: propene + HBr. State the intermediate and product.", "\\text{Secondary carbocation; 2-bromopropane}", "CC(Br)C", "Protonation precedes bromide attack.", [
    { title: "Step 1", math: "\\text{H}^+\\text{ adds to form the more stable secondary carbocation.}" },
    { title: "Step 2", math: "\\text{Br}^-\\text{ attacks to give 2-bromopropane.}" }
  ]),
  organicMcq("OR-Q102", "org-oral", "Final Oral completion: benzene + Cl2/FeCl3 →", ["Chlorobenzene", "Benzyl chloride", "1,2-Dichloroethane", "Benzoic acid"], 0, "Aromatic chlorination gives chlorobenzene and HCl.", null, "Clc1ccccc1"),
  organicMcq("OR-Q103", "org-oral", "Final Oral completion: CH3Cl + KCN →", ["CH3CN + KCl", "CH3OH + KCl", "CH3NH2 + KCl", "CH3COOH + KCl"], 0, "Cyanide substitutes for chloride by SN2.", null, "CC#N"),
  organicMcq("OR-Q104", "org-oral", "Final Oral completion: 2 ethanol + 2 Na, then CH3I → which ether?", ["Methoxyethane", "Ethoxyethane", "Methoxymethane", "2-Methoxypropane"], 0, "Sodium ethoxide plus methyl iodide gives ethyl methyl ether.", null, "CCOC")
);

const ORGANIC_MOCKS = [
  {
    id: "org-mock-1",
    title: "Full Written Final Exam — Paper A",
    subtitle: "Complete 100-mark BUE Final blueprint across all 12 lectures: MCQs, Common Names, Aromaticity, 1-Step Conversions & all 6 core mechanisms",
    timeMin: 120,
    questionIds: ["O1-Q1","O1-Q2","O1-Q3","O1-Q4","O1-Q5","O2-Q1","O2-Q2","O2-Q3","O2-Q4","O2-Q5","O2-Q6","O2-Q7","O3-Q1","O3-Q2","O3-Q3","O3-Q4","O3-Q5","O3-Q6","O3-Q7","O3-Q8","O4-Q1","O4-Q2","O4-Q3","O4-Q4","O4-Q5","O4-Q6","O5-Q1","O5-Q2","O5-Q3","O5-Q4","O5-Q5","O5-Q6","O5-Q7","O5-Q8","O6-Q1","O6-Q2","O6-Q3","O6-Q4","O6-Q5","O6-Q19","O6-Q20","O6-Q21","O6-Q6","O6-Q7","O6-Q8","O6-Q9","O6-Q10","O6-Q11","O6-Q12","O7-Q1","O7-Q2","O7-Q3","OR-Q1","OR-Q2","OR-Q3","OR-Q4","OR-Q5","OR-Q6","OR-Q13","OR-Q14","OR-Q15","OR-Q16","OR-Q17","OR-Q18","OR-Q19","O3-Q14","O3-Q15","O5-Q11","O5-Q12","O5-Q13","O5-Q14","O2-Q19","O6-Q16","OR-Q11","OR-Q12"]
  },
  {
    id: "org-mock-2",
    title: "Full Written Final Exam — Paper B",
    subtitle: "Second full-length Written Final paper with 75 completely distinct questions spanning Lectures 1–12, nomenclature, structures & reactions",
    timeMin: 120,
    questionIds: ["O1-Q6","O1-Q7","O1-Q8","O1-Q9","O1-Q10","O1-Q11","O2-Q8","O2-Q9","O2-Q10","O2-Q11","O2-Q12","O2-Q13","O2-Q21","O3-Q9","O3-Q10","O3-Q11","O3-Q12","O3-Q13","O3-Q21","O3-Q22","O3-Q23","O3-Q24","O4-Q7","O4-Q14","O4-Q15","O4-Q16","O4-Q17","O4-Q18","O4-Q19","O5-Q9","O5-Q17","O5-Q18","O5-Q19","O5-Q20","O5-Q21","O5-Q22","O5-Q23","O5-Q24","O6-Q22","O6-Q23","O6-Q24","O6-Q25","O6-Q26","O6-Q27","O6-Q28","O6-Q29","O6-Q30","O7-Q4","O7-Q5","O7-Q6","O7-Q7","O7-Q8","O7-Q9","O7-Q10","O7-Q11","O7-Q12","O7-Q13","O7-Q14","O1-Q14","O2-Q14","O2-Q15","O3-Q16","O3-Q17","O4-Q9","O4-Q10","O5-Q15","O5-Q16","O6-Q17","O6-Q18","OR-Q8","OR-Q9","OR-Q20","OR-Q21","OR-Q7","OR-Q10"]
  },
  {
    id: "org-mock-3",
    title: "Full Written Final Exam — Paper C (Distinction)",
    subtitle: "Third full-length Written Final paper with 75 distinct high-yield questions focusing on synthesis, ozonolysis, directing groups & alcohols/phenols",
    timeMin: 120,
    questionIds: ["O1-Q12","O1-Q16","O1-Q17","O1-Q18","O1-Q19","O2-Q22","O2-Q23","O2-Q24","O2-Q25","O2-Q26","O2-Q27","O2-Q28","O3-Q25","O3-Q26","O3-Q27","O3-Q28","O3-Q30","O3-Q31","O3-Q32","O3-Q33","O3-Q34","O4-Q20","O4-Q21","O4-Q22","O4-Q23","O4-Q24","O4-Q25","O4-Q26","O5-Q25","O5-Q26","O5-Q27","O5-Q28","O5-Q29","O5-Q30","O5-Q31","O5-Q32","O5-Q33","O6-Q31","O6-Q32","O6-Q33","O6-Q34","O6-Q35","O6-Q36","O6-Q37","O6-Q38","O6-Q39","O6-Q40","O7-Q15","O7-Q16","O7-Q17","O7-Q18","O7-Q19","O7-Q20","O7-Q21","O7-Q22","O7-Q23","O7-Q24","O7-Q25","O7-Q26","O2-Q16","O2-Q17","O3-Q18","O3-Q19","O4-Q11","O4-Q12","O5-Q59","O5-Q60","OR-Q22","OR-Q23","OR-Q24","OR-Q25","OR-Q26","OR-Q54","OR-Q55","OR-Q56"]
  },
  {
    id: "org-mock-4",
    title: "Lectures 1–6 Deep Mock (Aliphatic & Haloalkanes)",
    subtitle: "60 comprehensive questions covering Bonding, Alkanes, σ/π Bonds, Alkenes (E1/E2, Markovnikov, Ozonolysis), Alkynes & SN1/SN2",
    timeMin: 75,
    questionIds: ["O1-Q11","O1-Q12","O1-Q16","O1-Q17","O1-Q18","O1-Q19","O1-Q20","O1-Q21","O1-Q22","O1-Q23","O1-Q14","O1-Q15","O2-Q13","O2-Q21","O2-Q22","O2-Q23","O2-Q24","O2-Q25","O2-Q26","O2-Q27","O2-Q28","O2-Q29","O2-Q30","O2-Q31","O2-Q32","O2-Q16","O2-Q17","O2-Q18","O3-Q23","O3-Q24","O3-Q25","O3-Q26","O3-Q27","O3-Q28","O3-Q30","O3-Q31","O3-Q32","O3-Q33","O3-Q34","O3-Q35","O3-Q36","O3-Q37","O3-Q17","O3-Q18","O3-Q19","O3-Q20","O4-Q17","O4-Q18","O4-Q19","O4-Q20","O4-Q21","O4-Q22","O4-Q23","O4-Q24","O4-Q25","O4-Q26","O4-Q29","O4-Q11","O4-Q12","O4-Q13"]
  },
  {
    id: "org-mock-5",
    title: "Lectures 7–12 Deep Mock (Aromatic, Directors, Alcohols, Ethers & Phenols)",
    subtitle: "70 comprehensive questions covering Aromaticity, Benzene SE, Directing Groups, SN2Ar, Arenes, Reductions, Grignard, Oxidation, Ethers & Phenols",
    timeMin: 90,
    questionIds: ["O5-Q18","O5-Q19","O5-Q20","O5-Q21","O5-Q22","O5-Q23","O5-Q24","O5-Q25","O5-Q26","O5-Q27","O5-Q28","O5-Q29","O5-Q30","O5-Q31","O5-Q32","O5-Q33","O5-Q34","O5-Q13","O5-Q14","O5-Q15","O6-Q24","O6-Q25","O6-Q26","O6-Q27","O6-Q28","O6-Q29","O6-Q30","O6-Q31","O6-Q32","O6-Q33","O6-Q34","O6-Q35","O6-Q36","O6-Q37","O6-Q38","O6-Q39","O6-Q40","O6-Q41","O6-Q42","O6-Q43","O6-Q14","O6-Q15","O6-Q13","O7-Q6","O7-Q7","O7-Q8","O7-Q9","O7-Q10","O7-Q11","O7-Q12","O7-Q13","O7-Q14","O7-Q15","O7-Q16","O7-Q17","O7-Q18","O7-Q19","O7-Q20","O7-Q21","O7-Q22","O7-Q23","O7-Q24","O7-Q25","O7-Q26","O7-Q27","O7-Q28","O7-Q29","O6-Q16","O6-Q17","O6-Q18"]
  },
  {
    id: "org-mock-6",
    title: "Official Oral Exam Simulator (10 Marks)",
    subtitle: "30 rapid-fire oral questions in Prof. Bassem's exact sheet format: Draw/Name, SN2 ranking, Aromaticity, Complete Equations, T/F & Oral Mechanisms",
    timeMin: 30,
    questionIds: ["OR-Q7","OR-Q8","OR-Q9","OR-Q10","O5-Q15","O5-Q16","O4-Q9","O4-Q13","O5-Q11","O6-Q15","O6-Q17","O6-Q18","OR-Q29","OR-Q30","OR-Q31","OR-Q32","OR-Q33","OR-Q34","OR-Q35","OR-Q36","OR-Q37","OR-Q38","OR-Q59","OR-Q60","OR-Q61","OR-Q62","OR-Q63","OR-Q64","OR-Q65","OR-Q66"]
  }
];
