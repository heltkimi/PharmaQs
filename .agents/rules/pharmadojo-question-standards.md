---
trigger: model_decision
description: Mandatory PharmaDojo question-ordering, Official vs AI Gen labeling, mock sizing, and simple UI standards for IBS 1, Mathematics (MTH101), Organic Chemistry 1 (PMC102), Analytical Chemistry, and all future PharmaDojo modules.
---

# PharmaDojo Question Bank & Module Standards

Apply these rules whenever creating, expanding, or updating any subject module in PharmaDojo — including **Analytical Chemistry**, Organic Chemistry, IBS 1, and Mathematics:

1. **Always Tag Every Question as `Official` or `AI Gen` (`isOfficial`)**
   - Every question object MUST include an explicit boolean `isOfficial`:
     - `isOfficial: true` → questions directly from official lecture sheets, official revision PDFs, formative assessments, oral training sheets, past exams, or professor-highlighted exam problems.
     - `isOfficial: false` → AI-generated extra practice / mimicking questions.
   - Always render the clear **`Official`** (green pill) vs **`AI Gen`** (sky pill) badge (`#q-source-chip` and Results review cards) via `isOfficialQuestion(q)` / `getQuestionSourceMeta(q)` in `js/app.js`.

2. **Always Put Per-Lecture Official Revision & In-Lecture Questions FIRST**
   - Clicking **Start** on ANY individual lecture (e.g., Lecture 1, Sheet 1, Unit 1) MUST open that lecture's **Official Revision / Formative / Training / In-Lecture** questions **FIRST** (`Official`), followed by that lecture's **AI-generated practice** questions (`AI Gen`).
   - Never isolate a lecture's Official Revision questions only in a separate folder while leaving the main lecture deck full of AI Gen questions — pull each lecture's matching official revision questions into the front of that lecture automatically.
   - Every lecture unit, topic deck, mock exam, and random/shuffled drill MUST route through `prioritizeOfficialFirst(questions, shuffleWithinTiers)` in `js/app.js` (Tier 0 Official Revision/Formative/Oral/Training → Tier 1 Official In-Lecture/Sheet → Tier 2 AI Gen).
   - Show the clean `X Official · Y AI Gen` breakdown on every lecture/sheet card.

3. **Keep UI Simple, Calm & Distraction-Free**
   - Do NOT put noisy brown/amber `Exam tip:` boxes on unit cards or dump walls of raw question prompts on browse views.
   - Keep Final/Oral/Revision views organized as clean topic deck cards, and keep Cheat Sheets / Formula Sheets minimal and scannable in under 5 seconds.
   - Never put shouty ALL-CAPS meta-prefixes inside question prompts.
   - Never show answer-product structures (`smiles`) before the student answers an MCQ — put them in `answerSmiles` so they render only after submission.

4. **Exam-Realistic Volume & Full-Length Mocks**
   - Build full-length mock papers matching real exam weight (60–75 questions for major finals, plus focused topic/oral mocks).
   - Split dense lecture ranges cleanly and update `firestore.rules` via `firestore-rules-author`.

5. **Strict Syllabus Purity & Mandatory Reviewer Gate**
   - Audit every lecture PDF, revision recording, and cancelled-syllabus sheet; maintain **0 cancelled-syllabus leaks**.
   - Always run automated parsers + a dedicated Antigravity Reviewer subagent before pushing to GitHub Pages.
   - Never commit private API keys to the public repo; use the origin-locked Cloudflare Worker proxy.
