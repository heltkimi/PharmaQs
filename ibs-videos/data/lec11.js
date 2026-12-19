// PharmaDojo IBS 1 — Lecture 11: Anatomy — Terminology, Body Plan, Bones, Muscles & Joints
(function () {
  const PD = window.PD;
  window.LECTURE_VIDEO_CONFIG = {
    id: "lec11",
    code: "Lecture 11",
    title: "Anatomy: Body Plan, Planes, Bones, Muscles & Joints",
    prof: "Ass Prof. Eman Ramadan / Dr. Ienass Bahaa",
    prevUrl: "lecture-10.html", prevLabel: "Lecture 10",
    nextUrl: "lecture-12.html", nextLabel: "Lecture 12",
    chapters: [
      {
        id: 1,
        shortTitle: "Directional Compass",
        title: "Standard Anatomical Position & Directional Terms",
        narration: [
          "Welcome to Lecture 11 on Anatomy. Every directional term starts from the standard anatomical position: body erect, face forward, feet together, and palms facing forward.",
          "Lying face upward is called supine, while lying face downward is called prone.",
          "Superior moves toward the head and inferior moves toward the feet; anterior is toward the front and posterior is toward the back.",
          "Medial moves toward the midline and lateral moves away; proximal is closer to attachment while distal is farther away; superficial is near the surface and deep is inside."
        ],
        notes: [
          "Anatomical position: erect, face & palms forward, feet together. Supine = face up; Prone = face down.",
          "Superior (cephalic) vs Inferior (caudal)  |  Anterior (ventral) vs Posterior (dorsal).",
          "Medial (toward midline) vs Lateral (away)  |  Proximal (near attachment) vs Distal (far).",
          "Superficial (skin) vs Deep (muscle/bone)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Standard Anatomical Position  •  6 Essential Directional Pairs", "#1b3a5c");
          const step = PD.stepOf(p, 4);
          // Stylized figure in center
          const cx = 640, cy = 392;
          PD.circle(c, cx, 248, 24, "rgba(56,189,248,0.28)", "#38bdf8", 2.5);
          PD.roundRect(c, cx - 34, 278, 68, 128, 22, "rgba(56,189,248,0.2)", "#38bdf8", 2.5);
          PD.roundRect(c, cx - 80, 288, 36, 118, 14, "rgba(56,189,248,0.16)", "#38bdf8", 2);
          PD.roundRect(c, cx + 44, 288, 36, 118, 14, "rgba(56,189,248,0.16)", "#38bdf8", 2);
          PD.roundRect(c, cx - 28, 412, 24, 118, 10, "rgba(56,189,248,0.16)", "#38bdf8", 2);
          PD.roundRect(c, cx + 4, 412, 24, 118, 10, "rgba(56,189,248,0.16)", "#38bdf8", 2);
          // Directional arrows around figure
          PD.arrow(c, cx, 218, cx, 188, "#34d399", 3); PD.badge(c, cx, 174, "SUPERIOR (Cephalic)", "#6ee7b7", "rgba(16,185,129,0.2)");
          PD.arrow(c, cx, 536, cx, 566, "#34d399", 3); PD.badge(c, cx, 580, "INFERIOR (Caudal)", "#6ee7b7", "rgba(16,185,129,0.2)");
          PD.arrow(c, cx - 95, 342, cx - 155, 342, "#fbbf24", 3);
          PD.arrow(c, cx + 95, 342, cx + 155, 342, "#fbbf24", 3);

          PD.card(c, 64, 200, 340, 110, "Positions", ["• Supine: lying face UP", "• Prone: lying face DOWN", "• Palms ALWAYS face forward"], "#38bdf8", step <= 1);
          PD.card(c, 64, 330, 340, 110, "Anterior vs Posterior", ["• Anterior (ventral): front", "• Posterior (dorsal): back"], "#a78bfa", step === 2);
          PD.card(c, 64, 460, 340, 110, "Superficial vs Deep", ["• Superficial: closer to skin", "• Deep: farther from surface"], "#34d399", step === 3);

          PD.card(c, 876, 200, 340, 110, "Medial vs Lateral", ["• Medial: toward midline (big toe)", "• Lateral: away (little toe)"], "#fbbf24", step === 3);
          PD.card(c, 876, 330, 340, 110, "Proximal vs Distal", ["• Proximal: near attachment (arm)", "• Distal: far from root (hand)"], "#fb7185", step === 3);
          PD.card(c, 876, 460, 340, 110, "3 Topics of Anatomy", ["• Regional (area by area)", "• Systemic (system) • Surface"], "#38bdf8", step === 0);
        }
      },
      {
        id: 2,
        shortTitle: "Terms of Movement",
        title: "Flexion/Extension, Abduction/Adduction, Pronation & More",
        narration: [
          "Anatomical movement terms describe how joints shift limbs relative to the body plan.",
          "Flexion bends a joint to bring two ventral surfaces closer, while extension straightens them apart.",
          "Abduction swings a limb away from the midline, while adduction brings it back toward the midline; circumduction combines all four in a circle.",
          "In the forearm, supination turns the palm forward and pronation turns it backward; in the foot, inversion turns the sole inward and eversion turns it outward; and opposition touches the thumb to the other four fingers."
        ],
        notes: [
          "Flexion (bend, ventral surfaces closer)  vs  Extension (straighten).",
          "Abduction (AWAY from midline)  vs  Adduction (TOWARD midline).",
          "Forearm: Supination (palm forward/up)  vs  Pronation (palm backward/down).",
          "Foot: Inversion (sole IN) vs Eversion (sole OUT)  |  Opposition: thumb meets 4 fingers."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Joint Movement Pairs:  Flex/Ext  •  Abd/Add  •  Pron/Sup  •  Inv/Ev", "#183e4f");
          const step = PD.stepOf(p, 4);
          const cards = [
            { x: 64,  y: 194, w: 360, h: 178, title: "Flexion ↔ Extension", lines: ["• Flexion: bends joint (ventral closer)", "• Extension: straightens joint"], col: "#38bdf8" },
            { x: 460, y: 194, w: 360, h: 178, title: "Abduction ↔ Adduction", lines: ["• Abduction: AWAY from midline", "• Adduction: TOWARD midline"], col: "#34d399" },
            { x: 856, y: 194, w: 360, h: 178, title: "Rotation & Circumduction", lines: ["• Rotation: medial / lateral spin", "• Circumduction: flex+ext+abd+add"], col: "#a78bfa" },
            { x: 64,  y: 398, w: 360, h: 178, title: "Supination ↔ Pronation", lines: ["• Unique to forearm:", "• Supination = palm anterior (soup!)", "• Pronation = palm posterior"], col: "#fbbf24" },
            { x: 460, y: 398, w: 360, h: 178, title: "Inversion ↔ Eversion", lines: ["• Unique to foot sole:", "• Inversion: sole directed INWARD", "• Eversion: sole directed OUTWARD"], col: "#fb7185" },
            { x: 856, y: 398, w: 360, h: 178, title: "Opposition (Hand)", lines: ["• Thumb crosses to contact", "  the other 4 fingers", "• Essential for human grip"], col: "#2dd4bf" }
          ];
          cards.forEach((cd, i) => PD.card(c, cd.x, cd.y, cd.w, cd.h, cd.title, cd.lines, cd.col, i === step || step === 3));
        }
      },
      {
        id: 3,
        shortTitle: "Body Planes",
        title: "Median, Sagittal, Frontal (Coronal), Transverse & Oblique",
        narration: [
          "To inspect internal organs or medical imaging, anatomists slice the body along imaginary flat planes.",
          "The median or midsagittal plane passes straight through the midline, splitting left and right equally; a sagittal plane runs parallel off-center.",
          "The frontal or coronal plane slices vertically into anterior front and posterior back sections.",
          "The transverse or horizontal cross-plane divides superior from inferior, while an oblique cut passes at any angle other than ninety degrees."
        ],
        notes: [
          "Median (midsagittal) = exact midline (equal L/R). Sagittal = parallel L/R cut.",
          "Frontal (Coronal) = splits Anterior (front) vs Posterior (back).",
          "Transverse (Horizontal / Cross) = splits Superior (top) vs Inferior (bottom).",
          "Oblique = angled cut (NOT a right angle)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "4 Key Anatomical Planes:  Median  •  Coronal (Frontal)  •  Transverse  •  Oblique", "#242159");
          const step = PD.stepOf(p, 4);
          const planes = [
            { x: 64,  title: "Median / Sagittal", desc: "Vertical L ↔ R cut\n(Median = exact midline)", col: "#38bdf8", type: "sag" },
            { x: 356, title: "Frontal (Coronal)", desc: "Vertical Front ↔ Back\n(Anterior vs Posterior)", col: "#a78bfa", type: "cor" },
            { x: 648, title: "Transverse (Cross)", desc: "Horizontal Top ↔ Bottom\n(Superior vs Inferior)", col: "#34d399", type: "tra" },
            { x: 940, title: "Oblique Plane", desc: "Any slanted angle\n(NOT 90° right angle)", col: "#fbbf24", type: "obl" }
          ];
          planes.forEach((pl, i) => {
            PD.roundRect(c, pl.x, 195, 276, 378, 22, "rgba(15,23,42,0.85)", i === step ? pl.col : "rgba(148,163,184,0.22)", i === step ? 3 : 1.5);
            const cx = pl.x + 138, cy = 360;
            // Torso cylinder
            PD.roundRect(c, cx - 44, cy - 78, 88, 156, 26, "rgba(148,163,184,0.16)", "#64748b", 2);
            // Animated slicing plane
            const shift = Math.sin(t * 2 + i) * 6;
            c.strokeStyle = pl.col; c.lineWidth = 4;
            if (pl.type === "sag") {
              PD.roundRect(c, cx - 4 + shift, cy - 104, 8, 208, 4, pl.col + "66", pl.col, 2);
            } else if (pl.type === "cor") {
              PD.roundRect(c, cx - 64, cy - 86 + shift, 128, 172, 10, pl.col + "22", pl.col, 2.5);
            } else if (pl.type === "tra") {
              PD.ellipse(c, cx, cy + shift, 74, 22, pl.col + "33", pl.col, 3);
            } else {
              c.save(); c.translate(cx, cy); c.rotate(-0.45);
              PD.ellipse(c, 0, shift, 74, 20, pl.col + "33", pl.col, 3); c.restore();
            }
            c.textAlign = "center";
            c.fillStyle = pl.col; c.font = "800 17px Inter, sans-serif"; c.fillText(pl.title, cx, 234);
            c.fillStyle = "#cbd5e1"; c.font = "600 13px Inter, sans-serif";
            pl.desc.split("\n").forEach((ln, li) => c.fillText(ln, cx, 506 + li * 20));
          });
          c.textAlign = "left";
        }
      },
      {
        id: 4,
        shortTitle: "Cavities & Serous Mem.",
        title: "Body Cavities, 9 Abdominal Regions & Serous Membranes",
        narration: [
          "The dome-shaped diaphragm splits the main trunk into the upper thoracic cavity and the lower abdominopelvic cavity.",
          "Inside the chest, the mediastinum holds every thoracic structure—like the heart and trachea—except the lungs.",
          "Double-layered serous membranes coat organs with a visceral inner layer and line cavities with a parietal outer layer, secreting lubricating fluid in between.",
          "Remember the three classic names: pericardium covers the heart, pleura covers the lungs, and peritoneum lines the abdominopelvic cavity."
        ],
        notes: [
          "Diaphragm divides Thoracic cavity from Abdominopelvic cavity.",
          "Mediastinum = all thoracic structures EXCEPT the lungs.",
          "Serous membrane = Visceral (on organ) + Parietal (on cavity wall) + fluid between.",
          "Pericardium = Heart  |  Pleura = Lungs  |  Peritoneum = Abdominopelvic cavity."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Diaphragm Split  •  Pericardium (Heart) · Pleura (Lungs) · Peritoneum (Abdomen)", "#173d4e");
          const step = PD.stepOf(p, 4);
          // 9 Abdominal Regions Tic-Tac-Toe Grid (Left)
          PD.roundRect(c, 64, 194, 540, 380, 22, "rgba(15,23,42,0.85)", step <= 1 ? "#38bdf8" : "rgba(148,163,184,0.22)", 2);
          c.textAlign = "center";
          c.fillStyle = "#7dd3fc"; c.font = "800 17px Inter, sans-serif"; c.fillText("9 Abdominal Regions", 334, 232);
          const regs = ["Rt. Hypochondriac","Epigastric","Lt. Hypochondriac","Rt. Lumbar","Umbilical","Lt. Lumbar","Rt. Iliac","Hypogastric","Lt. Iliac"];
          regs.forEach((rg, i) => {
            const col = i % 3, row = Math.floor(i / 3);
            PD.roundRect(c, 98 + col * 160, 260 + row * 94, 148, 82, 12, row === 1 && col === 1 ? "rgba(56,189,248,0.22)" : "rgba(30,41,59,0.7)", "#475569", 1.5);
            c.fillStyle = "#e2e8f0"; c.font = "700 12.5px Inter, sans-serif"; c.fillText(rg, 172 + col * 160, 306 + row * 94);
          });

          // Right: Serous Membranes & Mediastinum
          PD.card(c, 636, 194, 580, 120, "Thoracic vs Abdominopelvic", [
            "• Separated by the DIAPHRAGM muscle",
            "• Mediastinum = all thoracic organs EXCEPT the lungs!"
          ], "#a78bfa", step === 1);
          PD.card(c, 636, 330, 580, 114, "Double-Wall Balloon Analogy (Serosa)", [
            "• Visceral layer adheres directly to the organ",
            "• Parietal layer lines the cavity wall (+ serous fluid between)"
          ], "#34d399", step === 2);
          PD.card(c, 636, 460, 580, 114, "3 Serous Membrane Names (Exam Trap!)", [
            "• Pericardium → Heart   •   Pleura → Lungs",
            "• Peritoneum → Abdominopelvic cavity"
          ], "#fbbf24", step === 3);
          c.textAlign = "left";
        }
      },
      {
        id: 5,
        shortTitle: "Bone Anatomy & Shapes",
        title: "Long Bone Parts & 6 Bone Classifications",
        narration: [
          "The human skeleton provides framework, levers for muscles, protection, mineral storage, energy storage, and blood cell production called hemopoiesis.",
          "By position, the axial skeleton covers the skull, hyoid, vertebral column, and rib cage, while the appendicular skeleton covers the limbs and girdles.",
          "Every long bone has two expanded ends called epiphyses for joints, a central shaft called the diaphysis holding bone marrow, and a growth plate of cartilage lengthening the bone.",
          "By shape, memorize six classes: long bones, short carpals and tarsals, flat skull and ribs, air-filled pneumatic sinuses, irregular vertebrae, and tendon-embedded sesamoid bones like the patella."
        ],
        notes: [
          "Skeleton: Axial (skull, hyoid, spine, ribs) vs Appendicular (limbs + girdles).",
          "Long bone: Epiphysis (ends/joints), Diaphysis (shaft/marrow), Epiphyseal plate (length growth).",
          "6 Shapes: Long, Short (carpals/tarsals), Flat (skull/ribs), Pneumatic (sinuses), Irregular (vertebrae), Sesamoid (patella).",
          "Spine: C7 · T12 · L5 · S1 · Co1."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Long Bone Structure  •  6 Bone Shapes  •  Spine: C7 · T12 · L5 · S1 · Co1", "#2e244d");
          const step = PD.stepOf(p, 4);
          // Long bone schematic on left
          PD.roundRect(c, 64, 194, 420, 380, 22, "rgba(15,23,42,0.85)", step <= 2 ? "#fbbf24" : "rgba(148,163,184,0.22)", 2);
          c.textAlign = "center";
          c.fillStyle = "#fcd34d"; c.font = "800 16px Inter, sans-serif"; c.fillText("Long Bone Anatomy", 274, 230);
          PD.ellipse(c, 224, 290, 56, 30, "rgba(251,191,36,0.28)", "#fbbf24", 2.5);
          PD.roundRect(c, 196, 316, 56, 150, 10, "rgba(226,232,240,0.2)", "#cbd5e1", 2.5);
          PD.roundRect(c, 212, 336, 24, 110, 6, "rgba(244,63,94,0.45)", "#fb7185", 1.5);
          PD.ellipse(c, 224, 492, 56, 30, "rgba(251,191,36,0.28)", "#fbbf24", 2.5);
          // Growth plate line
          c.strokeStyle = "#34d399"; c.lineWidth = 4; c.beginPath(); c.moveTo(192, 322); c.lineTo(256, 322); c.stroke();
          c.textAlign = "left";
          PD.badge(c, 296, 290, "Epiphysis (Joint)", "#fcd34d", "rgba(245,158,11,0.16)", "left");
          PD.badge(c, 296, 332, "Growth Plate", "#6ee7b7", "rgba(16,185,129,0.16)", "left");
          PD.badge(c, 296, 392, "Diaphysis (Shaft)", "#e2e8f0", "rgba(148,163,184,0.16)", "left");
          PD.badge(c, 296, 434, "Marrow Canal", "#fda4af", "rgba(244,63,94,0.16)", "left");

          // 6 bone shapes grid on right
          const shapes = [
            ["Long", "Limbs (femur, humerus)\nLevers for movement", "#38bdf8"],
            ["Short", "Carpals (hand) & tarsals\n(foot) — stability", "#34d399"],
            ["Flat", "Skull roof, scapula, ribs\nProtection & attachment", "#a78bfa"],
            ["Pneumatic", "Air sinuses (maxillary)\nLight skull · voice resonance", "#fbbf24"],
            ["Irregular", "Vertebrae (C7 T12 L5)\nProtect spinal cord", "#fb7185"],
            ["Sesamoid", "Patella (in tendon)\nReduces friction", "#2dd4bf"]
          ];
          shapes.forEach(([nm, ds, col], i) => {
            const colI = i % 2, rowI = Math.floor(i / 2);
            PD.card(c, 514 + colI * 358, 194 + rowI * 130, 344, 118, nm, ds.split("\n"), col, step === 3);
          });
        }
      },
      {
        id: 6,
        shortTitle: "Muscles & 3 Joints",
        title: "Muscle Attachments (Origin / Insertion) & 3 Joint Types",
        narration: [
          "The typical human body contains roughly six hundred eighty skeletal muscles—about three hundred twenty bilateral pairs—producing movement across joints.",
          "Each muscle attaches at two points: the origin is the most fixed attachment, while the insertion is the most mobile attachment that moves during contraction.",
          "Joints are junctions where two or more bones meet, classified into three structural types by mobility.",
          "Fibrous joints like fused skull sutures are fixed, cartilaginous joints like vertebrae and ribs are partly movable, and synovial joints like the shoulder, knee, and wrist permit free wide-range motion."
        ],
        notes: [
          "~680 skeletal muscles (~320 bilateral pairs).",
          "Origin = most FIXED attachment  |  Insertion = most MOBILE attachment.",
          "3 Joint types: Fibrous (fixed, skull), Cartilaginous (partly movable, spine/ribs), Synovial (free motion, knee/shoulder)."
        ],
        draw(c, t, p, ch) {
          PD.header(c, ch, "Origin (Fixed) vs Insertion (Mobile)  •  Fibrous · Cartilaginous · Synovial Joints", "#143d48");
          const step = PD.stepOf(p, 4);
          PD.card(c, 64, 198, 560, 146, "Muscle Origin (Fixed Attachment)", [
            "• Most stationary attachment of the muscle",
            "• Usually closer to the center / proximal bone",
            "• ~680 skeletal muscles (~320 pairs) in the body"
          ], "#38bdf8", step <= 1);
          PD.card(c, 656, 198, 560, 146, "Muscle Insertion (Mobile Attachment)", [
            "• Most movable attachment of the muscle",
            "• Pulled toward the origin when muscle contracts",
            "• Crosses a joint via strong tendons"
          ], "#34d399", step === 1);

          const joints = [
            { x: 64,  title: "1. Fibrous Joints", badge: "FIXED (No Motion)", desc: "Fused bones with zero movement.\ne.g. Skull sutures", col: "#fb7185" },
            { x: 462, title: "2. Cartilaginous Joints", badge: "PARTLY MOVABLE", desc: "Limited cushioned motion.\ne.g. Vertebral column & ribcage", col: "#fbbf24" },
            { x: 860, title: "3. Synovial Joints", badge: "FREELY MOVABLE", desc: "Most common — wide motion!\ne.g. Shoulder, knee, neck, wrist", col: "#34d399" }
          ];
          joints.forEach((j, i) => {
            PD.roundRect(c, j.x, 382, 356, 192, 22, "rgba(15,23,42,0.86)", step >= 2 ? j.col : "rgba(148,163,184,0.22)", step >= 2 ? 2.6 : 1.5);
            c.textAlign = "center";
            c.fillStyle = j.col; c.font = "800 18px Inter, sans-serif"; c.fillText(j.title, j.x + 178, 422);
            PD.badge(c, j.x + 178, 462, j.badge, j.col, j.col + "22");
            c.fillStyle = "#cbd5e1"; c.font = "500 13.5px Inter, sans-serif";
            j.desc.split("\n").forEach((ln, li) => c.fillText(ln, j.x + 178, 512 + li * 22));
          });
          c.textAlign = "left";
        }
      }
    ]
  };
})();
