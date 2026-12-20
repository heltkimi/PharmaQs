// PharmaDojo — Mathematics (MTH101 · BUE Pharmacy Year 1)
// Complete Official BUE Sheets 1–10 + Revision Sheet + Official Formula Sheet
// Every problem uses real LaTeX math rendered via KaTeX for clear Notebook Solve -> Reveal Step-by-Step Solution practice.

const MATH_UNITS = [
  { id: "math-1", code: "Sheet 1", title: "Functions, Domain, Linear Equations, Odd/Even & Composition", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-2", code: "Sheet 2", title: "Exponential & Logarithmic Functions, Properties & Equations", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-3", code: "Sheet 3", title: "Limits, Special Trig/Infinity Limits & Continuity", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-4", code: "Sheet 4", title: "Differentiation Rules, Product/Quotient, Transcendental & Chain Rule", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-5", code: "Sheet 5", title: "Relative & Absolute Extrema, Optimization & Higher Derivatives", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-6", code: "Sheet 6", title: "Indefinite Integrals, Substitution, Definite Integrals & Rate Models", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-7", code: "Sheet 7", title: "Mathematical Modeling (Temperature, Resistance, pH & Drug Elimination)", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-8", code: "Sheet 8", title: "Differential Equations (Separable, Integrating Factor & Decay Models)", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-9", code: "Sheet 9", title: "Matrices — Operations, Multiplication, Powers & 2×2 / 3×3 Determinants", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-10", code: "Sheet 10", title: "Linear Systems & Cramer's Rule (2×2, 3×3 & Pharmacy Formulations)", prof: "Assoc. Prof. Marwa Eldewaik · Eng. Martin Maher", group: "sheets" },
  { id: "math-rev", code: "Revision Sheet", title: "Comprehensive MTH101 Revision (Domains, Limits, Continuity & Derivatives)", prof: "Official BUE MTH101 Revision Sheet", group: "revision" }
];

// Official BUE MTH101 Formula Sheet & Summary of Rules (from Formula Sheet of Quiz.pdf & Math Pharm Summary.pdf)
const MATH_FORMULA_SECTIONS = [
  {
    title: "Sheet 1 — Domain, Lines, Parity & Composition",
    badge: "Algebra",
    items: [
      { label: "Polynomial domain", tex: String.raw`y = g(x) \implies \text{Domain} = \mathbb{R}` },
      { label: "Square root domain", tex: String.raw`y = \sqrt{g(x)} \implies g(x) \ge 0` },
      { label: "Denominator domain", tex: String.raw`y = \frac{1}{g(x)} \implies g(x) \ne 0` },
      { label: "Root in denominator", tex: String.raw`y = \frac{1}{\sqrt{g(x)}} \implies g(x) > 0` },
      { label: "Slope & Line equation", tex: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad y = mx + c` },
      { label: "Even / Odd functions", tex: String.raw`\text{Even: } f(-x) = f(x), \qquad \text{Odd: } f(-x) = -f(x)` },
      { label: "Composition", tex: String.raw`(f \circ g)(x) = f(g(x)), \qquad (g \circ f)(x) = g(f(x))` }
    ]
  },
  {
    title: "Sheet 2 — Logarithmic & Exponential Rules",
    badge: "Logs & Exp",
    items: [
      { label: "Product rule", tex: String.raw`\ln(xy) = \ln x + \ln y, \qquad \log(xy) = \log x + \log y` },
      { label: "Quotient rule", tex: String.raw`\ln\!\left(\frac{x}{y}\right) = \ln x - \ln y, \qquad \log\!\left(\frac{x}{y}\right) = \log x - \log y` },
      { label: "Power rule", tex: String.raw`\ln(x^n) = n\ln x, \qquad \log(x^n) = n\log x` },
      { label: "Inverse identities", tex: String.raw`\ln(e^x) = x, \quad e^{\ln x} = x, \quad \log_a(a^x) = x, \quad \ln(1) = 0` },
      { label: "Domain notes", tex: String.raw`e^{\square} > 0, \quad a^{\square} > 0 \;(a>0), \quad \ln(g(x)) \implies g(x) > 0` }
    ]
  },
  {
    title: "Sheet 3 — Limits, Factoring & Continuity",
    badge: "Limits",
    items: [
      { label: "Difference of squares", tex: String.raw`x^2 - a^2 = (x - a)(x + a)` },
      { label: "Sum & diff of cubes", tex: String.raw`x^3 - a^3 = (x - a)(x^2 + ax + a^2), \qquad x^3 + a^3 = (x + a)(x^2 - ax + a^2)` },
      { label: "Power limit formula", tex: String.raw`\lim_{x \to a} \frac{x^m - a^m}{x^n - a^n} = \frac{m}{n}a^{m-n}` },
      { label: "Trigonometric limits", tex: String.raw`\lim_{x \to 0}\frac{\sin(ax)}{bx} = \frac{a}{b}, \qquad \lim_{x \to 0}\frac{\tan(ax)}{bx} = \frac{a}{b}, \qquad \lim_{x \to 0}\frac{\tan(ax)}{\tan(bx)} = \frac{a}{b}` },
      { label: "Limits at infinity", tex: String.raw`\lim_{x \to \pm\infty}\frac{a_m x^m + \cdots}{b_n x^n + \cdots} = \lim_{x \to \pm\infty}\frac{a_m x^m}{b_n x^n}` },
      { label: "Continuity at x = a", tex: String.raw`f(a) = \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x)` }
    ]
  },
  {
    title: "Sheets 4 & 5 — Differentiation & Extrema",
    badge: "Derivatives",
    items: [
      { label: "Constant & Power", tex: String.raw`\frac{d}{dx}(k) = 0, \qquad \frac{d}{dx}(x^n) = nx^{n-1}, \qquad \frac{d}{dx}[g(x)]^n = n[g(x)]^{n-1}g'(x)` },
      { label: "Product rule", tex: String.raw`\frac{d}{dx}[g(x)h(x)] = g'(x)h(x) + g(x)h'(x)` },
      { label: "Quotient rule", tex: String.raw`\frac{d}{dx}\!\left[\frac{g(x)}{h(x)}\right] = \frac{g'(x)h(x) - g(x)h'(x)}{[h(x)]^2}` },
      { label: "Exponential & Log", tex: String.raw`\frac{d}{dx}\!\left(e^{g(x)}\right) = g'(x)e^{g(x)}, \qquad \frac{d}{dx}\!\left[\ln g(x)\right] = \frac{g'(x)}{g(x)}` },
      { label: "Trigonometric", tex: String.raw`\frac{d}{dx}\sin[g(x)] = g'(x)\cos[g(x)], \quad \frac{d}{dx}\cos[g(x)] = -g'(x)\sin[g(x)], \quad \frac{d}{dx}\tan[g(x)] = g'(x)\sec^2[g(x)]` },
      { label: "Chain rule", tex: String.raw`\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}` }
    ]
  },
  {
    title: "Sheets 6, 7 & 8 — Integration, Modeling & Differential Equations",
    badge: "Integrals & DE",
    items: [
      { label: "Power & Log integrals", tex: String.raw`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \;(n \ne -1), \qquad \int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C` },
      { label: "Exponential integral", tex: String.raw`\int g'(x)e^{g(x)}\,dx = e^{g(x)} + C, \qquad \int e^{ax}\,dx = \frac{1}{a}e^{ax} + C` },
      { label: "pH & Drug Decay", tex: String.raw`\text{pH} = -\log_{10}[\text{H}^+] \iff [\text{H}^+] = 10^{-\text{pH}}, \qquad C(t) = C_0 e^{-rt}` },
      { label: "1st-Order Linear DE", tex: String.raw`\frac{dy}{dx} + P(x)y = Q(x) \implies \mu(x) = e^{\int P(x)\,dx}, \quad y = \frac{1}{\mu(x)}\!\left[\int \mu(x)Q(x)\,dx + C\right]` }
    ]
  },
  {
    title: "Sheets 9 & 10 — Matrices, Determinants & Cramer's Rule",
    badge: "Linear Algebra",
    items: [
      { label: "Matrix multiplication", tex: String.raw`A_{m\times n} \cdot B_{n\times p} = C_{m\times p} \quad (\text{inner dimensions must match})` },
      { label: "2×2 Determinant", tex: String.raw`\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc` },
      { label: "3×3 Determinant", tex: String.raw`\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)` },
      { label: "Cramer's Rule", tex: String.raw`x = \frac{\Delta_x}{\Delta}, \quad y = \frac{\Delta_y}{\Delta}, \quad z = \frac{\Delta_z}{\Delta} \qquad (\text{unique solution requires } \Delta \ne 0)` }
    ]
  }
];

// Clean SVG coordinate graph for Sheet 3 Problem 4 (Discontinuities at x = -4, x = 2, x = 4)
const SHEET3_P4_GRAPH_SVG = `
<svg viewBox="0 0 460 320" class="w-full max-w-[440px] mx-auto rounded-2xl bg-white dark:bg-[#0D1120] border border-slate-200 dark:border-slate-700/80 p-2" role="img" aria-label="Piecewise graph of f(x) showing discontinuities at x = -4, x = 2, and x = 4">
  <defs>
    <pattern id="mathGridS3" width="32" height="28" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 28" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="44" y="16" width="384" height="280" fill="url(#mathGridS3)"/>
  <!-- Axes: x in [-6, 6] => x_px = 44 + (x+6)*32, y in [-3, 7] => y_px = 16 + (7-y)*28 -->
  <!-- y=0 => y_px = 16 + 7*28 = 212; x=0 => x_px = 44 + 6*32 = 236 -->
  <line x1="44" y1="212" x2="428" y2="212" stroke="#64748b" stroke-width="1.6"/>
  <line x1="236" y1="16" x2="236" y2="296" stroke="#64748b" stroke-width="1.6"/>
  <!-- X ticks -->
  <g font-size="10" fill="#64748b" font-family="Inter, sans-serif" font-weight="600" text-anchor="middle">
    <text x="44" y="226">-6</text><text x="76" y="226">-5</text><text x="108" y="226">-4</text>
    <text x="140" y="226">-3</text><text x="172" y="226">-2</text><text x="204" y="226">-1</text>
    <text x="268" y="226">1</text><text x="300" y="226">2</text><text x="332" y="226">3</text>
    <text x="364" y="226">4</text><text x="396" y="226">5</text>
  </g>
  <!-- Y ticks -->
  <g font-size="10" fill="#64748b" font-family="Inter, sans-serif" font-weight="600" text-anchor="end">
    <text x="230" y="20">7</text><text x="230" y="48">6</text><text x="230" y="76">5</text>
    <text x="230" y="104">4</text><text x="230" y="132">3</text><text x="230" y="160">2</text>
    <text x="230" y="188">1</text><text x="230" y="244">-1</text><text x="230" y="272">-2</text><text x="230" y="295">-3</text>
  </g>
  <!-- Branch 1: x in [-6, -4], arc peaking at (-5, 4) -> (76,100), ending closed at (-4, 3) -> (108,128) -->
  <path d="M 44 156 Q 76 62 108 128" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Branch 2: x in (-4, 2], open at (-4,-2) -> (108,268), smoothly up through (-1,4)->(204,100), (0,5)->(236,72), down to closed (2,-1)->(300,240) -->
  <path d="M 108 268 C 158 268, 178 160, 204 100 C 218 68, 232 68, 236 72 C 254 88, 276 168, 300 240" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Branch 3: x > 2, open at (2,5)->(300,72), peak (3,6)->(332,44), open hole at (4,2)->(364,156), continuing down to (4.7,-3)->(386,296) -->
  <path d="M 300 72 Q 332 10 364 156 L 386 292" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Closed points -->
  <circle cx="108" cy="128" r="4.5" fill="#ef4444"/>
  <circle cx="204" cy="100" r="4" fill="#ef4444"/>
  <circle cx="300" cy="240" r="4.5" fill="#ef4444"/>
  <!-- Open circles (holes / jumps) -->
  <circle cx="108" cy="268" r="4.5" fill="#ffffff" stroke="#ef4444" stroke-width="2.2"/>
  <circle cx="300" cy="72" r="4.5" fill="#ffffff" stroke="#ef4444" stroke-width="2.2"/>
  <circle cx="364" cy="156" r="4.5" fill="#ffffff" stroke="#ef4444" stroke-width="2.2"/>
</svg>
`;

const MATH_QUESTIONS = [];

function addMathProblem(lec, num, pts, category, prompt, hint, steps, finalAnswer, slide, extra = {}) {
  const prefix = lec === "math-rev" ? "MREV" : "M" + lec.replace("math-", "");
  const isOfficial = !/Practice/i.test(String(slide || ""));
  MATH_QUESTIONS.push({
    id: `${prefix}-Q${num}`,
    lec,
    type: "math",
    pts,
    category,
    prompt,
    hint,
    steps,
    finalAnswer,
    slide,
    isOfficial,
    modelAnswer: finalAnswer,
    ...extra
  });
}

// =========================================================================
// SHEET 1 — Functions, Domain, Lines, Odd/Even & Composition (19 Problems)
// =========================================================================
addMathProblem("math-1", 1, 2, "Domain",
  String.raw`Find the domain of the function: $$f(x) = x^3 - 2x^2 + 5$$`,
  String.raw`Check whether $f(x)$ has any denominator, square root, or logarithm.`,
  [
    { title: "Identify function type", math: String.raw`f(x) = x^3 - 2x^2 + 5 \text{ is a polynomial function.}` },
    { title: "Apply polynomial domain rule", math: String.raw`\text{Every polynomial is defined for all real numbers } x.` }
  ],
  String.raw`\text{Domain} = \mathbb{R} = (-\infty, \infty)`, "MTH101 · Sheet 1 · Problem 1 (1)"
);

addMathProblem("math-1", 2, 2, "Domain",
  String.raw`Find the domain of the function: $$f(x) = x^2 + 5x + 9$$`,
  String.raw`Is there any restriction on $x$ for a quadratic polynomial?`,
  [
    { title: "Identify function type", math: String.raw`f(x) = x^2 + 5x + 9 \text{ is a polynomial (quadratic).}` },
    { title: "State domain", math: String.raw`\text{No division by zero and no even root restrictions exist.}` }
  ],
  String.raw`\text{Domain} = \mathbb{R} = (-\infty, \infty)`, "MTH101 · Sheet 1 · Problem 1 (2)"
);

addMathProblem("math-1", 3, 2, "Domain",
  String.raw`Find the domain of the rational function: $$f(x) = \frac{2}{x - 5}$$`,
  String.raw`A fraction is undefined when its denominator equals $0$.`,
  [
    { title: "Set denominator not equal to zero", math: String.raw`x - 5 \ne 0` },
    { title: "Solve for x", math: String.raw`x \ne 5` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{5\} = (-\infty, 5) \cup (5, \infty)`, "MTH101 · Sheet 1 · Problem 1 (3)"
);

addMathProblem("math-1", 4, 2, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{1}{x^2 - 9}$$`,
  String.raw`Factor the denominator using $x^2 - a^2 = (x-a)(x+a)$ and exclude its zeros.`,
  [
    { title: "Exclude zeros of the denominator", math: String.raw`x^2 - 9 \ne 0` },
    { title: "Factor difference of squares", math: String.raw`(x - 3)(x + 3) \ne 0 \implies x \ne 3 \text{ and } x \ne -3` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{-3, 3\}`, "MTH101 · Sheet 1 · Problem 1 (4)"
);

addMathProblem("math-1", 5, 2, "Domain",
  String.raw`Find the domain of the radical function: $$f(x) = \sqrt{x - 3}$$`,
  String.raw`For $\sqrt{g(x)}$, the expression inside the square root must be $\ge 0$.`,
  [
    { title: "Apply square root condition", math: String.raw`x - 3 \ge 0` },
    { title: "Solve inequality", math: String.raw`x \ge 3` }
  ],
  String.raw`\text{Domain} = [3, \infty)`, "MTH101 · Sheet 1 · Problem 1 (5)"
);

addMathProblem("math-1", 6, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x}{\sqrt{x - 4}}$$`,
  String.raw`Because the square root is in the denominator, $x - 4$ must be strictly greater than $0$.`,
  [
    { title: "Apply denominator square root rule", math: String.raw`\text{Inside root must be } \ge 0 \text{ and denominator } \ne 0 \implies x - 4 > 0` },
    { title: "Solve inequality", math: String.raw`x > 4` }
  ],
  String.raw`\text{Domain} = (4, \infty)`, "MTH101 · Sheet 1 · Problem 1 (6)"
);

addMathProblem("math-1", 7, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x^2 - 4}{x - 2}$$`,
  String.raw`Always find the domain BEFORE simplifying or canceling factors!`,
  [
    { title: "Check original denominator before simplifying", math: String.raw`x - 2 \ne 0 \implies x \ne 2` },
    { title: "Note on removable discontinuity", math: String.raw`\text{Even though } \frac{(x-2)(x+2)}{x-2} = x + 2 \text{ for } x \ne 2,\; x = 2 \text{ is excluded.}` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{2\} = (-\infty, 2) \cup (2, \infty)`, "MTH101 · Sheet 1 · Problem 1 (7)"
);

addMathProblem("math-1", 8, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{1}{\sqrt{4 - x^2}}$$`,
  String.raw`Solve the quadratic inequality $4 - x^2 > 0$.`,
  [
    { title: "Apply denominator root condition", math: String.raw`4 - x^2 > 0` },
    { title: "Factor and solve inequality", math: String.raw`x^2 < 4 \iff -2 < x < 2` }
  ],
  String.raw`\text{Domain} = (-2, 2)`, "MTH101 · Sheet 1 · Problem 1 (8)"
);

addMathProblem("math-1", 9, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x - 4}{x^2 - 4x}$$`,
  String.raw`Factor out $x$ from the denominator BEFORE canceling $(x - 4)$.`,
  [
    { title: "Set denominator not equal to zero", math: String.raw`x^2 - 4x \ne 0` },
    { title: "Factor denominator", math: String.raw`x(x - 4) \ne 0 \implies x \ne 0 \text{ and } x \ne 4` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{0, 4\}`, "MTH101 · Sheet 1 · Problem 1 (9)"
);

addMathProblem("math-1", 10, 2, "Linear Equations",
  String.raw`Find the slope of the line passing through the points $(4, 3)$ and $(2, 5)$.`,
  String.raw`Use the slope formula $m = \frac{y_2 - y_1}{x_2 - x_1}$.`,
  [
    { title: "Substitute the two points into slope formula", math: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{5 - 3}{2 - 4}` },
    { title: "Simplify", math: String.raw`m = \frac{2}{-2} = -1` }
  ],
  String.raw`m = -1`, "MTH101 · Sheet 1 · Problem 2 (i)"
);

addMathProblem("math-1", 11, 3, "Linear Equations",
  String.raw`If a line passes through the point $(2, 1)$ with slope $\frac{2}{3}$, find a second point on the line.`,
  String.raw`Slope $\frac{\Delta y}{\Delta x} = \frac{2}{3}$ means moving $+3$ in $x$ moves $+2$ in $y$ (or write $y = mx + c$ and pick any $x$).`,
  [
    { title: "Method 1 — Use rise over run from (2, 1)", math: String.raw`\Delta x = +3, \quad \Delta y = +2 \implies (2 + 3,\; 1 + 2) = (5, 3)` },
    { title: "Method 2 — Line equation check", math: String.raw`y - 1 = \frac{2}{3}(x - 2) \implies y = \frac{2}{3}x - \frac{1}{3}. \text{ At } x = 5: y = \frac{10}{3} - \frac{1}{3} = 3.` }
  ],
  String.raw`(5, 3) \quad (\text{or any point satisfying } y = \tfrac{2}{3}x - \tfrac{1}{3},\; \text{e.g. } (8, 5) \text{ or } (-1, -1))`, "MTH101 · Sheet 1 · Problem 2 (ii)"
);

addMathProblem("math-1", 12, 3, "Linear Equations",
  String.raw`Find an equation of the line passing through the points $(3, 1)$ and $(4, -1)$.`,
  String.raw`First compute slope $m$, then substitute one point into $y = mx + c$.`,
  [
    { title: "Calculate slope m", math: String.raw`m = \frac{-1 - 1}{4 - 3} = \frac{-2}{1} = -2` },
    { title: "Find y-intercept c using (3, 1)", math: String.raw`1 = -2(3) + c \implies 1 = -6 + c \implies c = 7` },
    { title: "Write final equation", math: String.raw`y = -2x + 7` }
  ],
  String.raw`y = -2x + 7`, "MTH101 · Sheet 1 · Problem 2 (iii)"
);

addMathProblem("math-1", 13, 2, "Even / Odd",
  String.raw`Determine whether the function is **odd, even, or neither**: $$f(x) = x^7 + 5x$$`,
  String.raw`Replace $x$ with $-x$ and compare $f(-x)$ with $f(x)$ and $-f(x)$.`,
  [
    { title: "Substitute -x into f(x)", math: String.raw`f(-x) = (-x)^7 + 5(-x) = -x^7 - 5x` },
    { title: "Factor out -1", math: String.raw`f(-x) = -(x^7 + 5x) = -f(x)` }
  ],
  String.raw`\text{Odd function } \bigl(f(-x) = -f(x)\bigr)`, "MTH101 · Sheet 1 · Problem 3 (a)"
);

addMathProblem("math-1", 14, 3, "Even / Odd",
  String.raw`Determine whether the function is **odd, even, or neither**: $$f(x) = \frac{x^6 - 4}{x^2 + 9}$$`,
  String.raw`Notice that $(-x)^6 = x^6$ and $(-x)^2 = x^2$.`,
  [
    { title: "Substitute -x into f(x)", math: String.raw`f(-x) = \frac{(-x)^6 - 4}{(-x)^2 + 9} = \frac{x^6 - 4}{x^2 + 9}` },
    { title: "Compare with f(x)", math: String.raw`f(-x) = f(x)` }
  ],
  String.raw`\text{Even function } \bigl(f(-x) = f(x)\bigr)`, "MTH101 · Sheet 1 · Problem 3 (b)"
);

addMathProblem("math-1", 15, 3, "Even / Odd",
  String.raw`Determine whether the function is **odd, even, or neither**: $$f(x) = \frac{x - 4}{x^2 - 4x}$$`,
  String.raw`Be careful! Check $f(-x)$ directly — notice the domain and signs of $(x - 4)$ vs $(-x - 4)$.`,
  [
    { title: "Evaluate f(-x)", math: String.raw`f(-x) = \frac{-x - 4}{(-x)^2 - 4(-x)} = \frac{-(x + 4)}{x^2 + 4x} = \frac{-(x + 4)}{x(x + 4)} = -\frac{1}{x} \quad (x \ne 0, -4)` },
    { title: "Compare with f(x) and -f(x)", math: String.raw`f(x) = \frac{x - 4}{x(x - 4)} = \frac{1}{x} \;(x \ne 0, 4). \text{ Because the domain } \mathbb{R}\setminus\{0,4\} \text{ is NOT symmetric around } 0 \text{ (e.g. } f(-4) \text{ exists, } f(4) \text{ does not), strictly neither (note: simplified } \frac{1}{x} \text{ is odd).}` }
  ],
  String.raw`\text{Neither (non-symmetric domain } x \ne 4\text{); note } \frac{x-4}{x^2-4x} = \frac{1}{x} \text{ simplifies to an odd expression on } x \ne 0, \pm 4`, "MTH101 · Sheet 1 · Problem 3 (c)"
);

addMathProblem("math-1", 16, 3, "Even / Odd",
  String.raw`Determine whether the function is **odd, even, or neither**: $$f(x) = \frac{1}{\sqrt{x^2 - 5}}$$`,
  String.raw`Evaluate $f(-x)$ using $(-x)^2 = x^2$.`,
  [
    { title: "Substitute -x", math: String.raw`f(-x) = \frac{1}{\sqrt{(-x)^2 - 5}} = \frac{1}{\sqrt{x^2 - 5}}` },
    { title: "Compare with f(x)", math: String.raw`f(-x) = f(x)` }
  ],
  String.raw`\text{Even function } \bigl(f(-x) = f(x)\bigr)`, "MTH101 · Sheet 1 · Problem 3 (d)"
);

addMathProblem("math-1", 17, 4, "Composition",
  String.raw`Given $f(x) = x^2 + x$ and $g(x) = 5x - 4$, find both:
  $$a)\; h(x) = (f \circ g)(x) \qquad b)\; k(x) = (g \circ f)(x)$$`,
  String.raw`For $(f \circ g)(x)$, replace every $x$ inside $f$ with $g(x)$. For $(g \circ f)(x)$, replace every $x$ inside $g$ with $f(x)$.`,
  [
    { title: "Part (a): Substitute g(x) into f(x)", math: String.raw`h(x) = f(g(x)) = (5x - 4)^2 + (5x - 4)` },
    { title: "Expand and simplify h(x)", math: String.raw`h(x) = (25x^2 - 40x + 16) + 5x - 4 = 25x^2 - 35x + 12` },
    { title: "Part (b): Substitute f(x) into g(x)", math: String.raw`k(x) = g(f(x)) = 5(x^2 + x) - 4 = 5x^2 + 5x - 4` }
  ],
  String.raw`(f \circ g)(x) = 25x^2 - 35x + 12, \qquad (g \circ f)(x) = 5x^2 + 5x - 4`, "MTH101 · Sheet 1 · Problem 4 (i)"
);

addMathProblem("math-1", 18, 4, "Composition",
  String.raw`Given $f(x) = \frac{1}{3x + 2}$ and $g(x) = x^2 + 4x$, find both:
  $$a)\; h(x) = (f \circ g)(x) \qquad b)\; k(x) = (g \circ f)(x)$$`,
  String.raw`Replace $x$ carefully with the entire inner function expression.`,
  [
    { title: "Part (a): Compute f(g(x))", math: String.raw`h(x) = f(g(x)) = \frac{1}{3(x^2 + 4x) + 2} = \frac{1}{3x^2 + 12x + 2}` },
    { title: "Part (b): Compute g(f(x))", math: String.raw`k(x) = g(f(x)) = \left(\frac{1}{3x + 2}\right)^2 + 4\left(\frac{1}{3x + 2}\right) = \frac{1}{(3x + 2)^2} + \frac{4}{3x + 2}` }
  ],
  String.raw`(f \circ g)(x) = \frac{1}{3x^2 + 12x + 2}, \qquad (g \circ f)(x) = \frac{1}{(3x + 2)^2} + \frac{4}{3x + 2}`, "MTH101 · Sheet 1 · Problem 4 (ii)"
);

addMathProblem("math-1", 19, 4, "Composition",
  String.raw`Given $f(x) = \sqrt{x - 1}$ and $g(x) = x^2 + 1$, find both:
  $$a)\; h(x) = (f \circ g)(x) \qquad b)\; k(x) = (g \circ f)(x)$$`,
  String.raw`Watch how $+1$ and $-1$ cancel cleanly in part (a), and $(\sqrt{x-1})^2 = x - 1$ (for $x \ge 1$) in part (b).`,
  [
    { title: "Part (a): Compute f(g(x))", math: String.raw`h(x) = f(g(x)) = \sqrt{(x^2 + 1) - 1} = \sqrt{x^2} = |x|` },
    { title: "Part (b): Compute g(f(x))", math: String.raw`k(x) = g(f(x)) = (\sqrt{x - 1})^2 + 1 = (x - 1) + 1 = x \quad (x \ge 1)` }
  ],
  String.raw`(f \circ g)(x) = |x|, \qquad (g \circ f)(x) = x \;(x \ge 1)`, "MTH101 · Sheet 1 · Problem 4 (iii)"
);

// =========================================================================
// SHEET 2 — Exponentials & Logarithms (20 Problems)
// =========================================================================
addMathProblem("math-2", 1, 2, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{1}{5^x + 2}$$`,
  String.raw`Remember that $5^x > 0$ for every real number $x$, so can $5^x + 2$ ever equal zero?`,
  [
    { title: "Check denominator", math: String.raw`5^x > 0 \text{ for all } x \in \mathbb{R} \implies 5^x + 2 > 2 > 0` },
    { title: "Conclude domain", math: String.raw`\text{The denominator is never zero, so all real numbers are allowed.}` }
  ],
  String.raw`\text{Domain} = \mathbb{R} = (-\infty, \infty)`, "MTH101 · Sheet 2 · Problem 1 (i)"
);

addMathProblem("math-2", 2, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \sqrt{5^x - 125}$$`,
  String.raw`Rewrite $125$ as a power of $5$ ($125 = 5^3$).`,
  [
    { title: "Apply square root condition", math: String.raw`5^x - 125 \ge 0 \implies 5^x \ge 125` },
    { title: "Rewrite with base 5", math: String.raw`5^x \ge 5^3 \implies x \ge 3` }
  ],
  String.raw`\text{Domain} = [3, \infty)`, "MTH101 · Sheet 2 · Problem 1 (ii)"
);

addMathProblem("math-2", 3, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x - 2}{e^{3x} - 1}$$`,
  String.raw`Set the denominator $e^{3x} - 1 \ne 0$ and remember $e^0 = 1$.`,
  [
    { title: "Exclude zeros of denominator", math: String.raw`e^{3x} - 1 \ne 0 \implies e^{3x} \ne 1` },
    { title: "Take natural log of both sides", math: String.raw`3x \ne \ln(1) = 0 \implies x \ne 0` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{0\}`, "MTH101 · Sheet 2 · Problem 1 (iii)"
);

addMathProblem("math-2", 4, 2, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \ln(6x + 9)$$`,
  String.raw`The argument inside $\ln(\square)$ must be strictly positive ($> 0$).`,
  [
    { title: "Apply logarithm domain rule", math: String.raw`6x + 9 > 0` },
    { title: "Solve for x", math: String.raw`6x > -9 \implies x > -\frac{9}{6} = -\frac{3}{2}` }
  ],
  String.raw`\text{Domain} = \left(-\frac{3}{2},\; \infty\right)`, "MTH101 · Sheet 2 · Problem 1 (iv)"
);

addMathProblem("math-2", 5, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x - 1}{\ln(4x - 4)}$$`,
  String.raw`You need TWO conditions: $4x - 4 > 0$ (for $\ln$) AND $\ln(4x - 4) \ne 0$ (denominator $\ne 0$).`,
  [
    { title: "Condition 1: Argument of ln must be positive", math: String.raw`4x - 4 > 0 \implies x > 1` },
    { title: "Condition 2: Denominator cannot be zero", math: String.raw`\ln(4x - 4) \ne 0 \implies 4x - 4 \ne e^0 = 1 \implies 4x \ne 5 \implies x \ne \frac{5}{4}` },
    { title: "Combine both conditions", math: String.raw`x > 1 \text{ and } x \ne \frac{5}{4}` }
  ],
  String.raw`\text{Domain} = (1, \infty) \setminus \left\{\frac{5}{4}\right\} = \left(1, \frac{5}{4}\right) \cup \left(\frac{5}{4}, \infty\right)`, "MTH101 · Sheet 2 · Problem 1 (v)"
);

addMathProblem("math-2", 6, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{2}{\sqrt{e^{-x} + 8}}$$`,
  String.raw`Remember that $e^{-x} > 0$ for every real $x$.`,
  [
    { title: "Check inside of denominator square root", math: String.raw`\text{Need } e^{-x} + 8 > 0` },
    { title: "Apply exponential positivity", math: String.raw`\text{Since } e^{-x} > 0 \text{ for all } x \in \mathbb{R},\; e^{-x} + 8 > 8 > 0 \text{ always holds.}` }
  ],
  String.raw`\text{Domain} = \mathbb{R} = (-\infty, \infty)`, "MTH101 · Sheet 2 · Problem 1 (vi)"
);

addMathProblem("math-2", 7, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \sqrt[3]{\log(3x) - 6}$$`,
  String.raw`A cube root ($\sqrt[3]{\square}$) accepts negative, zero, and positive numbers — only $\log(3x)$ restricts $x$!`,
  [
    { title: "Check cube root", math: String.raw`\text{Cube root } \sqrt[3]{\cdot} \text{ is defined for all real inputs (no } \ge 0 \text{ needed).}` },
    { title: "Check logarithm argument", math: String.raw`3x > 0 \implies x > 0` }
  ],
  String.raw`\text{Domain} = (0, \infty)`, "MTH101 · Sheet 2 · Problem 1 (vii)"
);

addMathProblem("math-2", 8, 2, "Logarithms",
  String.raw`Evaluate the logarithm: $$\log_2(32)$$`,
  String.raw`Ask: $2$ raised to what power equals $32$?`,
  [
    { title: "Rewrite 32 as a power of 2", math: String.raw`32 = 2^5` },
    { title: "Apply identity log_a(a^x) = x", math: String.raw`\log_2(2^5) = 5` }
  ],
  String.raw`5`, "MTH101 · Sheet 2 · Problem 2 (i)"
);

addMathProblem("math-2", 9, 2, "Logarithms",
  String.raw`Evaluate the logarithm: $$\log_3(81)$$`,
  String.raw`Express $81$ as a power of $3$.`,
  [
    { title: "Rewrite 81 as a power of 3", math: String.raw`81 = 3^4` },
    { title: "Evaluate", math: String.raw`\log_3(3^4) = 4` }
  ],
  String.raw`4`, "MTH101 · Sheet 2 · Problem 2 (ii)"
);

addMathProblem("math-2", 10, 2, "Logarithms",
  String.raw`Solve for $x$: $$\log_5(x) = 3$$`,
  String.raw`Convert logarithmic form $\log_a(x) = y$ to exponential form $x = a^y$.`,
  [
    { title: "Convert to exponential form", math: String.raw`x = 5^3` },
    { title: "Compute power", math: String.raw`x = 125` }
  ],
  String.raw`x = 125`, "MTH101 · Sheet 2 · Problem 2 (iii)"
);

addMathProblem("math-2", 11, 2, "Log Properties",
  String.raw`Use properties of logarithms to rewrite as a sum, difference, or multiple of logarithms: $$\ln(xyz)$$`,
  String.raw`Apply the product rule $\ln(ab) = \ln a + \ln b$.`,
  [
    { title: "Apply product rule twice", math: String.raw`\ln(xyz) = \ln x + \ln y + \ln z` }
  ],
  String.raw`\ln x + \ln y + \ln z`, "MTH101 · Sheet 2 · Problem 3 (i)"
);

addMathProblem("math-2", 12, 2, "Log Properties",
  String.raw`Use properties of logarithms to rewrite: $$\ln\sqrt{x^3 + 2}$$`,
  String.raw`First write $\sqrt{\square} = (\square)^{1/2}$, then apply the power rule.`,
  [
    { title: "Rewrite square root as power 1/2", math: String.raw`\ln\sqrt{x^3 + 2} = \ln\bigl((x^3 + 2)^{1/2}\bigr)` },
    { title: "Bring exponent to front", math: String.raw`= \frac{1}{2}\ln(x^3 + 2)` }
  ],
  String.raw`\frac{1}{2}\ln(x^3 + 2)`, "MTH101 · Sheet 2 · Problem 3 (ii)"
);

addMathProblem("math-2", 13, 2, "Log Properties",
  String.raw`Combine into a single logarithm using log properties: $$\ln(x - 2) - \ln(x + 2)$$`,
  String.raw`Use the quotient rule $\ln A - \ln B = \ln\left(\frac{A}{B}\right)$.`,
  [
    { title: "Apply quotient rule", math: String.raw`\ln(x - 2) - \ln(x + 2) = \ln\!\left(\frac{x - 2}{x + 2}\right)` }
  ],
  String.raw`\ln\!\left(\frac{x - 2}{x + 2}\right)`, "MTH101 · Sheet 2 · Problem 3 (iii)"
);

addMathProblem("math-2", 14, 3, "Log Properties",
  String.raw`Combine into a single logarithm using log properties: $$3\ln x - \frac{2}{3}\ln(x + 7)$$`,
  String.raw`Move coefficients inside as powers first, then combine subtraction into a fraction.`,
  [
    { title: "Apply power rule to both terms", math: String.raw`3\ln x - \frac{2}{3}\ln(x + 7) = \ln(x^3) - \ln\!\left((x + 7)^{2/3}\right)` },
    { title: "Apply quotient rule", math: String.raw`= \ln\!\left(\frac{x^3}{(x + 7)^{2/3}}\right) = \ln\!\left(\frac{x^3}{\sqrt[3]{(x + 7)^2}}\right)` }
  ],
  String.raw`\ln\!\left(\frac{x^3}{\sqrt[3]{(x + 7)^2}}\right)`, "MTH101 · Sheet 2 · Problem 3 (iv)"
);

addMathProblem("math-2", 15, 3, "Log Equations",
  String.raw`Solve for $x$: $$\log_2 x + \log_2 4 = 5$$`,
  String.raw`Combine the left side with the product rule (or note $\log_2 4 = 2$).`,
  [
    { title: "Combine logarithms on the left", math: String.raw`\log_2(4x) = 5` },
    { title: "Convert to exponential form", math: String.raw`4x = 2^5 = 32 \implies x = \frac{32}{4} = 8` },
    { title: "Domain check", math: String.raw`x = 8 > 0 \;\checkmark` }
  ],
  String.raw`x = 8`, "MTH101 · Sheet 2 · Problem 4 (i)"
);

addMathProblem("math-2", 16, 3, "Log Equations",
  String.raw`Solve for $x$: $$\log_3 x - \log_3 2 = 2$$`,
  String.raw`Use the quotient rule $\log_3 x - \log_3 2 = \log_3\left(\frac{x}{2}\right)$.`,
  [
    { title: "Combine using quotient rule", math: String.raw`\log_3\!\left(\frac{x}{2}\right) = 2` },
    { title: "Convert to exponential form", math: String.raw`\frac{x}{2} = 3^2 = 9 \implies x = 18` },
    { title: "Domain check", math: String.raw`x = 18 > 0 \;\checkmark` }
  ],
  String.raw`x = 18`, "MTH101 · Sheet 2 · Problem 4 (ii)"
);

addMathProblem("math-2", 17, 4, "Log Equations",
  String.raw`Solve for $x$: $$\log_2(x + 2) + \log_2(x - 2) = 3$$`,
  String.raw`Combine with the product rule, solve the quadratic, and check the domain ($x > 2$)!`,
  [
    { title: "Combine using product rule", math: String.raw`\log_2\bigl((x + 2)(x - 2)\bigr) = 3 \implies \log_2(x^2 - 4) = 3` },
    { title: "Convert to exponential form", math: String.raw`x^2 - 4 = 2^3 = 8 \implies x^2 = 12 \implies x = \pm\sqrt{12} = \pm 2\sqrt{3}` },
    { title: "Check logarithm domain (x - 2 > 0)", math: String.raw`x = -2\sqrt{3} \text{ is rejected because } x - 2 < 0.\; \text{Only } x = 2\sqrt{3} \approx 3.46 \text{ is valid.}` }
  ],
  String.raw`x = 2\sqrt{3} = \sqrt{12}`, "MTH101 · Sheet 2 · Problem 4 (iii)"
);

addMathProblem("math-2", 18, 3, "Log Equations",
  String.raw`Solve for $x$: $$\ln(x + 3)^2 = 4$$`,
  String.raw`Exponentiate both sides (or bring the power down: $2\ln|x + 3| = 4$) and don't forget both $\pm$ roots!`,
  [
    { title: "Exponentiate both sides with base e", math: String.raw`(x + 3)^2 = e^4` },
    { title: "Take square root of both sides", math: String.raw`x + 3 = \pm e^2` },
    { title: "Solve for x", math: String.raw`x = e^2 - 3 \quad \text{or} \quad x = -e^2 - 3` }
  ],
  String.raw`x = e^2 - 3 \quad \text{or} \quad x = -e^2 - 3`, "MTH101 · Sheet 2 · Problem 4 (iv)"
);

addMathProblem("math-2", 19, 4, "Exponential Equations",
  String.raw`Solve for $x$: $$e^{2x} - 5e^x + 6 = 0$$`,
  String.raw`Let $u = e^x$ to turn this into a quadratic equation $u^2 - 5u + 6 = 0$.`,
  [
    { title: "Substitute u = e^x", math: String.raw`u^2 - 5u + 6 = 0` },
    { title: "Factor quadratic", math: String.raw`(u - 2)(u - 3) = 0 \implies u = 2 \text{ or } u = 3` },
    { title: "Back-substitute e^x = u and take ln", math: String.raw`e^x = 2 \implies x = \ln 2; \qquad e^x = 3 \implies x = \ln 3` }
  ],
  String.raw`x = \ln 2 \quad \text{or} \quad x = \ln 3`, "MTH101 · Sheet 2 · Problem 4 (v)"
);

addMathProblem("math-2", 20, 4, "Exponential Equations",
  String.raw`Solve for $x$: $$e^{2x} + e^x - 12 = 0$$`,
  String.raw`Substitute $u = e^x$, factor, and remember $e^x$ can NEVER be negative!`,
  [
    { title: "Substitute u = e^x", math: String.raw`u^2 + u - 12 = 0` },
    { title: "Factor quadratic", math: String.raw`(u + 4)(u - 3) = 0 \implies u = -4 \text{ or } u = 3` },
    { title: "Reject negative exponential value", math: String.raw`e^x = -4 \text{ has no real solution } (e^x > 0). \quad e^x = 3 \implies x = \ln 3` }
  ],
  String.raw`x = \ln 3`, "MTH101 · Sheet 2 · Problem 4 (vi)"
);

// =========================================================================
// SHEET 3 — Limits & Continuity (18 Problems)
// =========================================================================
addMathProblem("math-3", 1, 2, "Limits",
  String.raw`Evaluate the limit if it exists: $$\lim_{x \to 0} (x^2 - 3x + 1)$$`,
  String.raw`Always try direct substitution first!`,
  [
    { title: "Direct substitution x = 0", math: String.raw`(0)^2 - 3(0) + 1 = 1` }
  ],
  String.raw`1`, "MTH101 · Sheet 3 · Problem 1 (1)"
);

addMathProblem("math-3", 2, 3, "Limits",
  String.raw`Evaluate the limit if it exists: $$\lim_{x \to -3} \frac{x^2 - 9}{2x^2 + 7x + 3}$$`,
  String.raw`Direct substitution gives $\frac{0}{0}$ — factor both numerator and denominator to cancel $(x + 3)$.`,
  [
    { title: "Check indeterminate form", math: String.raw`\text{At } x = -3:\; \frac{(-3)^2 - 9}{2(-3)^2 + 7(-3) + 3} = \frac{0}{0}` },
    { title: "Factor numerator and denominator", math: String.raw`\lim_{x \to -3} \frac{(x - 3)(x + 3)}{(2x + 1)(x + 3)} = \lim_{x \to -3} \frac{x - 3}{2x + 1}` },
    { title: "Substitute x = -3", math: String.raw`\frac{-3 - 3}{2(-3) + 1} = \frac{-6}{-5} = \frac{6}{5}` }
  ],
  String.raw`\frac{6}{5}`, "MTH101 · Sheet 3 · Problem 1 (2)"
);

addMathProblem("math-3", 3, 3, "Limits",
  String.raw`Evaluate the limit if it exists: $$\lim_{x \to 2} \frac{x^2 - 4}{x^2 + x - 6}$$`,
  String.raw`Direct substitution gives $\frac{0}{0}$ — factor and cancel $(x - 2)$.`,
  [
    { title: "Factor numerator and denominator", math: String.raw`\lim_{x \to 2} \frac{(x - 2)(x + 2)}{(x - 2)(x + 3)} = \lim_{x \to 2} \frac{x + 2}{x + 3}` },
    { title: "Substitute x = 2", math: String.raw`\frac{2 + 2}{2 + 3} = \frac{4}{5}` }
  ],
  String.raw`\frac{4}{5}`, "MTH101 · Sheet 3 · Problem 1 (3)"
);

addMathProblem("math-3", 4, 3, "Limits",
  String.raw`Evaluate the limit if it exists: $$\lim_{x \to 36} \frac{\sqrt{x} - 6}{x - 36}$$`,
  String.raw`Factor the denominator as $x - 36 = (\sqrt{x} - 6)(\sqrt{x} + 6)$ (or multiply by the conjugate $\sqrt{x} + 6$).`,
  [
    { title: "Factor denominator as difference of squares", math: String.raw`\lim_{x \to 36} \frac{\sqrt{x} - 6}{(\sqrt{x} - 6)(\sqrt{x} + 6)} = \lim_{x \to 36} \frac{1}{\sqrt{x} + 6}` },
    { title: "Substitute x = 36", math: String.raw`\frac{1}{\sqrt{36} + 6} = \frac{1}{6 + 6} = \frac{1}{12}` }
  ],
  String.raw`\frac{1}{12}`, "MTH101 · Sheet 3 · Problem 1 (4)"
);

addMathProblem("math-3", 5, 2, "Trig Limits",
  String.raw`Evaluate the limit: $$\lim_{x \to 0} \frac{\sin x}{6x}$$`,
  String.raw`Use the special trigonometric limit $\lim_{x \to 0}\frac{\sin(ax)}{bx} = \frac{a}{b}$.`,
  [
    { title: "Apply standard trig limit rule", math: String.raw`\lim_{x \to 0} \frac{\sin(1 \cdot x)}{6x} = \frac{1}{6}` }
  ],
  String.raw`\frac{1}{6}`, "MTH101 · Sheet 3 · Problem 1 (5)"
);

addMathProblem("math-3", 6, 2, "Trig Limits",
  String.raw`Evaluate the limit: $$\lim_{x \to 0} \frac{\tan 2x}{\tan 5x}$$`,
  String.raw`Use $\lim_{x \to 0}\frac{\tan(ax)}{\tan(bx)} = \frac{a}{b}$.`,
  [
    { title: "Apply tangent limit rule", math: String.raw`\lim_{x \to 0} \frac{\tan 2x}{\tan 5x} = \frac{2}{5}` }
  ],
  String.raw`\frac{2}{5}`, "MTH101 · Sheet 3 · Problem 1 (6)"
);

addMathProblem("math-3", 7, 3, "Piecewise Limits",
  String.raw`Evaluate $\lim_{x \to 2} f(x)$ where: $$f(x) = \begin{cases} x^2 & \text{if } -1 \le x < 2 \\ 3x - 2 & \text{if } x \ge 2 \end{cases}$$`,
  String.raw`Compute the left-hand limit ($x \to 2^-$) and right-hand limit ($x \to 2^+$) and check if they match.`,
  [
    { title: "Left-hand limit (use x^2)", math: String.raw`\lim_{x \to 2^-} f(x) = \lim_{x \to 2^-} x^2 = (2)^2 = 4` },
    { title: "Right-hand limit (use 3x - 2)", math: String.raw`\lim_{x \to 2^+} f(x) = \lim_{x \to 2^+} (3x - 2) = 3(2) - 2 = 4` },
    { title: "Compare both sides", math: String.raw`\lim_{x \to 2^-} f(x) = \lim_{x \to 2^+} f(x) = 4` }
  ],
  String.raw`\lim_{x \to 2} f(x) = 4`, "MTH101 · Sheet 3 · Problem 1 (7)"
);

addMathProblem("math-3", 8, 3, "Piecewise Limits",
  String.raw`Evaluate $\lim_{x \to 3} f(x)$ where: $$f(x) = \begin{cases} 2x + 2 & \text{if } x < 3 \\ 4 & \text{if } x = 3 \\ x^2 - 1 & \text{if } x > 3 \end{cases}$$`,
  String.raw`The limit depends ONLY on $x \to 3^-$ and $x \to 3^+$, NOT on the value $f(3) = 4$!`,
  [
    { title: "Left-hand limit (x < 3)", math: String.raw`\lim_{x \to 3^-} (2x + 2) = 2(3) + 2 = 8` },
    { title: "Right-hand limit (x > 3)", math: String.raw`\lim_{x \to 3^+} (x^2 - 1) = 3^2 - 1 = 8` },
    { title: "Conclusion (f(3)=4 does not affect the limit)", math: String.raw`\text{Since both one-sided limits equal } 8,\; \lim_{x \to 3} f(x) = 8.` }
  ],
  String.raw`\lim_{x \to 3} f(x) = 8`, "MTH101 · Sheet 3 · Problem 1 (8)"
);

addMathProblem("math-3", 9, 3, "Limits at Infinity",
  String.raw`Evaluate the limit: $$\lim_{x \to \infty} \frac{6x^3 - x + 4}{2x^{10} + 5x}$$`,
  String.raw`For $x \to \pm\infty$, keep only the highest-power terms in numerator and denominator.`,
  [
    { title: "Keep dominant highest-degree terms", math: String.raw`\lim_{x \to \infty} \frac{6x^3}{2x^{10}} = \lim_{x \to \infty} \frac{3}{x^7}` },
    { title: "Evaluate as x grows to infinity", math: String.raw`\frac{3}{\infty} = 0` }
  ],
  String.raw`0`, "MTH101 · Sheet 3 · Problem 1 (9)"
);

addMathProblem("math-3", 10, 3, "Limits at Infinity",
  String.raw`Evaluate the limit: $$\lim_{x \to -\infty} \frac{3x^3 + 2x + 1}{x^2 + 5}$$`,
  String.raw`Keep the highest powers $\frac{3x^3}{x^2} = 3x$, and watch the sign as $x \to -\infty$!`,
  [
    { title: "Keep dominant highest-degree terms", math: String.raw`\lim_{x \to -\infty} \frac{3x^3}{x^2} = \lim_{x \to -\infty} 3x` },
    { title: "Evaluate as x -> -infinity", math: String.raw`3(-\infty) = -\infty` }
  ],
  String.raw`-\infty`, "MTH101 · Sheet 3 · Problem 1 (10)"
);

addMathProblem("math-3", 11, 2, "Limits at Infinity",
  String.raw`Evaluate the limit: $$\lim_{x \to \infty} \frac{7x^2 + 9x + 2}{2x^2 + 1}$$`,
  String.raw`Numerator and denominator have the same degree ($x^2$), so take the ratio of leading coefficients.`,
  [
    { title: "Keep highest-degree terms", math: String.raw`\lim_{x \to \infty} \frac{7x^2}{2x^2} = \frac{7}{2}` }
  ],
  String.raw`\frac{7}{2}`, "MTH101 · Sheet 3 · Problem 1 (11)"
);

addMathProblem("math-3", 12, 3, "Continuity",
  String.raw`Discuss the continuity of the function at $x = -1$: $$f(x) = \frac{x^2 - 1}{x + 1}$$`,
  String.raw`Check all 3 continuity conditions: (1) Is $f(-1)$ defined? (2) Does the limit exist? (3) Are they equal?`,
  [
    { title: "Check condition 1: Is f(-1) defined?", math: String.raw`f(-1) = \frac{(-1)^2 - 1}{-1 + 1} = \frac{0}{0} \quad (\text{undefined!})` },
    { title: "Conclusion", math: String.raw`\text{Condition 1 fails, so } f(x) \text{ is discontinuous at } x = -1 \text{ (removable discontinuity).}` }
  ],
  String.raw`\text{Discontinuous at } x = -1 \text{ because } f(-1) \text{ is undefined}`, "MTH101 · Sheet 3 · Problem 2 (i)"
);

addMathProblem("math-3", 13, 3, "Continuity",
  String.raw`Discuss the continuity at $x = 2$: $$f(x) = \begin{cases} x - 3 & \text{if } x \le 2 \\ 4x - 7 & \text{if } x > 2 \end{cases}$$`,
  String.raw`Compare $f(2)$, $\lim_{x \to 2^-} f(x)$, and $\lim_{x \to 2^+} f(x)$.`,
  [
    { title: "1. Function value at x = 2", math: String.raw`f(2) = 2 - 3 = -1` },
    { title: "2. One-sided limits", math: String.raw`\lim_{x \to 2^-} (x - 3) = -1, \qquad \lim_{x \to 2^+} (4x - 7) = 4(2) - 7 = 1` },
    { title: "3. Compare", math: String.raw`\lim_{x \to 2^-} f(x) = -1 \ne 1 = \lim_{x \to 2^+} f(x) \implies \lim_{x \to 2} f(x) \text{ does not exist.}` }
  ],
  String.raw`\text{Discontinuous at } x = 2 \text{ (left limit } -1 \ne \text{ right limit } 1\text{)}`, "MTH101 · Sheet 3 · Problem 2 (ii)"
);

addMathProblem("math-3", 14, 3, "Continuity",
  String.raw`Discuss the continuity at $x = 1$: $$f(x) = \begin{cases} x^2 + 4 & \text{if } x \ne 1 \\ 5 & \text{if } x = 1 \end{cases}$$`,
  String.raw`Check $f(1)$ and $\lim_{x \to 1} f(x)$ and see if they match.`,
  [
    { title: "1. Value at x = 1", math: String.raw`f(1) = 5` },
    { title: "2. Limit as x -> 1", math: String.raw`\lim_{x \to 1} (x^2 + 4) = 1^2 + 4 = 5` },
    { title: "3. Compare value and limit", math: String.raw`f(1) = \lim_{x \to 1} f(x) = 5 \;\checkmark` }
  ],
  String.raw`\text{Continuous at } x = 1`, "MTH101 · Sheet 3 · Problem 2 (iii)"
);

addMathProblem("math-3", 15, 4, "Continuity",
  String.raw`Discuss the continuity at the transition points $x = -1$ and $x = 1$: $$f(x) = \begin{cases} 3x - 1 & \text{if } x \le -1 \\ x^2 + 5x & \text{if } -1 < x < 1 \\ 3x^3 & \text{if } x \ge 1 \end{cases}$$`,
  String.raw`Test left/right limits and function value separately at $x = -1$ and at $x = 1$.`,
  [
    { title: "At x = -1", math: String.raw`f(-1) = 3(-1) - 1 = -4, \quad \lim_{x \to -1^-} (3x - 1) = -4, \quad \lim_{x \to -1^+} (x^2 + 5x) = 1 - 5 = -4 \implies \text{Continuous at } x = -1` },
    { title: "At x = 1", math: String.raw`f(1) = 3(1)^3 = 3, \quad \lim_{x \to 1^-} (x^2 + 5x) = 1 + 5 = 6, \quad \lim_{x \to 1^+} (3x^3) = 3` },
    { title: "Conclusion at x = 1", math: String.raw`\text{Left limit } (6) \ne \text{Right limit } (3) \implies \text{Discontinuous at } x = 1.` }
  ],
  String.raw`\text{Continuous at } x = -1;\;\; \text{Discontinuous at } x = 1`, "MTH101 · Sheet 3 · Problem 2 (iv)"
);

addMathProblem("math-3", 16, 3, "Continuity Parameter",
  String.raw`Find the value of the constant $b$ that makes the function continuous at $x = 0.5$: $$f(x) = \begin{cases} x^3, & x < 0.5 \\ bx^2, & x \ge 0.5 \end{cases}$$`,
  String.raw`Set the left-hand limit equal to the right-hand limit at $x = 0.5$.`,
  [
    { title: "Equate left-hand and right-hand limits at x = 0.5", math: String.raw`\lim_{x \to 0.5^-} x^3 = \lim_{x \to 0.5^+} bx^2` },
    { title: "Substitute x = 0.5", math: String.raw`(0.5)^3 = b(0.5)^2 \implies 0.125 = 0.25b` },
    { title: "Solve for b", math: String.raw`b = \frac{0.125}{0.25} = 0.5 = \frac{1}{2}` }
  ],
  String.raw`b = 0.5 = \frac{1}{2}`, "MTH101 · Sheet 3 · Problem 3"
);

addMathProblem("math-3", 17, 3, "Graphical Continuity",
  String.raw`Based on the graph of $f(x)$ below, determine every $x$-value where the function is **discontinuous** and state why.`,
  String.raw`Look for jumps (broken curve where left $\ne$ right limit) and open holes (missing point).`,
  [
    { title: "At x = -4 (Jump discontinuity)", math: String.raw`\lim_{x \to -4^-} f(x) = 3 \ne -2 = \lim_{x \to -4^+} f(x)` },
    { title: "At x = 2 (Jump discontinuity)", math: String.raw`\lim_{x \to 2^-} f(x) = -1 \ne 5 = \lim_{x \to 2^+} f(x)` },
    { title: "At x = 4 (Hole / Undefined)", math: String.raw`f(4) \text{ is undefined (open circle at } (4, 2)\text{).}` }
  ],
  String.raw`\text{Discontinuous at } x = -4,\; x = 2,\; \text{and } x = 4`, "MTH101 · Sheet 3 · Problem 4",
  { customSvg: SHEET3_P4_GRAPH_SVG }
);

addMathProblem("math-3", 18, 3, "Continuity Parameter",
  String.raw`Find the relation between $a$ and $b$ if the following function is continuous at $x = 4$: $$f(x) = \begin{cases} ax - 3 & \text{if } x \le 4 \\ bx + 8 & \text{if } x > 4 \end{cases}$$`,
  String.raw`Set $\lim_{x \to 4^-} f(x) = \lim_{x \to 4^+} f(x)$ and simplify the equation relating $a$ and $b$.`,
  [
    { title: "Equate left and right limits at x = 4", math: String.raw`a(4) - 3 = b(4) + 8` },
    { title: "Collect a and b terms", math: String.raw`4a - 4b = 11 \quad \text{or} \quad a - b = \frac{11}{4}` }
  ],
  String.raw`4a - 4b = 11 \quad \left(\text{equivalently } a = b + \frac{11}{4}\right)`, "MTH101 · Sheet 3 · Problem 5"
);

// =========================================================================
// SHEET 4 — Differentiation Rules & Chain Rule (22 Problems)
// =========================================================================
addMathProblem("math-4", 1, 2, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = 5$$`,
  String.raw`The derivative of any constant $k$ is $0$.`,
  [
    { title: "Apply constant rule", math: String.raw`f'(x) = \frac{d}{dx}(5) = 0` }
  ],
  String.raw`f'(x) = 0`, "MTH101 · Sheet 4 · Problem 1 (1)"
);

addMathProblem("math-4", 2, 2, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = 4x^5 + 2x^{-3}$$`,
  String.raw`Apply the power rule $\frac{d}{dx}(x^n) = nx^{n-1}$ to each term.`,
  [
    { title: "Differentiate term-by-term", math: String.raw`f'(x) = 4(5x^4) + 2(-3x^{-4})` },
    { title: "Simplify", math: String.raw`f'(x) = 20x^4 - 6x^{-4} = 20x^4 - \frac{6}{x^4}` }
  ],
  String.raw`f'(x) = 20x^4 - 6x^{-4}`, "MTH101 · Sheet 4 · Problem 1 (2)"
);

addMathProblem("math-4", 3, 3, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = \sqrt[5]{x} + \frac{1}{\sqrt[3]{x}}$$`,
  String.raw`Rewrite both roots as fractional exponents: $x^{1/5} + x^{-1/3}$.`,
  [
    { title: "Rewrite radicals as powers", math: String.raw`f(x) = x^{1/5} + x^{-1/3}` },
    { title: "Apply power rule", math: String.raw`f'(x) = \frac{1}{5}x^{-4/5} - \frac{1}{3}x^{-4/3}` }
  ],
  String.raw`f'(x) = \frac{1}{5}x^{-4/5} - \frac{1}{3}x^{-4/3}`, "MTH101 · Sheet 4 · Problem 1 (3)"
);

addMathProblem("math-4", 4, 2, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = x^3 - \frac{7}{x} + 4$$`,
  String.raw`Rewrite $-\frac{7}{x}$ as $-7x^{-1}$ before applying the power rule.`,
  [
    { title: "Rewrite with negative exponent", math: String.raw`f(x) = x^3 - 7x^{-1} + 4` },
    { title: "Differentiate each term", math: String.raw`f'(x) = 3x^2 - 7(-1)x^{-2} + 0 = 3x^2 + \frac{7}{x^2}` }
  ],
  String.raw`f'(x) = 3x^2 + \frac{7}{x^2}`, "MTH101 · Sheet 4 · Problem 1 (4)"
);

addMathProblem("math-4", 5, 2, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = \frac{1}{x + 3}$$`,
  String.raw`Rewrite as $(x + 3)^{-1}$ (or use the quotient rule).`,
  [
    { title: "Rewrite as negative power", math: String.raw`f(x) = (x + 3)^{-1}` },
    { title: "Differentiate using general power rule", math: String.raw`f'(x) = -1(x + 3)^{-2}(1) = -\frac{1}{(x + 3)^2}` }
  ],
  String.raw`f'(x) = -\frac{1}{(x + 3)^2}`, "MTH101 · Sheet 4 · Problem 1 (5)"
);

addMathProblem("math-4", 6, 3, "Quotient Rule",
  String.raw`Find the derivative of the function: $$y(x) = \frac{2x^3 + 7}{x + 4}$$`,
  String.raw`Use the quotient rule $\frac{g'h - gh'}{h^2}$ with $g = 2x^3 + 7$ and $h = x + 4$.`,
  [
    { title: "Apply quotient rule", math: String.raw`y'(x) = \frac{(6x^2)(x + 4) - (2x^3 + 7)(1)}{(x + 4)^2}` },
    { title: "Expand and combine like terms in numerator", math: String.raw`y'(x) = \frac{6x^3 + 24x^2 - 2x^3 - 7}{(x + 4)^2} = \frac{4x^3 + 24x^2 - 7}{(x + 4)^2}` }
  ],
  String.raw`y'(x) = \frac{4x^3 + 24x^2 - 7}{(x + 4)^2}`, "MTH101 · Sheet 4 · Problem 1 (6)"
);

addMathProblem("math-4", 7, 3, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = \sqrt{x^3 - 2x + 2}$$`,
  String.raw`Write as $(x^3 - 2x + 2)^{1/2}$ and remember to multiply by the derivative of the inside!`,
  [
    { title: "Rewrite square root as power 1/2", math: String.raw`f(x) = (x^3 - 2x + 2)^{1/2}` },
    { title: "Apply general power rule", math: String.raw`f'(x) = \frac{1}{2}(x^3 - 2x + 2)^{-1/2}(3x^2 - 2)` },
    { title: "Write neatly as a fraction", math: String.raw`f'(x) = \frac{3x^2 - 2}{2\sqrt{x^3 - 2x + 2}}` }
  ],
  String.raw`f'(x) = \frac{3x^2 - 2}{2\sqrt{x^3 - 2x + 2}}`, "MTH101 · Sheet 4 · Problem 1 (7)"
);

addMathProblem("math-4", 8, 3, "Derivatives",
  String.raw`Find the derivative of the function: $$f(x) = (x^2 - 9)^{3/2}$$`,
  String.raw`Apply $\frac{d}{dx}[g(x)]^n = n[g(x)]^{n-1}g'(x)$.`,
  [
    { title: "Apply general power rule", math: String.raw`f'(x) = \frac{3}{2}(x^2 - 9)^{1/2} \cdot (2x)` },
    { title: "Simplify coefficient", math: String.raw`f'(x) = 3x\sqrt{x^2 - 9}` }
  ],
  String.raw`f'(x) = 3x\sqrt{x^2 - 9}`, "MTH101 · Sheet 4 · Problem 1 (8)"
);

addMathProblem("math-4", 9, 4, "Product Rule",
  String.raw`Find the derivative of the function: $$f(x) = x^2(x^3 - 4x)^7$$`,
  String.raw`Use the product rule with $g = x^2$ and $h = (x^3 - 4x)^7$ (using chain rule for $h'$).`,
  [
    { title: "Apply product rule", math: String.raw`f'(x) = (2x)(x^3 - 4x)^7 + x^2 \cdot 7(x^3 - 4x)^6(3x^2 - 4)` },
    { title: "Clean up terms", math: String.raw`f'(x) = 2x(x^3 - 4x)^7 + 7x^2(3x^2 - 4)(x^3 - 4x)^6` }
  ],
  String.raw`f'(x) = 2x(x^3 - 4x)^7 + 7x^2(3x^2 - 4)(x^3 - 4x)^6`, "MTH101 · Sheet 4 · Problem 1 (9)"
);

addMathProblem("math-4", 10, 4, "Quotient Rule",
  String.raw`Find the derivative of the function: $$y = \frac{x}{\sqrt{x^2 + 25}}$$`,
  String.raw`Use the quotient rule with $g = x$ and $h = (x^2 + 25)^{1/2}$.`,
  [
    { title: "Apply quotient rule", math: String.raw`y' = \frac{(1)\sqrt{x^2 + 25} - x \cdot \frac{2x}{2\sqrt{x^2 + 25}}}{x^2 + 25}` },
    { title: "Combine numerator over common denominator", math: String.raw`y' = \frac{\frac{(x^2 + 25) - x^2}{\sqrt{x^2 + 25}}}{x^2 + 25} = \frac{25}{(x^2 + 25)^{3/2}}` }
  ],
  String.raw`y' = \frac{25}{(x^2 + 25)^{3/2}}`, "MTH101 · Sheet 4 · Problem 1 (10)"
);

addMathProblem("math-4", 11, 2, "Exp Derivatives",
  String.raw`Find the derivative of the function: $$y = e^{2x + 3}$$`,
  String.raw`Use $\frac{d}{dx}e^{g(x)} = g'(x)e^{g(x)}$.`,
  [
    { title: "Apply exponential derivative rule", math: String.raw`y' = (2)e^{2x + 3} = 2e^{2x + 3}` }
  ],
  String.raw`y' = 2e^{2x + 3}`, "MTH101 · Sheet 4 · Problem 2 (1)"
);

addMathProblem("math-4", 12, 4, "Exp Derivatives",
  String.raw`Find the derivative of the function: $$y = x^2 e^{\sqrt{x + 1}}$$`,
  String.raw`Use the product rule, and remember $\frac{d}{dx}\sqrt{x + 1} = \frac{1}{2\sqrt{x + 1}}$.`,
  [
    { title: "Apply product rule", math: String.raw`y' = (2x)e^{\sqrt{x + 1}} + x^2 \cdot e^{\sqrt{x + 1}} \cdot \frac{1}{2\sqrt{x + 1}}` },
    { title: "Simplify", math: String.raw`y' = 2x e^{\sqrt{x + 1}} + \frac{x^2 e^{\sqrt{x + 1}}}{2\sqrt{x + 1}}` }
  ],
  String.raw`y' = 2xe^{\sqrt{x + 1}} + \frac{x^2 e^{\sqrt{x + 1}}}{2\sqrt{x + 1}}`, "MTH101 · Sheet 4 · Problem 2 (2)"
);

addMathProblem("math-4", 13, 3, "Product Rule",
  String.raw`Find the derivative of the function: $$y = e^x \ln(x - 1)$$`,
  String.raw`Use the product rule with $g = e^x$ and $h = \ln(x - 1)$.`,
  [
    { title: "Apply product rule", math: String.raw`y' = e^x \ln(x - 1) + e^x \cdot \frac{1}{x - 1}` }
  ],
  String.raw`y' = e^x\ln(x - 1) + \frac{e^x}{x - 1}`, "MTH101 · Sheet 4 · Problem 2 (3)"
);

addMathProblem("math-4", 14, 2, "Log Derivatives",
  String.raw`Find the derivative of the function: $$y = 3\ln x$$`,
  String.raw`Constant multiple times $\frac{d}{dx}(\ln x) = \frac{1}{x}$.`,
  [
    { title: "Differentiate", math: String.raw`y' = 3 \cdot \frac{1}{x} = \frac{3}{x}` }
  ],
  String.raw`y' = \frac{3}{x}`, "MTH101 · Sheet 4 · Problem 2 (4)"
);

addMathProblem("math-4", 15, 2, "Log Derivatives",
  String.raw`Find the derivative of the function: $$y = \ln(x^3 + 9)$$`,
  String.raw`Use $\frac{d}{dx}\ln[g(x)] = \frac{g'(x)}{g(x)}$.`,
  [
    { title: "Apply logarithmic derivative rule", math: String.raw`y' = \frac{3x^2}{x^3 + 9}` }
  ],
  String.raw`y' = \frac{3x^2}{x^3 + 9}`, "MTH101 · Sheet 4 · Problem 2 (5)"
);

addMathProblem("math-4", 16, 3, "Quotient Rule",
  String.raw`Find the derivative of the function: $$y = \frac{\ln x}{x^2}$$`,
  String.raw`Apply the quotient rule with $g = \ln x$ and $h = x^2$.`,
  [
    { title: "Apply quotient rule", math: String.raw`y' = \frac{\left(\frac{1}{x}\right)x^2 - (\ln x)(2x)}{(x^2)^2}` },
    { title: "Factor out x and cancel", math: String.raw`y' = \frac{x - 2x\ln x}{x^4} = \frac{1 - 2\ln x}{x^3}` }
  ],
  String.raw`y' = \frac{1 - 2\ln x}{x^3}`, "MTH101 · Sheet 4 · Problem 2 (6)"
);

addMathProblem("math-4", 17, 3, "Log Derivatives",
  String.raw`Find the derivative of the function: $$y = \ln\!\left(\frac{x}{x^2 + 1}\right)$$`,
  String.raw`Smart trick: expand using $\ln\left(\frac{A}{B}\right) = \ln A - \ln B$ BEFORE differentiating!`,
  [
    { title: "Expand using log quotient rule", math: String.raw`y = \ln x - \ln(x^2 + 1)` },
    { title: "Differentiate each term easily", math: String.raw`y' = \frac{1}{x} - \frac{2x}{x^2 + 1}` },
    { title: "Optional combined fraction", math: String.raw`y' = \frac{(x^2 + 1) - 2x^2}{x(x^2 + 1)} = \frac{1 - x^2}{x(x^2 + 1)}` }
  ],
  String.raw`y' = \frac{1}{x} - \frac{2x}{x^2 + 1} = \frac{1 - x^2}{x(x^2 + 1)}`, "MTH101 · Sheet 4 · Problem 2 (7)"
);

addMathProblem("math-4", 18, 3, "Log Derivatives",
  String.raw`Find the derivative of the function: $$y = \ln\!\left(x\sqrt{x^2 + 1}\right)$$`,
  String.raw`Use log properties first: $\ln(x\sqrt{x^2+1}) = \ln x + \frac{1}{2}\ln(x^2 + 1)$.`,
  [
    { title: "Expand using log product and power rules", math: String.raw`y = \ln x + \frac{1}{2}\ln(x^2 + 1)` },
    { title: "Differentiate each term", math: String.raw`y' = \frac{1}{x} + \frac{1}{2} \cdot \frac{2x}{x^2 + 1} = \frac{1}{x} + \frac{x}{x^2 + 1}` }
  ],
  String.raw`y' = \frac{1}{x} + \frac{x}{x^2 + 1}`, "MTH101 · Sheet 4 · Problem 2 (8)"
);

addMathProblem("math-4", 19, 3, "Trig Derivatives",
  String.raw`Find the derivative of the function: $$y = \sin(x^3 + 4x^2 + 5)$$`,
  String.raw`Use $\frac{d}{dx}\sin[g(x)] = g'(x)\cos[g(x)]$.`,
  [
    { title: "Apply sine chain rule", math: String.raw`y' = (3x^2 + 8x)\cos(x^3 + 4x^2 + 5)` }
  ],
  String.raw`y' = (3x^2 + 8x)\cos(x^3 + 4x^2 + 5)`, "MTH101 · Sheet 4 · Problem 2 (9)"
);

addMathProblem("math-4", 20, 4, "Trig Derivatives",
  String.raw`Find the derivative of the function: $$y = \cos^2(5x^3 + 10x)$$`,
  String.raw`Rewrite as $\bigl[\cos(5x^3 + 10x)\bigr]^2$ — apply power rule, then derivative of $\cos$, then derivative of inside!`,
  [
    { title: "Outer power rule", math: String.raw`y' = 2\cos(5x^3 + 10x) \cdot \frac{d}{dx}\bigl[\cos(5x^3 + 10x)\bigr]` },
    { title: "Differentiate cosine and inner polynomial", math: String.raw`y' = 2\cos(5x^3 + 10x) \cdot \bigl[-\sin(5x^3 + 10x)\bigr] \cdot (15x^2 + 10)` },
    { title: "Arrange neatly", math: String.raw`y' = -2(15x^2 + 10)\cos(5x^3 + 10x)\sin(5x^3 + 10x)` }
  ],
  String.raw`y' = -2(15x^2 + 10)\cos(5x^3 + 10x)\sin(5x^3 + 10x)`, "MTH101 · Sheet 4 · Problem 2 (10)"
);

addMathProblem("math-4", 21, 3, "Chain Rule",
  String.raw`Use the **chain rule** to find $\frac{dy}{dx}$: $$y = u^2 + 3u, \qquad u = x^5 + 3x^4 + x$$`,
  String.raw`Compute $\frac{dy}{du}$ and $\frac{du}{dx}$ separately, then multiply them using $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$.`,
  [
    { title: "Find dy/du and du/dx", math: String.raw`\frac{dy}{du} = 2u + 3, \qquad \frac{du}{dx} = 5x^4 + 12x^3 + 1` },
    { title: "Multiply via chain rule", math: String.raw`\frac{dy}{dx} = (2u + 3)(5x^4 + 12x^3 + 1)` },
    { title: "Substitute u back in terms of x", math: String.raw`\frac{dy}{dx} = \bigl[2(x^5 + 3x^4 + x) + 3\bigr](5x^4 + 12x^3 + 1)` }
  ],
  String.raw`\frac{dy}{dx} = (2x^5 + 6x^4 + 2x + 3)(5x^4 + 12x^3 + 1)`, "MTH101 · Sheet 4 · Problem 3 (a)"
);

addMathProblem("math-4", 22, 3, "Chain Rule",
  String.raw`Use the **chain rule** to find $\frac{dy}{dx}$: $$y = e^u, \qquad u = 5x^4 + 12x^3 + 1$$`,
  String.raw`Compute $\frac{dy}{du} = e^u$ and $\frac{du}{dx} = 20x^3 + 36x^2$.`,
  [
    { title: "Find dy/du and du/dx", math: String.raw`\frac{dy}{du} = e^u, \qquad \frac{du}{dx} = 20x^3 + 36x^2` },
    { title: "Multiply and substitute u", math: String.raw`\frac{dy}{dx} = (20x^3 + 36x^2)e^{5x^4 + 12x^3 + 1}` }
  ],
  String.raw`\frac{dy}{dx} = (20x^3 + 36x^2)e^{5x^4 + 12x^3 + 1}`, "MTH101 · Sheet 4 · Problem 3 (b)"
);

// =========================================================================
// SHEET 5 — Relative & Absolute Extrema & Higher Derivatives (10 Problems)
// =========================================================================
addMathProblem("math-5", 1, 5, "Relative Extrema",
  String.raw`Find the relative minima and maxima of the function, illustrate the intervals of increase and decrease, and find the maximum and minimum values: $$f(x) = x^4 - 2x^2$$`,
  String.raw`Set $f'(x) = 4x^3 - 4x = 0$ to find critical points, then test the sign of $f'(x)$ in each interval.`,
  [
    { title: "Find derivative and critical points", math: String.raw`f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 0 \implies x = -1,\; 0,\; 1` },
    { title: "Sign test of f'(x) on intervals", math: String.raw`(-\infty,-1): f'(-2)<0\;\downarrow \quad (-1,0): f'(-0.5)>0\;\uparrow \quad (0,1): f'(0.5)<0\;\downarrow \quad (1,\infty): f'(2)>0\;\uparrow` },
    { title: "Evaluate extreme values", math: String.raw`f(-1) = -1,\quad f(0) = 0,\quad f(1) = -1` }
  ],
  String.raw`\text{Inc: } (-1,0)\cup(1,\infty);\;\; \text{Dec: } (-\infty,-1)\cup(0,1);\;\; \text{Rel. max } 0 \text{ at } x=0;\;\; \text{Rel. min } -1 \text{ at } x=\pm 1`, "MTH101 · Sheet 5 · Problem 1 (1)"
);

addMathProblem("math-5", 2, 5, "Relative Extrema",
  String.raw`Find the relative minima and maxima, intervals of increase/decrease, and extreme values of: $$f(x) = 2x^3 - 3x^2 - 12x + 5$$`,
  String.raw`Factor $f'(x) = 6(x^2 - x - 2) = 6(x + 1)(x - 2)$.`,
  [
    { title: "Find critical points", math: String.raw`f'(x) = 6x^2 - 6x - 12 = 6(x + 1)(x - 2) = 0 \implies x = -1,\; 2` },
    { title: "Test sign of f'(x)", math: String.raw`(-\infty,-1): f'(-2)>0\;\uparrow \qquad (-1,2): f'(0)<0\;\downarrow \qquad (2,\infty): f'(3)>0\;\uparrow` },
    { title: "Evaluate extreme values", math: String.raw`f(-1) = -2 - 3 + 12 + 5 = 12 \text{ (rel. max)}; \qquad f(2) = 16 - 12 - 24 + 5 = -15 \text{ (rel. min)}` }
  ],
  String.raw`\text{Inc: } (-\infty,-1)\cup(2,\infty);\;\; \text{Dec: } (-1,2);\;\; \text{Rel. max } 12 \text{ at } x=-1;\;\; \text{Rel. min } -15 \text{ at } x=2`, "MTH101 · Sheet 5 · Problem 1 (2)"
);

addMathProblem("math-5", 3, 4, "Optimization",
  String.raw`Find the amount $s$ that maximizes the value of the function $P$: $$P(s) = -2s^3 + 35s^2 - 100s + 200$$`,
  String.raw`Set $P'(s) = 0$, divide by $-2$, factor $(3s - 5)(s - 10) = 0$, and verify which critical point is a maximum.`,
  [
    { title: "Differentiate and set P'(s) = 0", math: String.raw`P'(s) = -6s^2 + 70s - 100 = 0 \implies 3s^2 - 35s + 50 = 0` },
    { title: "Factor quadratic", math: String.raw`(3s - 5)(s - 10) = 0 \implies s = \frac{5}{3} \text{ or } s = 10` },
    { title: "Sign test for maximum", math: String.raw`\left(-\infty,\tfrac{5}{3}\right): P'(0)<0\;\downarrow \quad \left(\tfrac{5}{3},10\right): P'(2)>0\;\uparrow \quad (10,\infty): P'(11)<0\;\downarrow` }
  ],
  String.raw`s = 10 \text{ maximizes } P \quad \bigl(P(10) = 700\bigr)`, "MTH101 · Sheet 5 · Problem 2"
);

addMathProblem("math-5", 4, 4, "Absolute Extrema",
  String.raw`Find the **absolute extrema** (absolute maximum and minimum) of the function on the closed interval: $$f(x) = x^2 - 6x + 2, \qquad x \in [0, 5]$$`,
  String.raw`Find critical points inside $[0, 5]$, then compare $f(x)$ at the critical point and both endpoints $x = 0$ and $x = 5$.`,
  [
    { title: "Find critical points", math: String.raw`f'(x) = 2x - 6 = 0 \implies x = 3 \in [0, 5]` },
    { title: "Evaluate at critical point and endpoints", math: String.raw`f(0) = 2, \qquad f(3) = 9 - 18 + 2 = -7, \qquad f(5) = 25 - 30 + 2 = -3` }
  ],
  String.raw`\text{Absolute max } = 2 \text{ at } x = 0; \qquad \text{Absolute min } = -7 \text{ at } x = 3`, "MTH101 · Sheet 5 · Problem 3 (1)"
);

addMathProblem("math-5", 5, 4, "Absolute Extrema",
  String.raw`Find the **absolute extrema** of the function on the closed interval: $$f(x) = x^2 - 8x + 10, \qquad x \in [0, 7]$$`,
  String.raw`Solve $f'(x) = 2x - 8 = 0$, then test $x = 0, 4, 7$.`,
  [
    { title: "Find critical point", math: String.raw`f'(x) = 2x - 8 = 0 \implies x = 4 \in [0, 7]` },
    { title: "Evaluate endpoints and critical point", math: String.raw`f(0) = 10, \qquad f(4) = 16 - 32 + 10 = -6, \qquad f(7) = 49 - 56 + 10 = 3` }
  ],
  String.raw`\text{Absolute max } = 10 \text{ at } x = 0; \qquad \text{Absolute min } = -6 \text{ at } x = 4`, "MTH101 · Sheet 5 · Problem 3 (2)"
);

addMathProblem("math-5", 6, 3, "Higher Derivatives",
  String.raw`Find the first three derivatives ($f'$, $f''$, $f'''$) of: $$f(x) = x^4 + 8$$`,
  String.raw`Apply the power rule three times in a row.`,
  [
    { title: "First derivative", math: String.raw`f'(x) = 4x^3` },
    { title: "Second derivative", math: String.raw`f''(x) = 12x^2` },
    { title: "Third derivative", math: String.raw`f'''(x) = 24x` }
  ],
  String.raw`f'(x) = 4x^3, \quad f''(x) = 12x^2, \quad f'''(x) = 24x`, "MTH101 · Sheet 5 · Problem 4 (1)"
);

addMathProblem("math-5", 7, 3, "Higher Derivatives",
  String.raw`Find the first three derivatives ($f'$, $f''$, $f'''$) of: $$f(x) = 4x^5 + 2x^{-3}$$`,
  String.raw`Watch the sign flipping on the negative exponent each time you differentiate!`,
  [
    { title: "First derivative", math: String.raw`f'(x) = 20x^4 - 6x^{-4}` },
    { title: "Second derivative", math: String.raw`f''(x) = 80x^3 + 24x^{-5}` },
    { title: "Third derivative", math: String.raw`f'''(x) = 240x^2 - 120x^{-6}` }
  ],
  String.raw`f'(x) = 20x^4 - 6x^{-4}, \quad f''(x) = 80x^3 + 24x^{-5}, \quad f'''(x) = 240x^2 - 120x^{-6}`, "MTH101 · Sheet 5 · Problem 4 (2)"
);

addMathProblem("math-5", 8, 4, "Absolute Extrema",
  String.raw`Find the **absolute maximum and minimum** of the cubic function on $[0, 4]$: $$f(x) = x^3 - 6x^2 + 9x + 1, \qquad x \in [0, 4]$$`,
  String.raw`Solve $f'(x) = 3x^2 - 12x + 9 = 0$ and compare $f(0), f(1), f(3), f(4)$.`,
  [
    { title: "Find critical points", math: String.raw`f'(x) = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3) = 0 \implies x = 1,\; 3 \in [0, 4]` },
    { title: "Evaluate all candidates", math: String.raw`f(0) = 1, \quad f(1) = 5, \quad f(3) = 1, \quad f(4) = 64 - 96 + 36 + 1 = 5` }
  ],
  String.raw`\text{Absolute max } = 5 \text{ at } x = 1, 4; \qquad \text{Absolute min } = 1 \text{ at } x = 0, 3`, "MTH101 · Sheet 5 · Exam Practice"
);

// =========================================================================
// SHEET 6 — Indefinite Integrals, Definite Integrals & Applications (17 Problems)
// =========================================================================
addMathProblem("math-6", 1, 2, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int 5\,dx$$`,
  String.raw`The integral of a constant $k$ is $kx + C$.`,
  [
    { title: "Integrate constant", math: String.raw`\int 5\,dx = 5x + C` }
  ],
  String.raw`5x + C`, "MTH101 · Sheet 6 · Problem 1 (1)"
);

addMathProblem("math-6", 2, 2, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int 5x\,dx$$`,
  String.raw`Apply the power rule $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$.`,
  [
    { title: "Apply power rule", math: String.raw`5 \cdot \frac{x^{1+1}}{1+1} + C = \frac{5}{2}x^2 + C` }
  ],
  String.raw`\frac{5}{2}x^2 + C`, "MTH101 · Sheet 6 · Problem 1 (2)"
);

addMathProblem("math-6", 3, 2, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \left(x^8 + 3x^2 + x + 10\right)dx$$`,
  String.raw`Integrate each term separately using the power rule.`,
  [
    { title: "Integrate term-by-term", math: String.raw`\frac{x^9}{9} + 3\cdot\frac{x^3}{3} + \frac{x^2}{2} + 10x + C` },
    { title: "Simplify", math: String.raw`\frac{1}{9}x^9 + x^3 + \frac{1}{2}x^2 + 10x + C` }
  ],
  String.raw`\frac{1}{9}x^9 + x^3 + \frac{1}{2}x^2 + 10x + C`, "MTH101 · Sheet 6 · Problem 1 (3)"
);

addMathProblem("math-6", 4, 3, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int (x^2 + 2)^2\,dx$$`,
  String.raw`Expand $(x^2 + 2)^2 = x^4 + 4x^2 + 4$ first, then integrate term-by-term.`,
  [
    { title: "Expand binomial square", math: String.raw`\int (x^4 + 4x^2 + 4)\,dx` },
    { title: "Integrate term-by-term", math: String.raw`\frac{1}{5}x^5 + \frac{4}{3}x^3 + 4x + C` }
  ],
  String.raw`\frac{1}{5}x^5 + \frac{4}{3}x^3 + 4x + C`, "MTH101 · Sheet 6 · Problem 1 (4)"
);

addMathProblem("math-6", 5, 3, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \left(\frac{4}{x^3} + 2x^2 + 9\right)dx$$`,
  String.raw`Rewrite $\frac{4}{x^3}$ as $4x^{-3}$ before applying the power rule.`,
  [
    { title: "Rewrite with negative exponent", math: String.raw`\int \left(4x^{-3} + 2x^2 + 9\right)dx` },
    { title: "Integrate term-by-term", math: String.raw`4 \cdot \frac{x^{-2}}{-2} + \frac{2}{3}x^3 + 9x + C = -2x^{-2} + \frac{2}{3}x^3 + 9x + C` }
  ],
  String.raw`-\frac{2}{x^2} + \frac{2}{3}x^3 + 9x + C`, "MTH101 · Sheet 6 · Problem 1 (5)"
);

addMathProblem("math-6", 6, 3, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{3x^4 + x^2}{x}\,dx$$`,
  String.raw`Split the fraction by dividing every numerator term by $x$ first!`,
  [
    { title: "Simplify fraction", math: String.raw`\int \left(\frac{3x^4}{x} + \frac{x^2}{x}\right)dx = \int (3x^3 + x)\,dx` },
    { title: "Integrate", math: String.raw`\frac{3}{4}x^4 + \frac{1}{2}x^2 + C` }
  ],
  String.raw`\frac{3}{4}x^4 + \frac{1}{2}x^2 + C`, "MTH101 · Sheet 6 · Problem 1 (6)"
);

addMathProblem("math-6", 7, 3, "Substitution",
  String.raw`Evaluate the indefinite integral: $$\int (x - 3)^{5/2}\,dx$$`,
  String.raw`Since the derivative of $(x - 3)$ is $1$, add $1$ to the exponent ($\frac{5}{2} + 1 = \frac{7}{2}$) and divide by $\frac{7}{2}$.`,
  [
    { title: "Apply linear power rule", math: String.raw`\frac{(x - 3)^{5/2 + 1}}{5/2 + 1} + C = \frac{(x - 3)^{7/2}}{7/2} + C` },
    { title: "Simplify fraction", math: String.raw`\frac{2}{7}(x - 3)^{7/2} + C` }
  ],
  String.raw`\frac{2}{7}(x - 3)^{7/2} + C`, "MTH101 · Sheet 6 · Problem 1 (7)"
);

addMathProblem("math-6", 8, 3, "Substitution",
  String.raw`Evaluate the indefinite integral: $$\int x(1 - 2x^2)^3\,dx$$`,
  String.raw`Let $u = 1 - 2x^2$, so $du = -4x\,dx$ (multiply inside by $-4$ and outside by $-\frac{1}{4}$).`,
  [
    { title: "Adjust constant for derivative of inside", math: String.raw`-\frac{1}{4}\int (-4x)(1 - 2x^2)^3\,dx` },
    { title: "Integrate using power rule", math: String.raw`-\frac{1}{4} \cdot \frac{(1 - 2x^2)^4}{4} + C = -\frac{1}{16}(1 - 2x^2)^4 + C` }
  ],
  String.raw`-\frac{1}{16}(1 - 2x^2)^4 + C`, "MTH101 · Sheet 6 · Problem 1 (8)"
);

addMathProblem("math-6", 9, 3, "Substitution",
  String.raw`Evaluate the indefinite integral: $$\int \frac{x^2}{(x^3 - 1)^2}\,dx$$`,
  String.raw`Rewrite as $\int x^2(x^3 - 1)^{-2}\,dx$ and match $3x^2$ (the derivative of $x^3 - 1$).`,
  [
    { title: "Rewrite with negative exponent and balance factor 1/3", math: String.raw`\frac{1}{3}\int 3x^2(x^3 - 1)^{-2}\,dx` },
    { title: "Integrate", math: String.raw`\frac{1}{3}\cdot\frac{(x^3 - 1)^{-1}}{-1} + C = -\frac{1}{3(x^3 - 1)} + C` }
  ],
  String.raw`-\frac{1}{3(x^3 - 1)} + C`, "MTH101 · Sheet 6 · Problem 1 (9)"
);

addMathProblem("math-6", 10, 3, "Logarithmic Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{x}{x^2 + 1}\,dx$$`,
  String.raw`Notice the derivative of $x^2 + 1$ is $2x$ — use $\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C$.`,
  [
    { title: "Multiply inside by 2 and outside by 1/2", math: String.raw`\frac{1}{2}\int \frac{2x}{x^2 + 1}\,dx` },
    { title: "Apply logarithmic integral rule", math: String.raw`\frac{1}{2}\ln(x^2 + 1) + C` }
  ],
  String.raw`\frac{1}{2}\ln(x^2 + 1) + C`, "MTH101 · Sheet 6 · Problem 1 (10)"
);

addMathProblem("math-6", 11, 3, "Logarithmic Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{3x^2 + 8x + 1}{x^3 + 4x^2 + x + 1}\,dx$$`,
  String.raw`Check the derivative of the denominator $g(x) = x^3 + 4x^2 + x + 1$!`,
  [
    { title: "Differentiate denominator", math: String.raw`g(x) = x^3 + 4x^2 + x + 1 \implies g'(x) = 3x^2 + 8x + 1 \quad (\text{exact match!})` },
    { title: "Apply ln|g(x)| rule", math: String.raw`\ln|x^3 + 4x^2 + x + 1| + C` }
  ],
  String.raw`\ln|x^3 + 4x^2 + x + 1| + C`, "MTH101 · Sheet 6 · Problem 1 (11)"
);

addMathProblem("math-6", 12, 3, "Logarithmic Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{1}{x \ln x}\,dx$$`,
  String.raw`Rewrite as $\int \frac{1/x}{\ln x}\,dx$ — notice $\frac{1}{x}$ is the exact derivative of $\ln x$!`,
  [
    { title: "Rewrite in g'(x)/g(x) form", math: String.raw`\int \frac{\frac{1}{x}}{\ln x}\,dx \qquad \bigl(g(x) = \ln x,\; g'(x) = \tfrac{1}{x}\bigr)` },
    { title: "Integrate", math: String.raw`\ln|\ln x| + C` }
  ],
  String.raw`\ln|\ln x| + C`, "MTH101 · Sheet 6 · Problem 1 (12)"
);

addMathProblem("math-6", 13, 3, "Logarithmic Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{e^x}{e^x + 1}\,dx$$`,
  String.raw`The derivative of $e^x + 1$ is $e^x$, which is already in the numerator!`,
  [
    { title: "Recognize g'(x)/g(x)", math: String.raw`g(x) = e^x + 1 \implies g'(x) = e^x` },
    { title: "Apply logarithmic integral rule", math: String.raw`\ln(e^x + 1) + C` }
  ],
  String.raw`\ln(e^x + 1) + C`, "MTH101 · Sheet 6 · Problem 1 (13)"
);

addMathProblem("math-6", 14, 3, "Exponential Integrals",
  String.raw`Evaluate the indefinite integral: $$\int (x^2 + 2x)e^{x^3 + 3x^2 - 1}\,dx$$`,
  String.raw`The derivative of the exponent $x^3 + 3x^2 - 1$ is $3x^2 + 6x = 3(x^2 + 2x)$.`,
  [
    { title: "Balance missing factor of 3", math: String.raw`\frac{1}{3}\int (3x^2 + 6x)e^{x^3 + 3x^2 - 1}\,dx` },
    { title: "Apply exponential integral rule", math: String.raw`\frac{1}{3}e^{x^3 + 3x^2 - 1} + C` }
  ],
  String.raw`\frac{1}{3}e^{x^3 + 3x^2 - 1} + C`, "MTH101 · Sheet 6 · Problem 1 (14)"
);

addMathProblem("math-6", 15, 3, "Definite Integrals",
  String.raw`Evaluate the definite integral: $$\int_1^2 \left(3x^2 + 2x + 1\right)dx$$`,
  String.raw`Find the antiderivative $F(x) = x^3 + x^2 + x$, then compute $F(2) - F(1)$.`,
  [
    { title: "Find antiderivative", math: String.raw`\bigl[x^3 + x^2 + x\bigr]_1^2` },
    { title: "Substitute upper and lower limits", math: String.raw`\bigl[(2)^3 + (2)^2 + 2\bigr] - \bigl[(1)^3 + (1)^2 + 1\bigr] = 14 - 3 = 11` }
  ],
  String.raw`11`, "MTH101 · Sheet 6 · Problem 2 (1)"
);

addMathProblem("math-6", 16, 4, "Definite Integrals",
  String.raw`Evaluate the definite integral: $$\int_0^2 x e^{x^2}\,dx$$`,
  String.raw`Multiply inside by $2$ and outside by $\frac{1}{2}$ so $2xe^{x^2}$ integrates directly to $e^{x^2}$.`,
  [
    { title: "Match derivative of exponent x^2", math: String.raw`\frac{1}{2}\int_0^2 2x e^{x^2}\,dx = \frac{1}{2}\bigl[e^{x^2}\bigr]_0^2` },
    { title: "Evaluate from 0 to 2", math: String.raw`\frac{1}{2}\left(e^{2^2} - e^{0^2}\right) = \frac{1}{2}(e^4 - 1)` }
  ],
  String.raw`\frac{1}{2}(e^4 - 1) \approx 26.80`, "MTH101 · Sheet 6 · Problem 2 (2)"
);

addMathProblem("math-6", 17, 5, "Applied Integration",
  String.raw`The population $P(t)$ of a bacterial colony $t$ hours after observation begins is changing at the rate:
  $$\frac{dP}{dt} = 200e^{0.1t} + 150e^{-0.03t}$$
  If the population was $200{,}000$ bacteria when observation began ($t = 0$), what will the population be **$12$ hours later**?`,
  String.raw`Integrate $\frac{dP}{dt}$ using $\int e^{at}\,dt = \frac{1}{a}e^{at}$, use $P(0) = 200{,}000$ to find $C$, then compute $P(12)$.`,
  [
    { title: "Integrate rate dP/dt", math: String.raw`P(t) = \int \left(200e^{0.1t} + 150e^{-0.03t}\right)dt = \frac{200}{0.1}e^{0.1t} + \frac{150}{-0.03}e^{-0.03t} + C` },
    { title: "Simplify coefficients", math: String.raw`P(t) = 2000e^{0.1t} - 5000e^{-0.03t} + C` },
    { title: "Use initial condition P(0) = 200,000", math: String.raw`200{,}000 = 2000(1) - 5000(1) + C = -3000 + C \implies C = 203{,}000` },
    { title: "Evaluate at t = 12 hours", math: String.raw`P(12) = 2000e^{1.2} - 5000e^{-0.36} + 203{,}000 \approx 6640.23 - 3488.38 + 203{,}000 \approx 206{,}152` }
  ],
  String.raw`P(12) \approx 206{,}152 \text{ bacteria}`, "MTH101 · Sheet 6 · Problem 3"
);

// =========================================================================
// SHEET 7 — Mathematical Modeling (8 Problems: 5 Official + 3 Exam Practice)
// =========================================================================
addMathProblem("math-7", 1, 4, "Linear Modeling",
  String.raw`**Temperature Conversion Model:** Water freezes at $32^\circ\text{F}$ ($0^\circ\text{C}$) and boils at $212^\circ\text{F}$ ($100^\circ\text{C}$).
  1) Derive a linear relation between $F$ and $C$.
  2) If it is $57^\circ\text{C}$, find the corresponding Fahrenheit temperature.`,
  String.raw`Let $F = a_1 C + a_0$ and substitute the two points $(0, 32)$ and $(100, 212)$.`,
  [
    { title: "Set up linear model and use (0, 32)", math: String.raw`F = a_1 C + a_0 \implies 32 = a_1(0) + a_0 \implies a_0 = 32` },
    { title: "Use boiling point (100, 212) to find slope a_1", math: String.raw`212 = 100a_1 + 32 \implies 100a_1 = 180 \implies a_1 = \frac{9}{5} = 1.8` },
    { title: "Evaluate at C = 57", math: String.raw`F = \frac{9}{5}(57) + 32 = 102.6 + 32 = 134.6^\circ\text{F}` }
  ],
  String.raw`F = \frac{9}{5}C + 32, \qquad F(57) = 134.6^\circ\text{F}`, "MTH101 · Sheet 7 · Problem 1"
);

addMathProblem("math-7", 2, 4, "Linear Modeling",
  String.raw`**Bacteria Antibiotic Resistance:** After $2$ years of using an antibiotic, bacterial resistance was $3.4\%$, and after $6$ years it was $8.2\%$.
  1) Construct a linear model relating resistance $R$ and time $t$ (in years).
  2) Estimate the resistance after **$5$ years**.`,
  String.raw`Write $R = a_1 t + a_0$ and solve using the two points $(2, 3.4)$ and $(6, 8.2)$.`,
  [
    { title: "Substitute both points", math: String.raw`(1)\; 3.4 = 2a_1 + a_0, \qquad (2)\; 8.2 = 6a_1 + a_0` },
    { title: "Subtract (1) from (2) to find a_1", math: String.raw`4a_1 = 8.2 - 3.4 = 4.8 \implies a_1 = 1.2` },
    { title: "Find intercept a_0", math: String.raw`3.4 = 2(1.2) + a_0 \implies a_0 = 3.4 - 2.4 = 1` },
    { title: "Predict at t = 5 years", math: String.raw`R(5) = 1.2(5) + 1 = 7\%` }
  ],
  String.raw`R = 1.2t + 1, \qquad R(5) = 7\%`, "MTH101 · Sheet 7 · Problem 2"
);

addMathProblem("math-7", 3, 3, "pH Modeling",
  String.raw`What is the hydrogen ion concentration $[\text{H}^+]$ of a solution labeled **"Solution A"**, whose $\text{pH}$ is **$5.60$**?`,
  String.raw`Use the pH definition $\text{pH} = -\log_{10}[\text{H}^+] \iff [\text{H}^+] = 10^{-\text{pH}}$.`,
  [
    { title: "Invert the pH logarithm formula", math: String.raw`-\text{pH} = \log_{10}[\text{H}^+] \implies [\text{H}^+] = 10^{-\text{pH}}` },
    { title: "Substitute pH = 5.60", math: String.raw`[\text{H}^+] = 10^{-5.60} \approx 0.00000251 = 2.51 \times 10^{-6}\text{ M}` }
  ],
  String.raw`[\text{H}^+] = 10^{-5.60} \approx 2.51 \times 10^{-6}\text{ M}`, "MTH101 · Sheet 7 · Problem 3"
);

addMathProblem("math-7", 4, 3, "Pharmacokinetics",
  String.raw`A drug has a removal rate constant of $r = 0.080\text{ hr}^{-1}$ and an initial concentration $C_0 = 5.0\text{ mg/L}$. Using the model
  $$C(t) = C_0 e^{-rt}$$
  find the drug concentration after **$4.0$ hours** (to the nearest tenth).`,
  String.raw`Substitute $C_0 = 5.0$, $r = 0.080$, and $t = 4.0$ directly into $C(t) = C_0 e^{-rt}$.`,
  [
    { title: "Substitute given values", math: String.raw`C(4) = 5.0\,e^{-(0.080)(4.0)} = 5.0\,e^{-0.32}` },
    { title: "Compute and round to nearest tenth", math: String.raw`C(4) \approx 5.0(0.72615) \approx 3.63 \approx 3.6\text{ mg/L}` }
  ],
  String.raw`C(4) \approx 3.6\text{ mg/L}`, "MTH101 · Sheet 7 · Problem 4"
);

addMathProblem("math-7", 5, 4, "Pharmacokinetics",
  String.raw`Drug X becomes ineffective when its concentration drops below $0.5\text{ mg/L}$. If the removal rate constant is $r = 0.14\text{ hr}^{-1}$, what **initial concentration $C_0$** must be administered so that the concentration is $0.5\text{ mg/L}$ after **$6$ hours**? Use $C(t) = C_0 e^{-rt}$ and round to the nearest tenth.`,
  String.raw`Plug in $C(6) = 0.5$, $r = 0.14$, $t = 6$, and divide both sides by $e^{-0.84}$.`,
  [
    { title: "Substitute C(6) = 0.5 and t = 6", math: String.raw`0.5 = C_0 e^{-(0.14)(6)} = C_0 e^{-0.84}` },
    { title: "Solve for C_0", math: String.raw`C_0 = \frac{0.5}{e^{-0.84}} = 0.5\,e^{0.84} \approx 0.5(2.3164) \approx 1.158 \approx 1.2\text{ mg/L}` }
  ],
  String.raw`C_0 \approx 1.2\text{ mg/L}`, "MTH101 · Sheet 7 · Problem 5"
);

addMathProblem("math-7", 6, 4, "Pharmacokinetics",
  String.raw`A medication follows first-order elimination $C(t) = C_0 e^{-rt}$ with rate constant $r = 0.20\text{ hr}^{-1}$. Find the **half-life $t_{1/2}$** of the drug (the time for concentration to drop to half of $C_0$).`,
  String.raw`Set $C(t_{1/2}) = \frac{1}{2}C_0$, cancel $C_0$, and take $\ln$ of both sides.`,
  [
    { title: "Set C(t) = 0.5 C_0", math: String.raw`\frac{1}{2}C_0 = C_0 e^{-0.20 t_{1/2}} \implies 0.5 = e^{-0.20 t_{1/2}}` },
    { title: "Take natural logarithm", math: String.raw`\ln(0.5) = -0.20\,t_{1/2} \implies t_{1/2} = \frac{\ln 2}{0.20} \approx \frac{0.6931}{0.20} \approx 3.47\text{ hours}` }
  ],
  String.raw`t_{1/2} = \frac{\ln 2}{0.20} \approx 3.47\text{ hours}`, "MTH101 · Sheet 7 · Exam Practice"
);

// =========================================================================
// SHEET 8 — Differential Equations (8 Problems: 6 Official + 2 Exam Practice)
// =========================================================================
addMathProblem("math-8", 1, 3, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = (x + 1)^2$$`,
  String.raw`Separate variables as $dy = (x + 1)^2\,dx$ and integrate both sides.`,
  [
    { title: "Separate variables", math: String.raw`dy = (x + 1)^2\,dx` },
    { title: "Integrate both sides", math: String.raw`\int dy = \int (x + 1)^2\,dx \implies y = \frac{1}{3}(x + 1)^3 + C` }
  ],
  String.raw`y = \frac{1}{3}(x + 1)^3 + C`, "MTH101 · Sheet 8 · Problem 1 (1)"
);

addMathProblem("math-8", 2, 3, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = \sin(8x)$$`,
  String.raw`Separate variables and recall $\int \sin(ax)\,dx = -\frac{1}{a}\cos(ax) + C$.`,
  [
    { title: "Separate variables", math: String.raw`dy = \sin(8x)\,dx` },
    { title: "Integrate both sides", math: String.raw`\int dy = \int \sin(8x)\,dx \implies y = -\frac{1}{8}\cos(8x) + C` }
  ],
  String.raw`y = -\frac{1}{8}\cos(8x) + C`, "MTH101 · Sheet 8 · Problem 1 (2)"
);

addMathProblem("math-8", 3, 4, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = e^{3x + 2y}$$`,
  String.raw`Split $e^{3x + 2y} = e^{3x}\cdot e^{2y}$ so you can move $e^{-2y}$ to the $dy$ side!`,
  [
    { title: "Factor exponential sum", math: String.raw`\frac{dy}{dx} = e^{3x}e^{2y}` },
    { title: "Separate variables", math: String.raw`e^{-2y}\,dy = e^{3x}\,dx` },
    { title: "Integrate both sides", math: String.raw`\int e^{-2y}\,dy = \int e^{3x}\,dx \implies -\frac{1}{2}e^{-2y} = \frac{1}{3}e^{3x} + C` }
  ],
  String.raw`-\frac{1}{2}e^{-2y} = \frac{1}{3}e^{3x} + C`, "MTH101 · Sheet 8 · Problem 1 (3)"
);

addMathProblem("math-8", 4, 4, "Linear 1st-Order DE",
  String.raw`Solve the first-order linear differential equation: $$\frac{dy}{dx} + y = e^{3x}$$`,
  String.raw`Identify $P(x) = 1$, $Q(x) = e^{3x}$, compute integrating factor $\mu(x) = e^{\int P(x)\,dx} = e^x$.`,
  [
    { title: "Identify P(x), Q(x) and integrating factor", math: String.raw`P(x) = 1,\; Q(x) = e^{3x} \implies \mu(x) = e^{\int 1\,dx} = e^x` },
    { title: "Apply linear DE solution formula", math: String.raw`y = \frac{1}{e^x}\!\left[\int e^x \cdot e^{3x}\,dx + C\right] = \frac{1}{e^x}\!\left[\int e^{4x}\,dx + C\right]` },
    { title: "Integrate and simplify", math: String.raw`y = \frac{1}{e^x}\!\left[\frac{1}{4}e^{4x} + C\right] = \frac{1}{4}e^{3x} + Ce^{-x}` }
  ],
  String.raw`y = \frac{1}{4e^x}\left(e^{4x} + C_1\right) = \frac{1}{4}e^{3x} + Ce^{-x}`, "MTH101 · Sheet 8 · Problem 1 (4)"
);

addMathProblem("math-8", 5, 5, "Linear 1st-Order DE",
  String.raw`Solve the differential equation: $$x\frac{dy}{dx} + 4y = x^3 - x$$`,
  String.raw`First divide the entire equation by $x$ to put it into standard form $\frac{dy}{dx} + P(x)y = Q(x)$!`,
  [
    { title: "Put in standard linear form", math: String.raw`\frac{dy}{dx} + \frac{4}{x}y = x^2 - 1 \qquad \implies P(x) = \frac{4}{x},\;\; Q(x) = x^2 - 1` },
    { title: "Compute integrating factor", math: String.raw`\mu(x) = e^{\int \frac{4}{x}\,dx} = e^{4\ln x} = e^{\ln(x^4)} = x^4` },
    { title: "Integrate and divide by mu(x)", math: String.raw`y = \frac{1}{x^4}\!\left[\int x^4(x^2 - 1)\,dx + C\right] = \frac{1}{x^4}\!\left[\int (x^6 - x^4)\,dx + C\right]` },
    { title: "Final simplified solution", math: String.raw`y = \frac{1}{x^4}\!\left[\frac{1}{7}x^7 - \frac{1}{5}x^5 + C\right] = \frac{1}{7}x^3 - \frac{1}{5}x + \frac{C}{x^4}` }
  ],
  String.raw`y = \frac{1}{x^4}\left(\frac{1}{7}x^7 - \frac{1}{5}x^5 + C\right)`, "MTH101 · Sheet 8 · Problem 1 (5)"
);

addMathProblem("math-8", 6, 5, "Applied DE",
  String.raw`Because of insufficient oxygen, the fish population in a lake is dying at the rate:
  $$\frac{dP}{dt} = -125e^{-t/20}$$
  where $t$ is time in days. When $t = 0$, the population is $2500$.
  i) Write an equation modeling the population $P(t)$.
  ii) What is the population after **$15$ days**?`,
  String.raw`Integrate $dP = -125e^{-t/20}\,dt$ (dividing $-125$ by $-\frac{1}{20}$ gives $+2500$), find $C$ using $P(0)=2500$, then plug in $t=15$.`,
  [
    { title: "Integrate dP/dt", math: String.raw`P(t) = \int -125e^{-t/20}\,dt = \frac{-125}{-1/20}e^{-t/20} + C = 2500e^{-t/20} + C` },
    { title: "Apply initial condition P(0) = 2500", math: String.raw`2500 = 2500e^0 + C \implies 2500 = 2500 + C \implies C = 0` },
    { title: "Part (i) Model & Part (ii) Population at t = 15", math: String.raw`P(t) = 2500e^{-t/20}; \qquad P(15) = 2500e^{-15/20} = 2500e^{-0.75} \approx 1180.92` }
  ],
  String.raw`\text{i) } P(t) = 2500e^{-t/20}, \qquad \text{ii) } P(15) \approx 1180.92 \approx 1181`, "MTH101 · Sheet 8 · Problem 2"
);

// =========================================================================
// SHEET 9 — Matrices & Determinants (18 Problems)
// =========================================================================
const S9_M1_DEF = String.raw`A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix},\; B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix},\; C = \begin{bmatrix} -1 & 0 \\ 3 & -3 \end{bmatrix},\; D = \begin{bmatrix} 3 & 1 \\ -1 & 2 \\ 3 & -2 \\ 2 & 6 \end{bmatrix},\; E = \begin{bmatrix} -2 & 2 \\ 0 & -2 \\ 5 & -3 \\ 5 & 1 \end{bmatrix},\; F = \begin{bmatrix} 0 & 1 \\ -1 & 0 \\ 0 & 0 \\ 2 & 2 \end{bmatrix}`;

addMathProblem("math-9", 1, 2, "Matrix Addition",
  String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$, find **$A + B$** (if defined).`,
  String.raw`Both matrices are $2 \times 2$, so add corresponding entries.`,
  [
    { title: "Add entry-by-entry", math: String.raw`A + B = \begin{bmatrix} 1+5 & 2+6 \\ 3+7 & 4+8 \end{bmatrix} = \begin{bmatrix} 6 & 8 \\ 10 & 12 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 6 & 8 \\ 10 & 12 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (1)"
);

addMathProblem("math-9", 2, 2, "Matrix Addition",
  String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $D = \begin{bmatrix} 3 & 1 \\ -1 & 2 \\ 3 & -2 \\ 2 & 6 \end{bmatrix}$, find **$A + D$** (if defined).`,
  String.raw`Check the dimensions (order) of $A$ and $D$ first!`,
  [
    { title: "Compare dimensions", math: String.raw`A \text{ has order } 2 \times 2, \quad D \text{ has order } 4 \times 2.` },
    { title: "Conclude", math: String.raw`\text{Orders do not match, so matrix addition } A + D \text{ is NOT defined.}` }
  ],
  String.raw`\text{Not defined (different orders: } 2\times 2 \text{ vs } 4\times 2\text{)}`, "MTH101 · Sheet 9 · Problem 1 (2)"
);

addMathProblem("math-9", 3, 3, "Matrix Operations",
  String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $C = \begin{bmatrix} -1 & 0 \\ 3 & -3 \end{bmatrix}$, find **$4A - 2C$**.`,
  String.raw`Multiply every entry of $A$ by $4$ and every entry of $C$ by $2$, then subtract.`,
  [
    { title: "Compute scalar multiples 4A and 2C", math: String.raw`4A = \begin{bmatrix} 4 & 8 \\ 12 & 16 \end{bmatrix}, \qquad 2C = \begin{bmatrix} -2 & 0 \\ 6 & -6 \end{bmatrix}` },
    { title: "Subtract matrices carefully (watch double negatives)", math: String.raw`4A - 2C = \begin{bmatrix} 4 - (-2) & 8 - 0 \\ 12 - 6 & 16 - (-6) \end{bmatrix} = \begin{bmatrix} 6 & 8 \\ 6 & 22 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 6 & 8 \\ 6 & 22 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (3)"
);

addMathProblem("math-9", 4, 3, "Matrix Operations",
  String.raw`Given $D = \begin{bmatrix} 3 & 1 \\ -1 & 2 \\ 3 & -2 \\ 2 & 6 \end{bmatrix}$ and $F = \begin{bmatrix} 0 & 1 \\ -1 & 0 \\ 0 & 0 \\ 2 & 2 \end{bmatrix}$, find **$2D - 4F$**.`,
  String.raw`Both $D$ and $F$ are $4 \times 2$ — scale first, then subtract entry-by-entry.`,
  [
    { title: "Compute 2D and 4F", math: String.raw`2D = \begin{bmatrix} 6 & 2 \\ -2 & 4 \\ 6 & -4 \\ 4 & 12 \end{bmatrix}, \qquad 4F = \begin{bmatrix} 0 & 4 \\ -4 & 0 \\ 0 & 0 \\ 8 & 8 \end{bmatrix}` },
    { title: "Subtract 2D - 4F", math: String.raw`2D - 4F = \begin{bmatrix} 6 & -2 \\ 2 & 4 \\ 6 & -4 \\ -4 & 4 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 6 & -2 \\ 2 & 4 \\ 6 & -4 \\ -4 & 4 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (4)"
);

addMathProblem("math-9", 5, 3, "Matrix Multiplication",
  String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $C = \begin{bmatrix} -1 & 0 \\ 3 & -3 \end{bmatrix}$, find the product **$AC$** (if defined).`,
  String.raw`Multiply each row of $A$ by each column of $C$.`,
  [
    { title: "Check dimensions and compute dot products", math: String.raw`A_{2\times 2} C_{2\times 2} = \begin{bmatrix} 1(-1)+2(3) & 1(0)+2(-3) \\ 3(-1)+4(3) & 3(0)+4(-3) \end{bmatrix}` },
    { title: "Simplify entries", math: String.raw`= \begin{bmatrix} 5 & -6 \\ 9 & -12 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 5 & -6 \\ 9 & -12 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (5)"
);

addMathProblem("math-9", 6, 4, "Matrix Multiplication",
  String.raw`Given $D = \begin{bmatrix} 3 & 1 \\ -1 & 2 \\ 3 & -2 \\ 2 & 6 \end{bmatrix}$ and $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, find **$DA$** (if defined).`,
  String.raw`$D$ is $4 \times 2$ and $A$ is $2 \times 2$, so inner dimensions match ($2 = 2$) and the result is $4 \times 2$.`,
  [
    { title: "Multiply each of the 4 rows of D by the 2 columns of A", math: String.raw`DA = \begin{bmatrix} 3(1)+1(3) & 3(2)+1(4) \\ -1(1)+2(3) & -1(2)+2(4) \\ 3(1)-2(3) & 3(2)-2(4) \\ 2(1)+6(3) & 2(2)+6(4) \end{bmatrix}` },
    { title: "Simplify", math: String.raw`= \begin{bmatrix} 6 & 10 \\ 5 & 6 \\ -3 & -2 \\ 20 & 28 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 6 & 10 \\ 5 & 6 \\ -3 & -2 \\ 20 & 28 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (6)"
);

addMathProblem("math-9", 7, 2, "Matrix Multiplication",
  String.raw`Given $E = \begin{bmatrix} -2 & 2 \\ 0 & -2 \\ 5 & -3 \\ 5 & 1 \end{bmatrix}$ and $F = \begin{bmatrix} 0 & 1 \\ -1 & 0 \\ 0 & 0 \\ 2 & 2 \end{bmatrix}$, find **$EF$** (if defined).`,
  String.raw`Check the inner dimensions of $E_{4\times 2} \cdot F_{4\times 2}$.`,
  [
    { title: "Check inner dimensions", math: String.raw`E \text{ is } 4 \times 2 \text{ and } F \text{ is } 4 \times 2 \implies \text{columns of } E \; (2) \ne \text{rows of } F \; (4).` }
  ],
  String.raw`\text{Not defined (} 4\times \mathbf{2} \text{ cannot multiply } \mathbf{4}\times 2\text{)}`, "MTH101 · Sheet 9 · Problem 1 (7)"
);

addMathProblem("math-9", 8, 4, "Matrix Multiplication",
  String.raw`Given $F = \begin{bmatrix} 0 & 1 \\ -1 & 0 \\ 0 & 0 \\ 2 & 2 \end{bmatrix}$ and $C = \begin{bmatrix} -1 & 0 \\ 3 & -3 \end{bmatrix}$, find **$FC$** (if defined).`,
  String.raw`$F$ is $4 \times 2$ and $C$ is $2 \times 2 \implies$ valid $4 \times 2$ product!`,
  [
    { title: "Compute row-by-column products", math: String.raw`FC = \begin{bmatrix} 0(-1)+1(3) & 0(0)+1(-3) \\ -1(-1)+0(3) & -1(0)+0(-3) \\ 0 & 0 \\ 2(-1)+2(3) & 2(0)+2(-3) \end{bmatrix} = \begin{bmatrix} 3 & -3 \\ 1 & 0 \\ 0 & 0 \\ 4 & -6 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 3 & -3 \\ 1 & 0 \\ 0 & 0 \\ 4 & -6 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 1 (8)"
);

addMathProblem("math-9", 9, 4, "3×3 Multiplication",
  String.raw`Given $G = \begin{bmatrix} 1 & -1 & 2 \\ -1 & 2 & 1 \\ 3 & -2 & -1 \end{bmatrix}$ and $K = \begin{bmatrix} 4 & 1 & 1 \\ 2 & -1 & 2 \\ -2 & 3 & -2 \end{bmatrix}$, find **$GK$**.`,
  String.raw`Both are $3 \times 3$ matrices — carefully compute all $9$ row-by-column dot products.`,
  [
    { title: "Row 1 of G times columns of K", math: String.raw`(1)(4)+(-1)(2)+(2)(-2) = -2, \quad (1)(1)+(-1)(-1)+(2)(3) = 8, \quad (1)(1)+(-1)(2)+(2)(-2) = -5` },
    { title: "Row 2 of G times columns of K", math: String.raw`(-1)(4)+(2)(2)+(1)(-2) = -2, \quad (-1)(1)+(2)(-1)+(1)(3) = 0, \quad (-1)(1)+(2)(2)+(1)(-2) = 1` },
    { title: "Row 3 of G times columns of K", math: String.raw`(3)(4)+(-2)(2)+(-1)(-2) = 10, \quad (3)(1)+(-2)(-1)+(-1)(3) = 2, \quad (3)(1)+(-2)(2)+(-1)(-2) = 1` }
  ],
  String.raw`GK = \begin{bmatrix} -2 & 8 & -5 \\ -2 & 0 & 1 \\ 10 & 2 & 1 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 2 (1)"
);

addMathProblem("math-9", 10, 4, "3×3 Multiplication",
  String.raw`Using $G = \begin{bmatrix} 1 & -1 & 2 \\ -1 & 2 & 1 \\ 3 & -2 & -1 \end{bmatrix}$ and $K = \begin{bmatrix} 4 & 1 & 1 \\ 2 & -1 & 2 \\ -2 & 3 & -2 \end{bmatrix}$, find **$KG$** (notice $KG \ne GK$!).`,
  String.raw`Multiply each row of $K$ by each column of $G$.`,
  [
    { title: "Row 1 of K times columns of G", math: String.raw`4-1+3 = 6, \quad -4+2-2 = -4, \quad 8+1-1 = 8` },
    { title: "Row 2 of K times columns of G", math: String.raw`2+1+6 = 9, \quad -2-2-4 = -8, \quad 4-1-2 = 1` },
    { title: "Row 3 of K times columns of G", math: String.raw`-2-3-6 = -11, \quad 2+6+4 = 12, \quad -4+3+2 = 1` }
  ],
  String.raw`KG = \begin{bmatrix} 6 & -4 & 8 \\ 9 & -8 & 1 \\ -11 & 12 & 1 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 2 (2)"
);

addMathProblem("math-9", 11, 2, "Matrix Compatibility",
  String.raw`Given $H_{4\times 2} = \begin{bmatrix} 2 & 1 \\ -1 & 2 \\ 2 & -2 \\ 2 & 1 \end{bmatrix}$ and $K_{3\times 3} = \begin{bmatrix} 4 & 1 & 1 \\ 2 & -1 & 2 \\ -2 & 3 & -2 \end{bmatrix}$, find **$HK$** (if defined).`,
  String.raw`Check whether the columns of $H$ equal the rows of $K$.`,
  [
    { title: "Check inner dimensions", math: String.raw`H \text{ is } 4\times \mathbf{2} \text{ and } K \text{ is } \mathbf{3}\times 3 \implies 2 \ne 3.` }
  ],
  String.raw`\text{Not defined (inner dimensions } 2 \ne 3\text{)}`, "MTH101 · Sheet 9 · Problem 2 (3)"
);

addMathProblem("math-9", 17, 2, "Matrix Compatibility",
  String.raw`Given $K_{3\times 3} = \begin{bmatrix} 4 & 1 & 1 \\ 2 & -1 & 2 \\ -2 & 3 & -2 \end{bmatrix}$ and $H_{4\times 2} = \begin{bmatrix} 2 & 1 \\ -1 & 2 \\ 2 & -2 \\ 2 & 1 \end{bmatrix}$, find **$KH$** (if defined).`,
  String.raw`Check whether the columns of $K$ ($3$) match the rows of $H$ ($4$).`,
  [
    { title: "Check inner dimensions", math: String.raw`K \text{ is } 3\times \mathbf{3} \text{ and } H \text{ is } \mathbf{4}\times 2 \implies 3 \ne 4.` }
  ],
  String.raw`\text{Not defined (inner dimensions } 3 \ne 4\text{)}`, "MTH101 · Sheet 9 · Problem 2 (4)"
);

addMathProblem("math-9", 18, 2, "Matrix Compatibility",
  String.raw`Given $H_{4\times 2} = \begin{bmatrix} 2 & 1 \\ -1 & 2 \\ 2 & -2 \\ 2 & 1 \end{bmatrix}$ and $K_{3\times 3} = \begin{bmatrix} 4 & 1 & 1 \\ 2 & -1 & 2 \\ -2 & 3 & -2 \end{bmatrix}$, find **$H^2 + K$** (if defined).`,
  String.raw`Can a non-square $4\times 2$ matrix be squared ($H \cdot H$)?`,
  [
    { title: "Check if H^2 exists", math: String.raw`H^2 = H_{4\times 2}\cdot H_{4\times 2} \text{ is not defined because } 2 \ne 4 \text{ (only square matrices can be raised to powers).}` }
  ],
  String.raw`\text{Not defined (} H^2 \text{ does not exist because } H \text{ is } 4\times 2\text{)}`, "MTH101 · Sheet 9 · Problem 2 (5)"
);

addMathProblem("math-9", 12, 4, "Matrix Powers",
  String.raw`Given $G = \begin{bmatrix} 1 & -1 & 2 \\ -1 & 2 & 1 \\ 3 & -2 & -1 \end{bmatrix}$, find **$G^2$**.`,
  String.raw`Remember $G^2 = G \cdot G$ (matrix multiplication — do NOT square individual entries!).`,
  [
    { title: "Multiply G by G (Row 1)", math: String.raw`1+1+6 = 8, \quad -1-2-4 = -7, \quad 2-1-2 = -1` },
    { title: "Multiply G by G (Row 2)", math: String.raw`-1-2+3 = 0, \quad 1+4-2 = 3, \quad -2+2-1 = -1` },
    { title: "Multiply G by G (Row 3)", math: String.raw`3+2-3 = 2, \quad -3-4+2 = -5, \quad 6-2+1 = 5` }
  ],
  String.raw`G^2 = \begin{bmatrix} 8 & -7 & -1 \\ 0 & 3 & -1 \\ 2 & -5 & 5 \end{bmatrix}`, "MTH101 · Sheet 9 · Problem 2 (6)"
);

addMathProblem("math-9", 13, 2, "Determinants",
  String.raw`Find the determinant of the $2 \times 2$ matrix: $$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$`,
  String.raw`Use $|A| = ad - bc$.`,
  [
    { title: "Apply 2×2 determinant rule", math: String.raw`|A| = (1)(4) - (2)(3) = 4 - 6 = -2` }
  ],
  String.raw`|A| = -2`, "MTH101 · Sheet 9 · Problem 3 (1)"
);

addMathProblem("math-9", 14, 2, "Determinants",
  String.raw`Find the determinant of the $2 \times 2$ matrix: $$B = \begin{bmatrix} 2 & -1 \\ 1 & 3 \end{bmatrix}$$`,
  String.raw`Watch the sign on $-( -1 )(1)$!`,
  [
    { title: "Apply 2×2 determinant rule", math: String.raw`|B| = (2)(3) - (-1)(1) = 6 + 1 = 7` }
  ],
  String.raw`|B| = 7`, "MTH101 · Sheet 9 · Problem 3 (2)"
);

addMathProblem("math-9", 15, 4, "3×3 Determinants",
  String.raw`Find the determinant of the $3 \times 3$ matrix: $$C = \begin{bmatrix} 1 & 3 & 1 \\ -1 & 1 & 2 \\ 0 & 4 & 3 \end{bmatrix}$$`,
  String.raw`Expand along row 1 with signs $+, -, +$.`,
  [
    { title: "Expand along Row 1", math: String.raw`|C| = 1\begin{vmatrix} 1 & 2 \\ 4 & 3 \end{vmatrix} - 3\begin{vmatrix} -1 & 2 \\ 0 & 3 \end{vmatrix} + 1\begin{vmatrix} -1 & 1 \\ 0 & 4 \end{vmatrix}` },
    { title: "Evaluate 2×2 minors", math: String.raw`|C| = 1(3 - 8) - 3(-3 - 0) + 1(-4 - 0) = -5 + 9 - 4 = 0` }
  ],
  String.raw`|C| = 0`, "MTH101 · Sheet 9 · Problem 3 (3)"
);

addMathProblem("math-9", 16, 4, "3×3 Determinants",
  String.raw`Find the determinant of the $3 \times 3$ matrix: $$D = \begin{bmatrix} 1 & 0 & 1 \\ 2 & -1 & 4 \\ 2 & 1 & 3 \end{bmatrix}$$`,
  String.raw`Expand along Row 1 — the middle $0$ makes the second minor vanish!`,
  [
    { title: "Expand along Row 1", math: String.raw`|D| = 1\begin{vmatrix} -1 & 4 \\ 1 & 3 \end{vmatrix} - 0\begin{vmatrix} 2 & 4 \\ 2 & 3 \end{vmatrix} + 1\begin{vmatrix} 2 & -1 \\ 2 & 1 \end{vmatrix}` },
    { title: "Compute minors", math: String.raw`|D| = 1(-3 - 4) - 0 + 1(2 - (-2)) = -7 + 4 = -3` }
  ],
  String.raw`|D| = -3`, "MTH101 · Sheet 9 · Problem 3 (4)"
);

// =========================================================================
// SHEET 10 — Linear Systems & Cramer's Rule (6 Problems)
// =========================================================================
addMathProblem("math-10", 1, 4, "Cramer's Rule (2×2)",
  String.raw`Solve the linear system using **Cramer's Rule**:
  $$\begin{cases} 2x + 3y = 13 \\ x - y = 1 \end{cases}$$`,
  String.raw`Compute $\Delta$, $\Delta_x$ (replace column 1 with constants), and $\Delta_y$ (replace column 2 with constants).`,
  [
    { title: "Coefficient determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 2 & 3 \\ 1 & -1 \end{vmatrix} = -2 - 3 = -5` },
    { title: "Compute Delta_x and x", math: String.raw`\Delta_x = \begin{vmatrix} 13 & 3 \\ 1 & -1 \end{vmatrix} = -13 - 3 = -16 \implies x = \frac{-16}{-5} = 3.2` },
    { title: "Compute Delta_y and y", math: String.raw`\Delta_y = \begin{vmatrix} 2 & 13 \\ 1 & 1 \end{vmatrix} = 2 - 13 = -11 \implies y = \frac{-11}{-5} = 2.2` }
  ],
  String.raw`x = \frac{16}{5} = 3.2, \qquad y = \frac{11}{5} = 2.2`, "MTH101 · Sheet 10 · Problem 1 (1)"
);

addMathProblem("math-10", 2, 5, "Cramer's Rule (3×3)",
  String.raw`Solve the $3 \times 3$ linear system using **Cramer's Rule**:
  $$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$`,
  String.raw`Find $\Delta$ first, then replace columns 1, 2, 3 with $[6, 3, 2]^T$ to find $\Delta_x, \Delta_y, \Delta_z$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{vmatrix} = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7` },
    { title: "Delta_x and x", math: String.raw`\Delta_x = \begin{vmatrix} 6 & 1 & 1 \\ 3 & -1 & 1 \\ 2 & 2 & -1 \end{vmatrix} = 6(1 - 2) - 1(-3 - 2) + 1(6 + 2) = -6 + 5 + 8 = 7 \implies x = \frac{7}{7} = 1` },
    { title: "Delta_y and y", math: String.raw`\Delta_y = \begin{vmatrix} 1 & 6 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & -1 \end{vmatrix} = 1(-3 - 2) - 6(-2 - 1) + 1(4 - 3) = -5 + 18 + 1 = 14 \implies y = \frac{14}{7} = 2` },
    { title: "Delta_z and z", math: String.raw`\Delta_z = \begin{vmatrix} 1 & 1 & 6 \\ 2 & -1 & 3 \\ 1 & 2 & 2 \end{vmatrix} = 1(-2 - 6) - 1(4 - 3) + 6(4 + 1) = -8 - 1 + 30 = 21 \implies z = \frac{21}{7} = 3` }
  ],
  String.raw`x = 1, \quad y = 2, \quad z = 3`, "MTH101 · Sheet 10 · Problem 1 (2)"
);

addMathProblem("math-10", 3, 5, "Pharmacy Cramer's Rule",
  String.raw`A pharmacy laboratory prepares three nutrient mixtures ($M_1, M_2, M_3$) using vitamins A, B, and C (amounts $x, y, z$ in mg per batch):
  $$\begin{cases} x + y + z = 100 \\ 2x + y + 3z = 180 \\ x + 2y + z = 140 \end{cases}$$
  Use **Cramer's Rule** to find $x, y, z$ and interpret each value in context.`,
  String.raw`Compute $\Delta$, then $\Delta_x, \Delta_y, \Delta_z$ using the RHS column $[100, 180, 140]^T$.`,
  [
    { title: "Coefficient determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 2 & 1 & 3 \\ 1 & 2 & 1 \end{vmatrix} = (1 - 6) - (2 - 3) + (4 - 1) = -5 + 1 + 3 = -1` },
    { title: "Find x (Vitamin A)", math: String.raw`\Delta_x = \begin{vmatrix} 100 & 1 & 1 \\ 180 & 1 & 3 \\ 140 & 2 & 1 \end{vmatrix} = 100(-5) - (180 - 420) + (360 - 240) = -40 \implies x = \frac{-40}{-1} = 40` },
    { title: "Find y (Vitamin B)", math: String.raw`\Delta_y = \begin{vmatrix} 1 & 100 & 1 \\ 2 & 180 & 3 \\ 1 & 140 & 1 \end{vmatrix} = (180 - 420) - 100(-1) + (280 - 180) = -40 \implies y = \frac{-40}{-1} = 40` },
    { title: "Find z (Vitamin C)", math: String.raw`\Delta_z = \begin{vmatrix} 1 & 1 & 100 \\ 2 & 1 & 180 \\ 1 & 2 & 140 \end{vmatrix} = (140 - 360) - (280 - 180) + 100(3) = -20 \implies z = \frac{-20}{-1} = 20` }
  ],
  String.raw`x = 40\text{ mg Vitamin A},\quad y = 40\text{ mg Vitamin B},\quad z = 20\text{ mg Vitamin C}`, "MTH101 · Sheet 10 · Problem 2"
);

addMathProblem("math-10", 4, 4, "Singular Systems",
  String.raw`Consider the linear system:
  $$\begin{cases} x + 2y + z = 4 \\ 2x + 4y + 2z = 8 \\ x - y + z = 1 \end{cases}$$
  (a) Calculate the determinant $D$ of the coefficient matrix.
  (b) Can Cramer's Rule be used to obtain a unique solution? Explain briefly.`,
  String.raw`Notice Row 2 is exactly $2 \times \text{Row 1}$ — what does that do to the determinant $D$?`,
  [
    { title: "Part (a): Compute determinant D", math: String.raw`D = \begin{vmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & -1 & 1 \end{vmatrix} = 1(4 + 2) - 2(2 - 2) + 1(-2 - 4) = 6 - 0 - 6 = 0` },
    { title: "Part (b): Explain why Cramer's Rule cannot give a unique solution", math: String.raw`\text{Because } D = 0, \text{ dividing by } D \text{ is impossible — Cramer's Rule CANNOT be used to obtain a unique solution.}` }
  ],
  String.raw`\text{(a) } D = 0; \qquad \text{(b) No — Cramer's Rule fails when } D = 0 \text{ (no unique solution)}`, "MTH101 · Sheet 10 · Problem 3"
);

addMathProblem("math-10", 5, 4, "Cramer's Rule (2×2)",
  String.raw`Solve the linear system using **Cramer's Rule**:
  $$\begin{cases} 3x - 2y = 7 \\ 5x + y = 3 \end{cases}$$`,
  String.raw`Find $\Delta = 3(1) - (-2)(5) = 13$, then find $\Delta_x$ and $\Delta_y$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 3 & -2 \\ 5 & 1 \end{vmatrix} = 3 - (-10) = 13` },
    { title: "Delta_x and Delta_y", math: String.raw`\Delta_x = \begin{vmatrix} 7 & -2 \\ 3 & 1 \end{vmatrix} = 7 - (-6) = 13, \qquad \Delta_y = \begin{vmatrix} 3 & 7 \\ 5 & 3 \end{vmatrix} = 9 - 35 = -26` },
    { title: "Compute x and y", math: String.raw`x = \frac{13}{13} = 1, \qquad y = \frac{-26}{13} = -2` }
  ],
  String.raw`x = 1, \qquad y = -2`, "MTH101 · Sheet 10 · Exam Practice"
);

// =========================================================================
// REVISION SHEET — Official BUE MTH101 Revision Sheet (25 Problems)
// =========================================================================
addMathProblem("math-rev", 1, 2, "Domain",
  String.raw`Find the domain of: $$f(x) = x^3 - 2x + 10$$`,
  String.raw`This is a polynomial — are there any restrictions?`,
  [{ title: "Polynomial rule", math: String.raw`\text{Polynomials are defined for all real numbers } x \in \mathbb{R}.` }],
  String.raw`\text{Domain} = \mathbb{R}`, "MTH101 · Revision Sheet · Problem 1 (1)"
);

addMathProblem("math-rev", 2, 2, "Domain",
  String.raw`Find the domain of: $$f(x) = \sqrt{x + 5}$$`,
  String.raw`Set the expression inside the square root $\ge 0$.`,
  [{ title: "Square root condition", math: String.raw`x + 5 \ge 0 \implies x \ge -5` }],
  String.raw`\text{Domain} = [-5, \infty)`, "MTH101 · Revision Sheet · Problem 1 (2)"
);

addMathProblem("math-rev", 3, 2, "Domain",
  String.raw`Find the domain of: $$f(x) = \frac{1}{\sqrt{x - 2}}$$`,
  String.raw`Square root in denominator requires strictly $> 0$.`,
  [{ title: "Denominator root rule", math: String.raw`x - 2 > 0 \implies x > 2` }],
  String.raw`\text{Domain} = (2, \infty)`, "MTH101 · Revision Sheet · Problem 1 (3)"
);

addMathProblem("math-rev", 4, 2, "Domain",
  String.raw`Find the domain of: $$f(x) = \frac{1}{(x + 3)(x - 5)}$$`,
  String.raw`Exclude all $x$ that make the denominator zero.`,
  [{ title: "Set denominator ≠ 0", math: String.raw`(x + 3)(x - 5) \ne 0 \implies x \ne -3 \text{ and } x \ne 5` }],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{-3, 5\}`, "MTH101 · Revision Sheet · Problem 1 (4)"
);

addMathProblem("math-rev", 5, 2, "Domain",
  String.raw`Find the domain of: $$f(x) = \frac{1}{7^x + 2}$$`,
  String.raw`Since $7^x > 0$ for all real $x$, can $7^x + 2$ ever be $0$?`,
  [{ title: "Exponential positivity", math: String.raw`7^x > 0 \implies 7^x + 2 > 2 > 0 \text{ for all } x \in \mathbb{R}.` }],
  String.raw`\text{Domain} = \mathbb{R}`, "MTH101 · Revision Sheet · Problem 1 (5)"
);

addMathProblem("math-rev", 6, 3, "Domain",
  String.raw`Find the domain of: $$f(x) = \frac{x + 1}{x^2 + 3x + 2}$$`,
  String.raw`Factor the denominator BEFORE canceling $(x + 1)$!`,
  [
    { title: "Factor denominator", math: String.raw`x^2 + 3x + 2 = (x + 1)(x + 2) \ne 0` },
    { title: "Exclude both roots", math: String.raw`x \ne -1 \text{ and } x \ne -2` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{-2, -1\}`, "MTH101 · Revision Sheet · Problem 1 (6)"
);

addMathProblem("math-rev", 7, 3, "Domain",
  String.raw`Find the domain of: $$f(x) = \frac{x - 2}{e^{3x} - 1}$$`,
  String.raw`Set $e^{3x} - 1 \ne 0$.`,
  [{ title: "Solve denominator ≠ 0", math: String.raw`e^{3x} \ne 1 \implies 3x \ne 0 \implies x \ne 0` }],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{0\}`, "MTH101 · Revision Sheet · Problem 1 (7)"
);

addMathProblem("math-rev", 8, 2, "Limits",
  String.raw`Find the limit: $$\lim_{x \to 1} \frac{x^2 + 1}{x + 3}$$`,
  String.raw`Try direct substitution first!`,
  [{ title: "Direct substitution", math: String.raw`\frac{1^2 + 1}{1 + 3} = \frac{2}{4} = \frac{1}{2}` }],
  String.raw`\frac{1}{2}`, "MTH101 · Revision Sheet · Problem 2 (1)"
);

addMathProblem("math-rev", 9, 3, "Limits",
  String.raw`Find the limit: $$\lim_{x \to 1} \frac{x^2 - 1}{x^2 - 3x + 2}$$`,
  String.raw`Substitution gives $\frac{0}{0}$ — factor both numerator and denominator to cancel $(x - 1)$.`,
  [
    { title: "Factor and cancel (x - 1)", math: String.raw`\lim_{x \to 1} \frac{(x - 1)(x + 1)}{(x - 1)(x - 2)} = \lim_{x \to 1} \frac{x + 1}{x - 2}` },
    { title: "Substitute x = 1", math: String.raw`\frac{1 + 1}{1 - 2} = \frac{2}{-1} = -2` }
  ],
  String.raw`-2`, "MTH101 · Revision Sheet · Problem 2 (2)"
);

addMathProblem("math-rev", 10, 3, "Limits at Infinity",
  String.raw`Find the limit: $$\lim_{x \to -\infty} \frac{3x^3 + 2x + 1}{x^2 + 5}$$`,
  String.raw`Keep the highest powers in numerator and denominator.`,
  [{ title: "Dominant terms", math: String.raw`\lim_{x \to -\infty} \frac{3x^3}{x^2} = \lim_{x \to -\infty} 3x = -\infty` }],
  String.raw`-\infty`, "MTH101 · Revision Sheet · Problem 2 (3)"
);

addMathProblem("math-rev", 11, 2, "Even / Odd",
  String.raw`Determine whether $f(x)$ is **odd, even, or neither**: $$f(x) = x^3 + 5x$$`,
  String.raw`Evaluate $f(-x)$ and compare with $f(x)$ and $-f(x)$.`,
  [{ title: "Substitute -x", math: String.raw`f(-x) = (-x)^3 + 5(-x) = -(x^3 + 5x) = -f(x)` }],
  String.raw`\text{Odd function}`, "MTH101 · Revision Sheet · Problem 3 (a)"
);

addMathProblem("math-rev", 12, 2, "Even / Odd",
  String.raw`Determine whether $f(x)$ is **odd, even, or neither**: $$f(x) = x^8 + x^2$$`,
  String.raw`Both exponents are even.`,
  [{ title: "Substitute -x", math: String.raw`f(-x) = (-x)^8 + (-x)^2 = x^8 + x^2 = f(x)` }],
  String.raw`\text{Even function}`, "MTH101 · Revision Sheet · Problem 3 (b)"
);

addMathProblem("math-rev", 13, 2, "Even / Odd",
  String.raw`Determine whether $f(x)$ is **odd, even, or neither**: $$f(x) = x^2 + x^3$$`,
  String.raw`Notice one term has an even power and the other has an odd power.`,
  [{ title: "Substitute -x", math: String.raw`f(-x) = (-x)^2 + (-x)^3 = x^2 - x^3 \ne f(x) \text{ and } \ne -f(x)` }],
  String.raw`\text{Neither even nor odd}`, "MTH101 · Revision Sheet · Problem 3 (c)"
);

addMathProblem("math-rev", 14, 3, "Even / Odd",
  String.raw`Determine whether $f(x)$ is **odd, even, or neither**: $$f(x) = \frac{x - 4}{x^2 - 4x}$$`,
  String.raw`Check $f(-x) = \frac{-x - 4}{x^2 + 4x}$ and compare its signs & domain with $f(x)$.`,
  [
    { title: "Evaluate f(-x)", math: String.raw`f(-x) = \frac{-x - 4}{(-x)^2 - 4(-x)} = -\frac{x + 4}{x(x + 4)} = -\frac{1}{x} \;(x \ne 0, -4)` },
    { title: "Compare", math: String.raw`f(x) = \frac{1}{x} \;(x \ne 0, 4). \text{ Strictly neither due to asymmetric domain } x \ne 4 \text{ (simplified expression } \frac{1}{x} \text{ is odd).}` }
  ],
  String.raw`\text{Neither (non-symmetric domain } x \ne 4\text{); simplifies to odd expression } \frac{1}{x}`, "MTH101 · Revision Sheet · Problem 3 (d)"
);

addMathProblem("math-rev", 15, 3, "Composition",
  String.raw`Given $f(x) = x + 3$ and $g(x) = x^2 + 1$, find:
  $$i)\; h(x) = (f \circ g)(x) \qquad ii)\; k(x) = (g \circ f)(x)$$`,
  String.raw`Plug $g(x)$ into $f$ for part (i), and $f(x)$ into $g$ for part (ii).`,
  [
    { title: "Part (i): f(g(x))", math: String.raw`h(x) = (x^2 + 1) + 3 = x^2 + 4` },
    { title: "Part (ii): g(f(x))", math: String.raw`k(x) = (x + 3)^2 + 1 = x^2 + 6x + 9 + 1 = x^2 + 6x + 10` }
  ],
  String.raw`(f \circ g)(x) = x^2 + 4, \qquad (g \circ f)(x) = x^2 + 6x + 10`, "MTH101 · Revision Sheet · Problem 4"
);

addMathProblem("math-rev", 16, 4, "Continuity",
  String.raw`Discuss the continuity at $x = 1$: $$f(x) = \begin{cases} 3 - x, & x < 1 \\ 4, & x = 1 \\ x^2 + 1, & x > 1 \end{cases}$$`,
  String.raw`Compare $f(1)$, $\lim_{x \to 1^-} f(x)$, and $\lim_{x \to 1^+} f(x)$.`,
  [
    { title: "1. Value at x = 1", math: String.raw`f(1) = 4` },
    { title: "2. Left and right limits", math: String.raw`\lim_{x \to 1^-}(3 - x) = 2, \qquad \lim_{x \to 1^+}(x^2 + 1) = 2 \implies \lim_{x \to 1} f(x) = 2` },
    { title: "3. Compare f(1) with the limit", math: String.raw`f(1) = 4 \ne 2 = \lim_{x \to 1} f(x) \implies \text{Discontinuous at } x = 1.` }
  ],
  String.raw`\text{Discontinuous at } x = 1 \;\bigl(\lim_{x\to 1} f(x) = 2 \ne 4 = f(1)\bigr)`, "MTH101 · Revision Sheet · Problem 5"
);

addMathProblem("math-rev", 17, 2, "Derivatives",
  String.raw`Find the derivative of: $$f(x) = 3x^4 + 2x^2 + 5x$$`,
  String.raw`Apply the power rule to each term.`,
  [{ title: "Differentiate", math: String.raw`f'(x) = 12x^3 + 4x + 5` }],
  String.raw`f'(x) = 12x^3 + 4x + 5`, "MTH101 · Revision Sheet · Problem 6 (1)"
);

addMathProblem("math-rev", 18, 3, "Product Rule",
  String.raw`Find the derivative of: $$f(x) = (15 - x^2)(3x - 2)$$`,
  String.raw`Use the product rule (or expand first, then differentiate).`,
  [
    { title: "Apply product rule", math: String.raw`f'(x) = (-2x)(3x - 2) + (15 - x^2)(3)` },
    { title: "Expand and combine like terms", math: String.raw`f'(x) = -6x^2 + 4x + 45 - 3x^2 = -9x^2 + 4x + 45` }
  ],
  String.raw`f'(x) = -9x^2 + 4x + 45`, "MTH101 · Revision Sheet · Problem 6 (2)"
);

addMathProblem("math-rev", 19, 4, "Quotient Rule",
  String.raw`Find the derivative of: $$f(t) = \frac{t^2 + 2t + 1}{t^2 + 3t - 1}$$`,
  String.raw`Apply the quotient rule $\frac{g'h - gh'}{h^2}$.`,
  [
    { title: "Apply quotient rule", math: String.raw`f'(t) = \frac{(2t + 2)(t^2 + 3t - 1) - (t^2 + 2t + 1)(2t + 3)}{(t^2 + 3t - 1)^2}` },
    { title: "Expand numerator", math: String.raw`\text{Num} = (2t^3 + 8t^2 + 4t - 2) - (2t^3 + 7t^2 + 8t + 3) = t^2 - 4t - 5` }
  ],
  String.raw`f'(t) = \frac{t^2 - 4t - 5}{(t^2 + 3t - 1)^2}`, "MTH101 · Revision Sheet · Problem 6 (3)"
);

addMathProblem("math-rev", 20, 2, "Log Derivatives",
  String.raw`Find the derivative of: $$h(x) = \ln(x^2 + 4x + 21)$$`,
  String.raw`Use $\frac{d}{dx}\ln[g(x)] = \frac{g'(x)}{g(x)}$.`,
  [{ title: "Apply ln derivative rule", math: String.raw`h'(x) = \frac{2x + 4}{x^2 + 4x + 21}` }],
  String.raw`h'(x) = \frac{2x + 4}{x^2 + 4x + 21}`, "MTH101 · Revision Sheet · Problem 6 (4)"
);

addMathProblem("math-rev", 21, 4, "Quotient Rule",
  String.raw`Find the derivative of: $$f(x) = \frac{x^5 + 3x^3 + 9x + 10}{e^{x^2}}$$`,
  String.raw`Apply the quotient rule with $h(x) = e^{x^2}$, $h'(x) = 2x e^{x^2}$, and cancel one $e^{x^2}$!`,
  [
    { title: "Apply quotient rule", math: String.raw`f'(x) = \frac{(5x^4 + 9x^2 + 9)e^{x^2} - (x^5 + 3x^3 + 9x + 10)(2xe^{x^2})}{(e^{x^2})^2}` },
    { title: "Factor and cancel e^(x^2)", math: String.raw`f'(x) = \frac{(5x^4 + 9x^2 + 9) - 2x(x^5 + 3x^3 + 9x + 10)}{e^{x^2}} = \frac{-2x^6 - x^4 - 9x^2 - 20x + 9}{e^{x^2}}` }
  ],
  String.raw`f'(x) = \frac{-2x^6 - x^4 - 9x^2 - 20x + 9}{e^{x^2}}`, "MTH101 · Revision Sheet · Problem 6 (5)"
);

addMathProblem("math-rev", 22, 3, "Product Rule",
  String.raw`Find the derivative of: $$g(x) = x^2 \ln x$$`,
  String.raw`Use the product rule with $x^2$ and $\ln x$.`,
  [
    { title: "Apply product rule", math: String.raw`g'(x) = (2x)\ln x + x^2 \cdot \frac{1}{x}` },
    { title: "Simplify", math: String.raw`g'(x) = 2x\ln x + x = x(2\ln x + 1)` }
  ],
  String.raw`g'(x) = 2x\ln x + x`, "MTH101 · Revision Sheet · Problem 6 (6)"
);

addMathProblem("math-rev", 23, 2, "Log & Exp Identity",
  String.raw`Find the derivative of: $$f(x) = \ln\!\left(e^{x^3 + 2x^2 + 3x + 5}\right)$$`,
  String.raw`Simplify FIRST using $\ln(e^{\square}) = \square$!`,
  [
    { title: "Cancel ln and e", math: String.raw`f(x) = x^3 + 2x^2 + 3x + 5` },
    { title: "Differentiate polynomial", math: String.raw`f'(x) = 3x^2 + 4x + 3` }
  ],
  String.raw`f'(x) = 3x^2 + 4x + 3`, "MTH101 · Revision Sheet · Problem 6 (7)"
);

addMathProblem("math-rev", 24, 3, "Chain Rule",
  String.raw`Compute $\frac{dy}{dx}$ using the **chain rule**: $$y = 2u^2 - u + 5, \qquad u = 1 - x^2$$`,
  String.raw`Find $\frac{dy}{du} = 4u - 1$ and $\frac{du}{dx} = -2x$, multiply, and substitute $u = 1 - x^2$.`,
  [
    { title: "Compute dy/du and du/dx", math: String.raw`\frac{dy}{du} = 4u - 1, \qquad \frac{du}{dx} = -2x` },
    { title: "Multiply and substitute u = 1 - x^2", math: String.raw`\frac{dy}{dx} = \bigl[4(1 - x^2) - 1\bigr](-2x) = (3 - 4x^2)(-2x) = 8x^3 - 6x` }
  ],
  String.raw`\frac{dy}{dx} = 8x^3 - 6x`, "MTH101 · Revision Sheet · Problem 7 (1)"
);

addMathProblem("math-rev", 25, 4, "Chain Rule",
  String.raw`Compute $\frac{dy}{dx}$ at **$x = 2$** using the **chain rule**: $$y = 3u^4 - 4u + 5, \qquad u = x^3 - 2x - 5$$`,
  String.raw`Find the value of $u$ when $x = 2$, then evaluate $\frac{dy}{du}\big|_{u} \cdot \frac{du}{dx}\big|_{x=2}$!`,
  [
    { title: "Find u when x = 2", math: String.raw`u(2) = 2^3 - 2(2) - 5 = 8 - 4 - 5 = -1` },
    { title: "Compute derivatives", math: String.raw`\frac{dy}{du} = 12u^3 - 4, \qquad \frac{du}{dx} = 3x^2 - 2` },
    { title: "Evaluate both at x = 2, u = -1", math: String.raw`\left.\frac{dy}{du}\right|_{u=-1} = 12(-1)^3 - 4 = -16, \qquad \left.\frac{du}{dx}\right|_{x=2} = 3(4) - 2 = 10` },
    { title: "Multiply via chain rule", math: String.raw`\left.\frac{dy}{dx}\right|_{x=2} = (-16)(10) = -160` }
  ],
  String.raw`\left.\frac{dy}{dx}\right|_{x=2} = -160`, "MTH101 · Revision Sheet · Problem 7 (2)"
);

// Curated Math Exam Papers (No Videos — pure Notebook Solve -> Reveal Solution exam practice!)
const MATH_MOCKS = [
  {
    id: "math-mock-1",
    num: 1,
    badge: "Midterm Paper · Sheets 1–4",
    title: "MTH101 Midterm Exam Practice",
    subtitle: "Domains, Exponentials & Logs, Limits, Continuity & Differentiation Rules",
    durationMins: 45,
    questionIds: ["M1-Q6","M1-Q8","M1-Q12","M1-Q17","M2-Q5","M2-Q17","M2-Q19","M3-Q2","M3-Q4","M3-Q15","M3-Q16","M4-Q6","M4-Q10","M4-Q17","M4-Q20","M4-Q21"]
  },
  {
    id: "math-mock-2",
    num: 2,
    badge: "Calculus & Modeling · Sheets 5–8",
    title: "Extrema, Integration, Modeling & DE Paper",
    subtitle: "Relative/Absolute Extrema, Substitution Integrals, Pharmacokinetics & Linear DEs",
    durationMins: 50,
    questionIds: ["M5-Q1","M5-Q3","M5-Q4","M5-Q7","M6-Q8","M6-Q11","M6-Q14","M6-Q16","M6-Q17","M7-Q2","M7-Q3","M7-Q5","M8-Q3","M8-Q4","M8-Q5","M8-Q6"]
  },
  {
    id: "math-mock-3",
    num: 3,
    badge: "Linear Algebra · Sheets 9–10",
    title: "Matrices, Determinants & Cramer's Rule Paper",
    subtitle: "Matrix Operations, 3×3 Products, Matrix Powers, Determinants & Pharmacy Systems",
    durationMins: 40,
    questionIds: ["M9-Q3","M9-Q4","M9-Q6","M9-Q9","M9-Q11","M9-Q12","M9-Q15","M9-Q16","M10-Q1","M10-Q2","M10-Q3","M10-Q4"]
  },
  {
    id: "math-mock-4",
    num: 4,
    badge: "Full Final Exam · Sheets 1–10",
    title: "MTH101 Comprehensive Final Mock",
    subtitle: "Balanced 18-problem BUE final exam spanning all 10 Mathematics sheets",
    durationMins: 60,
    questionIds: ["M1-Q9","M1-Q19","M2-Q20","M3-Q6","M3-Q17","M3-Q18","M4-Q12","M4-Q18","M5-Q2","M5-Q5","M6-Q12","M6-Q17","M7-Q1","M7-Q4","M8-Q5","M9-Q10","M10-Q2","M10-Q3"]
  }
];

// =========================================================================
// EXTRA PRACTICE PROBLEMS MIMICKING EXACT BUE MTH101 SHEET STYLES (Sheets 1–10)
// =========================================================================

// --- Sheet 1 Extra Practice (6 mimicking problems) ---
addMathProblem("math-1", 20, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{1}{\sqrt{9 - x^2}}$$`,
  String.raw`Since the square root is in the denominator, solve $9 - x^2 > 0$.`,
  [
    { title: "Apply denominator square root condition", math: String.raw`9 - x^2 > 0 \implies x^2 < 9` },
    { title: "Solve inequality", math: String.raw`-3 < x < 3` }
  ],
  String.raw`\text{Domain} = (-3, 3)`, "MTH101 · Sheet 1 · Extra Practice"
);

addMathProblem("math-1", 21, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x + 5}{x^2 - 25}$$`,
  String.raw`Factor the denominator $x^2 - 25 = (x - 5)(x + 5)$ BEFORE canceling $(x + 5)$.`,
  [
    { title: "Set denominator not equal to zero", math: String.raw`x^2 - 25 \ne 0 \implies (x - 5)(x + 5) \ne 0` },
    { title: "Exclude both roots", math: String.raw`x \ne 5 \text{ and } x \ne -5` }
  ],
  String.raw`\text{Domain} = \mathbb{R} \setminus \{-5, 5\}`, "MTH101 · Sheet 1 · Extra Practice"
);

addMathProblem("math-1", 22, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{\sqrt{2x - 6}}{x - 5}$$`,
  String.raw`Combine TWO conditions: inside the numerator root $\ge 0$ AND denominator $\ne 0$.`,
  [
    { title: "Numerator square root condition", math: String.raw`2x - 6 \ge 0 \implies x \ge 3` },
    { title: "Denominator condition", math: String.raw`x - 5 \ne 0 \implies x \ne 5` }
  ],
  String.raw`\text{Domain} = [3, 5) \cup (5, \infty)`, "MTH101 · Sheet 1 · Extra Practice"
);

addMathProblem("math-1", 23, 3, "Linear Equations",
  String.raw`Find an equation of the line passing through the points $(-1, 4)$ and $(3, -4)$.`,
  String.raw`Compute slope $m = \frac{y_2 - y_1}{x_2 - x_1}$, then substitute one point into $y = mx + c$.`,
  [
    { title: "Compute slope m", math: String.raw`m = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2` },
    { title: "Find intercept c using (-1, 4)", math: String.raw`4 = -2(-1) + c \implies 4 = 2 + c \implies c = 2` }
  ],
  String.raw`y = -2x + 2`, "MTH101 · Sheet 1 · Extra Practice"
);

addMathProblem("math-1", 24, 3, "Even / Odd",
  String.raw`Determine whether the function is **odd, even, or neither**: $$f(x) = \frac{x^3 - 2x}{x^4 + 1}$$`,
  String.raw`Evaluate $f(-x)$ and check the signs of numerator and denominator.`,
  [
    { title: "Substitute -x", math: String.raw`f(-x) = \frac{(-x)^3 - 2(-x)}{(-x)^4 + 1} = \frac{-x^3 + 2x}{x^4 + 1} = -\frac{x^3 - 2x}{x^4 + 1} = -f(x)` }
  ],
  String.raw`\text{Odd function } \bigl(f(-x) = -f(x)\bigr)`, "MTH101 · Sheet 1 · Extra Practice"
);

addMathProblem("math-1", 25, 4, "Composition",
  String.raw`Given $f(x) = 2x^2 - 3$ and $g(x) = x + 4$, find both:
  $$a)\; (f \circ g)(x) \qquad b)\; (g \circ f)(x)$$`,
  String.raw`Substitute $g(x)$ into $f$ for part (a), and $f(x)$ into $g$ for part (b).`,
  [
    { title: "Part (a): f(g(x))", math: String.raw`2(x + 4)^2 - 3 = 2(x^2 + 8x + 16) - 3 = 2x^2 + 16x + 29` },
    { title: "Part (b): g(f(x))", math: String.raw`(2x^2 - 3) + 4 = 2x^2 + 1` }
  ],
  String.raw`(f \circ g)(x) = 2x^2 + 16x + 29, \qquad (g \circ f)(x) = 2x^2 + 1`, "MTH101 · Sheet 1 · Extra Practice"
);

// --- Sheet 2 Extra Practice (5 mimicking problems) ---
addMathProblem("math-2", 21, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \sqrt{3^x - 27}$$`,
  String.raw`Rewrite $27$ as $3^3$ after setting $3^x - 27 \ge 0$.`,
  [
    { title: "Apply square root rule", math: String.raw`3^x - 27 \ge 0 \implies 3^x \ge 3^3 \implies x \ge 3` }
  ],
  String.raw`\text{Domain} = [3, \infty)`, "MTH101 · Sheet 2 · Extra Practice"
);

addMathProblem("math-2", 22, 3, "Domain",
  String.raw`Find the domain of the function: $$f(x) = \frac{x + 2}{\ln(2x - 6)}$$`,
  String.raw`Remember BOTH conditions: $2x - 6 > 0$ AND $\ln(2x - 6) \ne 0$ (so $2x - 6 \ne 1$).`,
  [
    { title: "Logarithm argument > 0", math: String.raw`2x - 6 > 0 \implies x > 3` },
    { title: "Denominator ≠ 0", math: String.raw`\ln(2x - 6) \ne 0 \implies 2x - 6 \ne 1 \implies 2x \ne 7 \implies x \ne \frac{7}{2}` }
  ],
  String.raw`\text{Domain} = (3, \infty) \setminus \left\{\frac{7}{2}\right\}`, "MTH101 · Sheet 2 · Extra Practice"
);

addMathProblem("math-2", 23, 3, "Log Properties",
  String.raw`Combine into a single logarithm: $$2\ln(x + 1) - \frac{1}{2}\ln(x - 3) + \ln 5$$`,
  String.raw`Move coefficients into exponents first, then combine $+$ as multiplication and $-$ as division.`,
  [
    { title: "Apply power rule", math: String.raw`\ln\bigl((x + 1)^2\bigr) - \ln\sqrt{x - 3} + \ln 5` },
    { title: "Combine using product and quotient rules", math: String.raw`\ln\!\left(\frac{5(x + 1)^2}{\sqrt{x - 3}}\right)` }
  ],
  String.raw`\ln\!\left(\frac{5(x + 1)^2}{\sqrt{x - 3}}\right)`, "MTH101 · Sheet 2 · Extra Practice"
);

addMathProblem("math-2", 24, 4, "Log Equations",
  String.raw`Solve for $x$: $$\log_3(x + 1) + \log_3(x - 1) = 1$$`,
  String.raw`Combine using product rule, solve $x^2 - 1 = 3^1$, and reject any value violating $x - 1 > 0$.`,
  [
    { title: "Combine logs and convert to exponential", math: String.raw`\log_3(x^2 - 1) = 1 \implies x^2 - 1 = 3 \implies x^2 = 4 \implies x = \pm 2` },
    { title: "Check domain (x - 1 > 0)", math: String.raw`x = -2 \text{ is rejected; } x = 2 \text{ is valid.}` }
  ],
  String.raw`x = 2`, "MTH101 · Sheet 2 · Extra Practice"
);

addMathProblem("math-2", 25, 4, "Exponential Equations",
  String.raw`Solve for $x$: $$e^{2x} - 7e^x + 10 = 0$$`,
  String.raw`Let $u = e^x$ and factor $(u - 2)(u - 5) = 0$.`,
  [
    { title: "Substitute u = e^x and factor", math: String.raw`u^2 - 7u + 10 = 0 \implies (u - 2)(u - 5) = 0 \implies u = 2,\; 5` },
    { title: "Solve for x", math: String.raw`e^x = 2 \implies x = \ln 2; \qquad e^x = 5 \implies x = \ln 5` }
  ],
  String.raw`x = \ln 2 \quad \text{or} \quad x = \ln 5`, "MTH101 · Sheet 2 · Extra Practice"
);

// --- Sheet 3 Extra Practice (6 mimicking problems) ---
addMathProblem("math-3", 19, 3, "Limits",
  String.raw`Evaluate the limit: $$\lim_{x \to 3} \frac{x^3 - 27}{x^2 - 9}$$`,
  String.raw`Use $x^3 - a^3 = (x-a)(x^2+ax+a^2)$ (or the power limit formula $\frac{m}{n}a^{m-n}$!).`,
  [
    { title: "Factor cubes and squares (or use power limit rule)", math: String.raw`\lim_{x \to 3} \frac{(x - 3)(x^2 + 3x + 9)}{(x - 3)(x + 3)} = \lim_{x \to 3} \frac{x^2 + 3x + 9}{x + 3}` },
    { title: "Substitute x = 3", math: String.raw`\frac{9 + 9 + 9}{3 + 3} = \frac{27}{6} = \frac{9}{2}` }
  ],
  String.raw`\frac{9}{2}`, "MTH101 · Sheet 3 · Extra Practice"
);

addMathProblem("math-3", 20, 3, "Limits",
  String.raw`Evaluate the limit: $$\lim_{x \to 25} \frac{\sqrt{x} - 5}{x - 25}$$`,
  String.raw`Factor the denominator as $(\sqrt{x} - 5)(\sqrt{x} + 5)$.`,
  [
    { title: "Cancel common factor", math: String.raw`\lim_{x \to 25} \frac{\sqrt{x} - 5}{(\sqrt{x} - 5)(\sqrt{x} + 5)} = \lim_{x \to 25} \frac{1}{\sqrt{x} + 5}` },
    { title: "Substitute x = 25", math: String.raw`\frac{1}{5 + 5} = \frac{1}{10}` }
  ],
  String.raw`\frac{1}{10}`, "MTH101 · Sheet 3 · Extra Practice"
);

addMathProblem("math-3", 21, 2, "Trig Limits",
  String.raw`Evaluate the limit: $$\lim_{x \to 0} \frac{\sin(7x)}{3x}$$`,
  String.raw`Apply $\lim_{x \to 0} \frac{\sin(ax)}{bx} = \frac{a}{b}$.`,
  [{ title: "Apply standard trig limit", math: String.raw`\lim_{x \to 0} \frac{\sin(7x)}{3x} = \frac{7}{3}` }],
  String.raw`\frac{7}{3}`, "MTH101 · Sheet 3 · Extra Practice"
);

addMathProblem("math-3", 22, 3, "Limits at Infinity",
  String.raw`Evaluate the limit: $$\lim_{x \to \infty} \frac{4x^3 - 5x + 1}{8x^3 + 2x^2 - 7}$$`,
  String.raw`Equal degrees ($x^3$) in numerator and denominator — take ratio of leading coefficients.`,
  [{ title: "Keep dominant terms", math: String.raw`\lim_{x \to \infty} \frac{4x^3}{8x^3} = \frac{4}{8} = \frac{1}{2}` }],
  String.raw`\frac{1}{2}`, "MTH101 · Sheet 3 · Extra Practice"
);

addMathProblem("math-3", 23, 3, "Continuity Parameter",
  String.raw`Find the constant $k$ that makes $f(x)$ continuous at $x = 2$: $$f(x) = \begin{cases} kx^2 + 1, & x \le 2 \\ 3x + 5, & x > 2 \end{cases}$$`,
  String.raw`Set left-hand limit equal to right-hand limit at $x = 2$.`,
  [
    { title: "Equate left and right limits at x = 2", math: String.raw`k(2)^2 + 1 = 3(2) + 5 \implies 4k + 1 = 11` },
    { title: "Solve for k", math: String.raw`4k = 10 \implies k = \frac{5}{2} = 2.5` }
  ],
  String.raw`k = \frac{5}{2} = 2.5`, "MTH101 · Sheet 3 · Extra Practice"
);

addMathProblem("math-3", 24, 3, "Continuity Parameter",
  String.raw`Find the relation between $a$ and $b$ if $f(x)$ is continuous at $x = -2$: $$f(x) = \begin{cases} 2ax + 5, & x \le -2 \\ bx - 3, & x > -2 \end{cases}$$`,
  String.raw`Equate left and right limits at $x = -2$.`,
  [
    { title: "Substitute x = -2 into both pieces", math: String.raw`2a(-2) + 5 = b(-2) - 3 \implies -4a + 5 = -2b - 3` },
    { title: "Simplify relation", math: String.raw`4a - 2b = 8 \implies 2a - b = 4` }
  ],
  String.raw`2a - b = 4 \quad (\text{or } b = 2a - 4)`, "MTH101 · Sheet 3 · Extra Practice"
);

// --- Sheet 4 Extra Practice (5 mimicking problems) ---
addMathProblem("math-4", 23, 3, "Quotient Rule",
  String.raw`Find the derivative of: $$f(x) = \frac{3x^2 - 5}{2x + 1}$$`,
  String.raw`Use the quotient rule $\frac{g'h - gh'}{h^2}$.`,
  [
    { title: "Apply quotient rule", math: String.raw`f'(x) = \frac{(6x)(2x + 1) - (3x^2 - 5)(2)}{(2x + 1)^2}` },
    { title: "Expand and simplify numerator", math: String.raw`f'(x) = \frac{12x^2 + 6x - 6x^2 + 10}{(2x + 1)^2} = \frac{6x^2 + 6x + 10}{(2x + 1)^2}` }
  ],
  String.raw`f'(x) = \frac{6x^2 + 6x + 10}{(2x + 1)^2}`, "MTH101 · Sheet 4 · Extra Practice"
);

addMathProblem("math-4", 24, 3, "Product Rule",
  String.raw`Find the derivative of: $$y = x^3 e^{4x}$$`,
  String.raw`Use the product rule with $g = x^3$ and $h = e^{4x}$.`,
  [
    { title: "Apply product rule", math: String.raw`y' = (3x^2)e^{4x} + x^3(4e^{4x})` },
    { title: "Factor common terms", math: String.raw`y' = x^2 e^{4x}(3 + 4x)` }
  ],
  String.raw`y' = 3x^2 e^{4x} + 4x^3 e^{4x} = x^2 e^{4x}(3 + 4x)`, "MTH101 · Sheet 4 · Extra Practice"
);

addMathProblem("math-4", 25, 3, "Log Derivatives",
  String.raw`Find the derivative of: $$y = \ln\!\left(\frac{x^3}{\sqrt{x + 2}}\right)$$`,
  String.raw`Expand using log rules first: $3\ln x - \frac{1}{2}\ln(x + 2)$!`,
  [
    { title: "Expand with log properties", math: String.raw`y = 3\ln x - \frac{1}{2}\ln(x + 2)` },
    { title: "Differentiate each term", math: String.raw`y' = \frac{3}{x} - \frac{1}{2(x + 2)}` }
  ],
  String.raw`y' = \frac{3}{x} - \frac{1}{2(x + 2)}`, "MTH101 · Sheet 4 · Extra Practice"
);

addMathProblem("math-4", 26, 3, "Trig Derivatives",
  String.raw`Find the derivative of: $$y = \tan(4x^2 - 7x)$$`,
  String.raw`Use $\frac{d}{dx}\tan[g(x)] = g'(x)\sec^2[g(x)]$.`,
  [
    { title: "Apply tangent chain rule", math: String.raw`y' = (8x - 7)\sec^2(4x^2 - 7x)` }
  ],
  String.raw`y' = (8x - 7)\sec^2(4x^2 - 7x)`, "MTH101 · Sheet 4 · Extra Practice"
);

addMathProblem("math-4", 27, 4, "Chain Rule",
  String.raw`Use the **chain rule** to find $\frac{dy}{dx}$ at $x = 1$: $$y = u^3 - 2u, \qquad u = 2x^2 + 1$$`,
  String.raw`Find $u(1) = 3$, then multiply $\left.\frac{dy}{du}\right|_{u=3}$ by $\left.\frac{du}{dx}\right|_{x=1}$.`,
  [
    { title: "Find u at x = 1", math: String.raw`u(1) = 2(1)^2 + 1 = 3` },
    { title: "Compute derivatives and evaluate", math: String.raw`\frac{dy}{du} = 3u^2 - 2 \implies 3(3)^2 - 2 = 25; \qquad \frac{du}{dx} = 4x \implies 4(1) = 4` },
    { title: "Multiply", math: String.raw`\left.\frac{dy}{dx}\right|_{x=1} = (25)(4) = 100` }
  ],
  String.raw`\left.\frac{dy}{dx}\right|_{x=1} = 100`, "MTH101 · Sheet 4 · Extra Practice"
);

// --- Sheet 5 Extra Practice (8 mimicking problems) ---
addMathProblem("math-5", 9, 5, "Relative Extrema",
  String.raw`Find the relative minima and maxima, intervals of increase and decrease, and extreme values of: $$f(x) = x^3 - 3x^2 - 9x + 4$$`,
  String.raw`Factor $f'(x) = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1)$.`,
  [
    { title: "Find critical points", math: String.raw`f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3) = 0 \implies x = -1,\; 3` },
    { title: "Sign test on intervals", math: String.raw`(-\infty,-1): f'(-2)>0\;\uparrow \qquad (-1,3): f'(0)<0\;\downarrow \qquad (3,\infty): f'(4)>0\;\uparrow` },
    { title: "Evaluate extreme values", math: String.raw`f(-1) = -1 - 3 + 9 + 4 = 9 \text{ (rel. max)}; \qquad f(3) = 27 - 27 - 27 + 4 = -23 \text{ (rel. min)}` }
  ],
  String.raw`\text{Inc: } (-\infty,-1)\cup(3,\infty);\;\; \text{Dec: } (-1,3);\;\; \text{Rel. max } 9 \text{ at } x=-1;\;\; \text{Rel. min } -23 \text{ at } x=3`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 10, 5, "Relative Extrema",
  String.raw`Find the relative extrema and intervals of increase/decrease of: $$f(x) = x^4 - 8x^2 + 3$$`,
  String.raw`Factor $f'(x) = 4x(x^2 - 4) = 4x(x - 2)(x + 2)$.`,
  [
    { title: "Critical points", math: String.raw`f'(x) = 4x^3 - 16x = 4x(x - 2)(x + 2) = 0 \implies x = -2,\; 0,\; 2` },
    { title: "Interval sign chart", math: String.raw`(-\infty,-2)\downarrow,\quad (-2,0)\uparrow,\quad (0,2)\downarrow,\quad (2,\infty)\uparrow` },
    { title: "Extreme values", math: String.raw`f(\pm 2) = 16 - 32 + 3 = -13 \text{ (rel. min)}; \qquad f(0) = 3 \text{ (rel. max)}` }
  ],
  String.raw`\text{Rel. max } 3 \text{ at } x=0; \qquad \text{Rel. min } -13 \text{ at } x = \pm 2`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 11, 4, "Optimization",
  String.raw`The therapeutic response $R(d)$ to a drug dose $d$ (in mg) is modeled by: $$R(d) = -d^3 + 12d^2 - 36d + 50$$ Find the dose $d$ that **maximizes** $R(d)$.`,
  String.raw`Set $R'(d) = -3d^2 + 24d - 36 = 0$, divide by $-3$, factor $(d - 2)(d - 6) = 0$, and check the sign chart.`,
  [
    { title: "Find critical points", math: String.raw`R'(d) = -3(d^2 - 8d + 12) = -3(d - 2)(d - 6) = 0 \implies d = 2,\; 6` },
    { title: "Verify maximum via sign test", math: String.raw`(0,2): R'<0\;\downarrow, \quad (2,6): R'>0\;\uparrow, \quad (6,\infty): R'<0\;\downarrow` }
  ],
  String.raw`d = 6\text{ mg maximizes } R \quad \bigl(R(6) = 50\bigr)`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 12, 4, "Absolute Extrema",
  String.raw`Find the **absolute extrema** of $f(x) = x^2 - 10x + 15$ on $x \in [1, 8]$.`,
  String.raw`Solve $f'(x) = 2x - 10 = 0 \implies x = 5 \in [1, 8]$, then test $x = 1, 5, 8$.`,
  [
    { title: "Critical point", math: String.raw`f'(x) = 2x - 10 = 0 \implies x = 5 \in [1, 8]` },
    { title: "Evaluate candidates", math: String.raw`f(1) = 6, \qquad f(5) = 25 - 50 + 15 = -10, \qquad f(8) = 64 - 80 + 15 = -1` }
  ],
  String.raw`\text{Absolute max } = 6 \text{ at } x = 1; \qquad \text{Absolute min } = -10 \text{ at } x = 5`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 13, 4, "Absolute Extrema",
  String.raw`Find the **absolute extrema** of $f(x) = -x^2 + 4x + 7$ on $x \in [0, 5]$.`,
  String.raw`Find $f'(x) = -2x + 4 = 0 \implies x = 2 \in [0, 5]$, then compare $f(0), f(2), f(5)$.`,
  [
    { title: "Critical point", math: String.raw`f'(x) = -2x + 4 = 0 \implies x = 2 \in [0, 5]` },
    { title: "Compare values", math: String.raw`f(0) = 7, \qquad f(2) = -4 + 8 + 7 = 11, \qquad f(5) = -25 + 20 + 7 = 2` }
  ],
  String.raw`\text{Absolute max } = 11 \text{ at } x = 2; \qquad \text{Absolute min } = 2 \text{ at } x = 5`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 14, 3, "Higher Derivatives",
  String.raw`Find the first three derivatives ($f'$, $f''$, $f'''$) of: $$f(x) = 3x^5 - 2x^3 + 7x - 9$$`,
  String.raw`Differentiate term-by-term three times.`,
  [
    { title: "First derivative", math: String.raw`f'(x) = 15x^4 - 6x^2 + 7` },
    { title: "Second derivative", math: String.raw`f''(x) = 60x^3 - 12x` },
    { title: "Third derivative", math: String.raw`f'''(x) = 180x^2 - 12` }
  ],
  String.raw`f' = 15x^4 - 6x^2 + 7, \quad f'' = 60x^3 - 12x, \quad f''' = 180x^2 - 12`, "MTH101 · Sheet 5 · Extra Practice"
);

addMathProblem("math-5", 15, 3, "Higher Derivatives",
  String.raw`Find the first three derivatives ($y'$, $y''$, $y'''$) of: $$y = e^{2x} + \ln x$$`,
  String.raw`Recall $\frac{d}{dx}(\ln x) = x^{-1}$, then differentiate $x^{-1}$ twice more.`,
  [
    { title: "First derivative", math: String.raw`y' = 2e^{2x} + x^{-1}` },
    { title: "Second derivative", math: String.raw`y'' = 4e^{2x} - x^{-2}` },
    { title: "Third derivative", math: String.raw`y''' = 8e^{2x} + 2x^{-3}` }
  ],
  String.raw`y' = 2e^{2x} + \frac{1}{x}, \quad y'' = 4e^{2x} - \frac{1}{x^2}, \quad y''' = 8e^{2x} + \frac{2}{x^3}`, "MTH101 · Sheet 5 · Extra Practice"
);

// --- Sheet 6 Extra Practice (7 mimicking problems) ---
addMathProblem("math-6", 18, 3, "Indefinite Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{6x^5 - 4x^3 + 2x}{x^2}\,dx$$`,
  String.raw`Divide every term in the numerator by $x^2$ first!`,
  [
    { title: "Split fraction", math: String.raw`\int \left(6x^3 - 4x + \frac{2}{x}\right)dx` },
    { title: "Integrate term-by-term", math: String.raw`\frac{3}{2}x^4 - 2x^2 + 2\ln|x| + C` }
  ],
  String.raw`\frac{3}{2}x^4 - 2x^2 + 2\ln|x| + C`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 19, 3, "Substitution",
  String.raw`Evaluate the indefinite integral: $$\int x^2(2x^3 + 5)^4\,dx$$`,
  String.raw`Derivative of $2x^3 + 5$ is $6x^2$ — multiply inside by $6$ and outside by $\frac{1}{6}$.`,
  [
    { title: "Balance factor 1/6", math: String.raw`\frac{1}{6}\int 6x^2(2x^3 + 5)^4\,dx` },
    { title: "Integrate", math: String.raw`\frac{1}{6}\cdot\frac{(2x^3 + 5)^5}{5} + C = \frac{1}{30}(2x^3 + 5)^5 + C` }
  ],
  String.raw`\frac{1}{30}(2x^3 + 5)^5 + C`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 20, 3, "Logarithmic Integrals",
  String.raw`Evaluate the indefinite integral: $$\int \frac{x + 2}{x^2 + 4x + 7}\,dx$$`,
  String.raw`Check the derivative of the denominator: $2x + 4 = 2(x + 2)$!`,
  [
    { title: "Multiply inside by 2 and outside by 1/2", math: String.raw`\frac{1}{2}\int \frac{2x + 4}{x^2 + 4x + 7}\,dx` },
    { title: "Apply ln|g(x)| rule", math: String.raw`\frac{1}{2}\ln|x^2 + 4x + 7| + C` }
  ],
  String.raw`\frac{1}{2}\ln|x^2 + 4x + 7| + C`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 21, 3, "Exponential Integrals",
  String.raw`Evaluate the indefinite integral: $$\int (3x - 1)e^{3x^2 - 2x + 4}\,dx$$`,
  String.raw`Derivative of $3x^2 - 2x + 4$ is $6x - 2 = 2(3x - 1)$.`,
  [
    { title: "Balance factor 1/2", math: String.raw`\frac{1}{2}\int (6x - 2)e^{3x^2 - 2x + 4}\,dx` },
    { title: "Integrate", math: String.raw`\frac{1}{2}e^{3x^2 - 2x + 4} + C` }
  ],
  String.raw`\frac{1}{2}e^{3x^2 - 2x + 4} + C`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 22, 3, "Definite Integrals",
  String.raw`Evaluate the definite integral: $$\int_0^3 (4x^3 - 2x + 5)\,dx$$`,
  String.raw`Antiderivative is $x^4 - x^2 + 5x$; evaluate at $3$ minus value at $0$.`,
  [
    { title: "Find antiderivative", math: String.raw`\bigl[x^4 - x^2 + 5x\bigr]_0^3` },
    { title: "Evaluate limits", math: String.raw`(81 - 9 + 15) - 0 = 87` }
  ],
  String.raw`87`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 23, 4, "Definite Integrals",
  String.raw`Evaluate the definite integral: $$\int_0^1 \frac{2x}{x^2 + 1}\,dx$$`,
  String.raw`Notice $2x$ is the exact derivative of $x^2 + 1$, giving $\ln(x^2 + 1)$.`,
  [
    { title: "Integrate to natural log", math: String.raw`\bigl[\ln(x^2 + 1)\bigr]_0^1` },
    { title: "Substitute limits", math: String.raw`\ln(2) - \ln(1) = \ln(2) - 0 = \ln 2` }
  ],
  String.raw`\ln 2 \approx 0.693`, "MTH101 · Sheet 6 · Extra Practice"
);

addMathProblem("math-6", 24, 5, "Applied Integration",
  String.raw`The concentration $C(t)$ (in mg/L) of a nutrient in a bioreactor changes at the rate:
  $$\frac{dC}{dt} = 40e^{0.2t} - 12e^{-0.1t}$$
  If $C(0) = 500\text{ mg/L}$, find the formula for $C(t)$ and the concentration after **$5$ hours**.`,
  String.raw`Integrate term-by-term ($\frac{40}{0.2} = 200$, $\frac{-12}{-0.1} = +120$), solve for $C_1$ using $C(0)=500$, then compute $C(5)$.`,
  [
    { title: "Integrate dC/dt", math: String.raw`C(t) = \frac{40}{0.2}e^{0.2t} - \frac{12}{-0.1}e^{-0.1t} + K = 200e^{0.2t} + 120e^{-0.1t} + K` },
    { title: "Apply C(0) = 500", math: String.raw`500 = 200 + 120 + K \implies K = 180` },
    { title: "Evaluate at t = 5", math: String.raw`C(5) = 200e^{1} + 120e^{-0.5} + 180 \approx 543.66 + 72.78 + 180 \approx 796.4\text{ mg/L}` }
  ],
  String.raw`C(t) = 200e^{0.2t} + 120e^{-0.1t} + 180, \qquad C(5) \approx 796.4\text{ mg/L}`, "MTH101 · Sheet 6 · Extra Practice"
);

// --- Sheet 7 Extra Practice (7 mimicking problems) ---
addMathProblem("math-7", 7, 4, "Linear Modeling",
  String.raw`**Pharmacy Stability Model:** A syrup contains $98\%$ active ingredient after $1$ month of storage and $92\%$ after $4$ months.
  1) Construct a linear model relating potency $P$ (%) to time $t$ (months).
  2) Estimate the potency after **$6$ months**.`,
  String.raw`Let $P = a_1 t + a_0$ and use points $(1, 98)$ and $(4, 92)$.`,
  [
    { title: "Find slope a_1", math: String.raw`a_1 = \frac{92 - 98}{4 - 1} = \frac{-6}{3} = -2` },
    { title: "Find intercept a_0", math: String.raw`98 = -2(1) + a_0 \implies a_0 = 100 \implies P = -2t + 100` },
    { title: "Predict at t = 6 months", math: String.raw`P(6) = -2(6) + 100 = 88\%` }
  ],
  String.raw`P = -2t + 100, \qquad P(6) = 88\%`, "MTH101 · Sheet 7 · Extra Practice"
);

addMathProblem("math-7", 8, 3, "pH Modeling",
  String.raw`Calculate the hydrogen ion concentration $[\text{H}^+]$ of an ophthalmic buffer solution with $\text{pH} = 7.40$.`,
  String.raw`Use $[\text{H}^+] = 10^{-\text{pH}}$.`,
  [
    { title: "Apply exponential form of pH", math: String.raw`[\text{H}^+] = 10^{-7.40} \approx 3.98 \times 10^{-8}\text{ M}` }
  ],
  String.raw`[\text{H}^+] \approx 3.98 \times 10^{-8}\text{ M}`, "MTH101 · Sheet 7 · Extra Practice"
);

addMathProblem("math-7", 9, 3, "pH Modeling",
  String.raw`A pharmaceutical solution has a hydrogen ion concentration of $[\text{H}^+] = 4.0 \times 10^{-4}\text{ M}$. Find its $\text{pH}$ (rounded to two decimal places).`,
  String.raw`Apply $\text{pH} = -\log_{10}[\text{H}^+]$.`,
  [
    { title: "Substitute into pH formula", math: String.raw`\text{pH} = -\log_{10}(4.0 \times 10^{-4}) = -( \log_{10} 4 - 4 )` },
    { title: "Compute value", math: String.raw`\text{pH} \approx 4 - 0.602 = 3.40` }
  ],
  String.raw`\text{pH} \approx 3.40`, "MTH101 · Sheet 7 · Extra Practice"
);

addMathProblem("math-7", 10, 3, "Pharmacokinetics",
  String.raw`An antibiotic has an initial plasma concentration $C_0 = 12.0\text{ mg/L}$ and removal rate constant $r = 0.12\text{ hr}^{-1}$. Using $C(t) = C_0 e^{-rt}$, find the concentration after **$5.0$ hours** (to the nearest tenth).`,
  String.raw`Substitute $C_0 = 12.0$, $r = 0.12$, and $t = 5.0$.`,
  [
    { title: "Substitute into C(t) = C_0 e^(-rt)", math: String.raw`C(5) = 12.0\,e^{-(0.12)(5)} = 12.0\,e^{-0.60}` },
    { title: "Compute and round", math: String.raw`C(5) \approx 12.0(0.5488) \approx 6.59 \approx 6.6\text{ mg/L}` }
  ],
  String.raw`C(5) \approx 6.6\text{ mg/L}`, "MTH101 · Sheet 7 · Extra Practice"
);

addMathProblem("math-7", 11, 4, "Pharmacokinetics",
  String.raw`Drug Y must stay at or above $2.0\text{ mg/L}$ for **$8$ hours**. If its elimination constant is $r = 0.10\text{ hr}^{-1}$, what **initial concentration $C_0$** must be administered? Round to the nearest tenth.`,
  String.raw`Set $2.0 = C_0 e^{-(0.10)(8)}$ and solve for $C_0$.`,
  [
    { title: "Plug into decay equation", math: String.raw`2.0 = C_0 e^{-0.80}` },
    { title: "Solve for C_0", math: String.raw`C_0 = \frac{2.0}{e^{-0.80}} = 2.0\,e^{0.80} \approx 2.0(2.2255) \approx 4.45 \approx 4.5\text{ mg/L}` }
  ],
  String.raw`C_0 \approx 4.5\text{ mg/L}`, "MTH101 · Sheet 7 · Extra Practice"
);

addMathProblem("math-7", 12, 4, "Pharmacokinetics",
  String.raw`A patient receives an IV bolus giving $C_0 = 20\text{ mg/L}$ with elimination constant $r = 0.25\text{ hr}^{-1}$. How many **hours** will it take for the concentration to drop to $5\text{ mg/L}$?`,
  String.raw`Set $5 = 20e^{-0.25t}$, divide by $20$, and take $\ln$ of both sides.`,
  [
    { title: "Isolate exponential term", math: String.raw`5 = 20e^{-0.25t} \implies 0.25 = e^{-0.25t}` },
    { title: "Take ln and solve for t", math: String.raw`\ln(0.25) = -0.25t \implies t = \frac{-\ln(0.25)}{0.25} = \frac{\ln 4}{0.25} \approx \frac{1.3863}{0.25} \approx 5.55\text{ hours}` }
  ],
  String.raw`t \approx 5.55\text{ hours}`, "MTH101 · Sheet 7 · Extra Practice"
);

// --- Sheet 8 Extra Practice (8 mimicking problems) ---
addMathProblem("math-8", 7, 3, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = (2x - 3)^3$$`,
  String.raw`Separate variables and divide by $2$ (derivative of $2x - 3$) when integrating.`,
  [
    { title: "Separate and integrate", math: String.raw`y = \int (2x - 3)^3\,dx = \frac{1}{2}\cdot\frac{(2x - 3)^4}{4} + C = \frac{1}{8}(2x - 3)^4 + C` }
  ],
  String.raw`y = \frac{1}{8}(2x - 3)^4 + C`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 8, 3, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = \cos(5x)$$`,
  String.raw`Separate variables and use $\int \cos(ax)\,dx = \frac{1}{a}\sin(ax) + C$.`,
  [
    { title: "Separate and integrate", math: String.raw`y = \int \cos(5x)\,dx = \frac{1}{5}\sin(5x) + C` }
  ],
  String.raw`y = \frac{1}{5}\sin(5x) + C`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 9, 4, "Separable DE",
  String.raw`Solve the differential equation: $$\frac{dy}{dx} = e^{4x - 3y}$$`,
  String.raw`Split $e^{4x - 3y} = e^{4x}e^{-3y}$ so $e^{3y}\,dy = e^{4x}\,dx$.`,
  [
    { title: "Separate variables", math: String.raw`\frac{dy}{dx} = e^{4x}e^{-3y} \implies e^{3y}\,dy = e^{4x}\,dx` },
    { title: "Integrate both sides", math: String.raw`\frac{1}{3}e^{3y} = \frac{1}{4}e^{4x} + C` }
  ],
  String.raw`\frac{1}{3}e^{3y} = \frac{1}{4}e^{4x} + C`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 10, 4, "Linear 1st-Order DE",
  String.raw`Solve the first-order linear differential equation: $$\frac{dy}{dx} + 2y = e^{5x}$$`,
  String.raw`Identify $P(x) = 2$, $Q(x) = e^{5x}$, so $\mu(x) = e^{2x}$.`,
  [
    { title: "Find integrating factor", math: String.raw`P(x) = 2,\; Q(x) = e^{5x} \implies \mu(x) = e^{\int 2\,dx} = e^{2x}` },
    { title: "Apply linear DE formula", math: String.raw`y = \frac{1}{e^{2x}}\!\left[\int e^{2x}e^{5x}\,dx + C\right] = \frac{1}{e^{2x}}\!\left[\int e^{7x}\,dx + C\right]` },
    { title: "Integrate", math: String.raw`y = \frac{1}{e^{2x}}\!\left[\frac{1}{7}e^{7x} + C\right] = \frac{1}{7}e^{5x} + Ce^{-2x}` }
  ],
  String.raw`y = \frac{1}{7}e^{5x} + Ce^{-2x}`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 11, 5, "Linear 1st-Order DE",
  String.raw`Solve the differential equation: $$x\frac{dy}{dx} + 3y = x^2 + 1$$`,
  String.raw`Divide by $x$ first so $P(x) = \frac{3}{x}$ and $\mu(x) = e^{3\ln x} = x^3$.`,
  [
    { title: "Standard form", math: String.raw`\frac{dy}{dx} + \frac{3}{x}y = x + \frac{1}{x} \implies P(x) = \frac{3}{x},\; Q(x) = x + \frac{1}{x}` },
    { title: "Integrating factor", math: String.raw`\mu(x) = e^{\int \frac{3}{x}\,dx} = e^{3\ln x} = x^3` },
    { title: "Integrate mu(x) Q(x)", math: String.raw`y = \frac{1}{x^3}\!\left[\int x^3\!\left(x + \frac{1}{x}\right)dx + C\right] = \frac{1}{x^3}\!\left[\int (x^4 + x^2)\,dx + C\right]` },
    { title: "Final answer", math: String.raw`y = \frac{1}{x^3}\!\left[\frac{1}{5}x^5 + \frac{1}{3}x^3 + C\right] = \frac{1}{5}x^2 + \frac{1}{3} + \frac{C}{x^3}` }
  ],
  String.raw`y = \frac{1}{x^3}\left(\frac{1}{5}x^5 + \frac{1}{3}x^3 + C\right)`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 12, 4, "Separable DE",
  String.raw`Solve the initial-value differential equation: $$\frac{dy}{dx} = 6x^2 y, \qquad y(0) = 5$$`,
  String.raw`Separate as $\frac{1}{y}\,dy = 6x^2\,dx$, integrate to $\ln|y| = 2x^3 + C$, then plug in $y(0)=5$.`,
  [
    { title: "Separate and integrate", math: String.raw`\int \frac{1}{y}\,dy = \int 6x^2\,dx \implies \ln|y| = 2x^3 + C \implies y = Ae^{2x^3}` },
    { title: "Apply y(0) = 5", math: String.raw`5 = Ae^0 \implies A = 5 \implies y = 5e^{2x^3}` }
  ],
  String.raw`y = 5e^{2x^3}`, "MTH101 · Sheet 8 · Extra Practice"
);

addMathProblem("math-8", 13, 5, "Applied DE",
  String.raw`A sample of a radioactive tracer decays at the rate:
  $$\frac{dM}{dt} = -40e^{-t/10}$$
  where $t$ is in hours and $M(0) = 400\text{ mg}$.
  i) Find the formula for $M(t)$.
  ii) Find the remaining mass after **$10$ hours**.`,
  String.raw`Integrate $-40e^{-t/10}\,dt$ (dividing $-40$ by $-0.1$ gives $+400$), find $C$ at $t=0$, then compute $M(10)$.`,
  [
    { title: "Integrate dM/dt", math: String.raw`M(t) = \frac{-40}{-1/10}e^{-t/10} + C = 400e^{-t/10} + C` },
    { title: "Use M(0) = 400", math: String.raw`400 = 400(1) + C \implies C = 0 \implies M(t) = 400e^{-t/10}` },
    { title: "Evaluate at t = 10", math: String.raw`M(10) = 400e^{-1} \approx 147.15\text{ mg}` }
  ],
  String.raw`\text{i) } M(t) = 400e^{-t/10}, \qquad \text{ii) } M(10) \approx 147.15\text{ mg}`, "MTH101 · Sheet 8 · Extra Practice"
);

// --- Sheet 9 Extra Practice (6 mimicking problems) ---
addMathProblem("math-9", 19, 3, "Matrix Operations",
  String.raw`Given $P = \begin{bmatrix} 2 & -3 \\ 4 & 1 \end{bmatrix}$ and $Q = \begin{bmatrix} -1 & 5 \\ 2 & -4 \end{bmatrix}$, find **$3P - 2Q$**.`,
  String.raw`Scale each matrix first, then subtract carefully.`,
  [
    { title: "Scale P and Q", math: String.raw`3P = \begin{bmatrix} 6 & -9 \\ 12 & 3 \end{bmatrix}, \qquad 2Q = \begin{bmatrix} -2 & 10 \\ 4 & -8 \end{bmatrix}` },
    { title: "Subtract 3P - 2Q", math: String.raw`3P - 2Q = \begin{bmatrix} 8 & -19 \\ 8 & 11 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 8 & -19 \\ 8 & 11 \end{bmatrix}`, "MTH101 · Sheet 9 · Extra Practice"
);

addMathProblem("math-9", 20, 3, "Matrix Multiplication",
  String.raw`Given $M = \begin{bmatrix} 2 & -1 \\ 0 & 3 \\ 4 & 1 \end{bmatrix}$ and $N = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$, find **$MN$** (if defined).`,
  String.raw`$M$ is $3 \times 2$ and $N$ is $2 \times 2 \implies$ valid $3 \times 2$ product!`,
  [
    { title: "Multiply rows of M by columns of N", math: String.raw`MN = \begin{bmatrix} 2(1)+(-1)(-2) & 2(4)+(-1)(5) \\ 0(1)+3(-2) & 0(4)+3(5) \\ 4(1)+1(-2) & 4(4)+1(5) \end{bmatrix} = \begin{bmatrix} 4 & 3 \\ -6 & 15 \\ 2 & 21 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} 4 & 3 \\ -6 & 15 \\ 2 & 21 \end{bmatrix}`, "MTH101 · Sheet 9 · Extra Practice"
);

addMathProblem("math-9", 21, 3, "Matrix Powers",
  String.raw`Given $A = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$, find **$A^2 - 2A$**.`,
  String.raw`Compute $A^2 = A \cdot A$ first (do NOT square entries individually!), then subtract $2A$.`,
  [
    { title: "Compute A^2 = A * A", math: String.raw`A^2 = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix} = \begin{bmatrix} 3 & 5 \\ -5 & 8 \end{bmatrix}` },
    { title: "Subtract 2A", math: String.raw`A^2 - 2A = \begin{bmatrix} 3 & 5 \\ -5 & 8 \end{bmatrix} - \begin{bmatrix} 4 & 2 \\ -2 & 6 \end{bmatrix} = \begin{bmatrix} -1 & 3 \\ -3 & 2 \end{bmatrix}` }
  ],
  String.raw`\begin{bmatrix} -1 & 3 \\ -3 & 2 \end{bmatrix}`, "MTH101 · Sheet 9 · Extra Practice"
);

addMathProblem("math-9", 22, 4, "3×3 Determinants",
  String.raw`Find the determinant of the $3 \times 3$ matrix: $$M = \begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & 4 \\ 1 & 5 & -1 \end{bmatrix}$$`,
  String.raw`Expand along Row 1 (or Column 1 which has a zero!).`,
  [
    { title: "Expand along Row 1", math: String.raw`|M| = 2\begin{vmatrix} -2 & 4 \\ 5 & -1 \end{vmatrix} - 1\begin{vmatrix} 0 & 4 \\ 1 & -1 \end{vmatrix} + 3\begin{vmatrix} 0 & -2 \\ 1 & 5 \end{vmatrix}` },
    { title: "Evaluate minors", math: String.raw`|M| = 2(2 - 20) - 1(0 - 4) + 3(0 - (-2)) = -36 + 4 + 6 = -26` }
  ],
  String.raw`|M| = -26`, "MTH101 · Sheet 9 · Extra Practice"
);

addMathProblem("math-9", 23, 3, "Determinants",
  String.raw`Find the value of $k$ such that the matrix has determinant equal to $0$: $$A = \begin{bmatrix} k & 4 \\ 3 & 6 \end{bmatrix}$$`,
  String.raw`Set $|A| = 6k - 12 = 0$ and solve for $k$.`,
  [
    { title: "Set determinant equal to 0", math: String.raw`6k - (4)(3) = 0 \implies 6k = 12 \implies k = 2` }
  ],
  String.raw`k = 2`, "MTH101 · Sheet 9 · Extra Practice"
);

// --- Sheet 10 Extra Practice (7 mimicking problems) ---
addMathProblem("math-10", 6, 4, "Cramer's Rule (2×2)",
  String.raw`Solve the linear system using **Cramer's Rule**:
  $$\begin{cases} 4x + y = 11 \\ 2x - 3y = -5 \end{cases}$$`,
  String.raw`Compute $\Delta = -12 - 2 = -14$, then $\Delta_x$ and $\Delta_y$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 4 & 1 \\ 2 & -3 \end{vmatrix} = -12 - 2 = -14` },
    { title: "Compute Delta_x and Delta_y", math: String.raw`\Delta_x = \begin{vmatrix} 11 & 1 \\ -5 & -3 \end{vmatrix} = -33 - (-5) = -28, \qquad \Delta_y = \begin{vmatrix} 4 & 11 \\ 2 & -5 \end{vmatrix} = -20 - 22 = -42` },
    { title: "Divide by Delta", math: String.raw`x = \frac{-28}{-14} = 2, \qquad y = \frac{-42}{-14} = 3` }
  ],
  String.raw`x = 2, \qquad y = 3`, "MTH101 · Sheet 10 · Extra Practice"
);

addMathProblem("math-10", 7, 5, "Cramer's Rule (3×3)",
  String.raw`Solve the $3 \times 3$ system using **Cramer's Rule**:
  $$\begin{cases} x + y + z = 9 \\ x - y + z = 3 \\ 2x + y - z = 3 \end{cases}$$`,
  String.raw`Calculate $\Delta$, then replace each column with $[9, 3, 3]^T$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 2 & 1 & -1 \end{vmatrix} = 1(1 - 1) - 1(-1 - 2) + 1(1 + 2) = 0 + 3 + 3 = 6` },
    { title: "Delta_x and x", math: String.raw`\Delta_x = \begin{vmatrix} 9 & 1 & 1 \\ 3 & -1 & 1 \\ 3 & 1 & -1 \end{vmatrix} = 9(0) - 1(-3 - 3) + 1(3 + 3) = 12 \implies x = \frac{12}{6} = 2` },
    { title: "Delta_y and y", math: String.raw`\Delta_y = \begin{vmatrix} 1 & 9 & 1 \\ 1 & 3 & 1 \\ 2 & 3 & -1 \end{vmatrix} = 1(-6) - 9(-3) + 1(-3) = 18 \implies y = \frac{18}{6} = 3` },
    { title: "Delta_z and z", math: String.raw`\Delta_z = \begin{vmatrix} 1 & 1 & 9 \\ 1 & -1 & 3 \\ 2 & 1 & 3 \end{vmatrix} = 1(-6) - 1(-3) + 9(3) = 24 \implies z = \frac{24}{6} = 4` }
  ],
  String.raw`x = 2, \quad y = 3, \quad z = 4`, "MTH101 · Sheet 10 · Extra Practice"
);

addMathProblem("math-10", 8, 5, "Pharmacy Cramer's Rule",
  String.raw`A compounding pharmacy blends three electrolytes ($x$ mg Sodium, $y$ mg Potassium, $z$ mg Magnesium) satisfying:
  $$\begin{cases} x + y + z = 90 \\ 2x + y + z = 130 \\ x + 2y + 3z = 160 \end{cases}$$
  Use **Cramer's Rule** to find $x, y, z$ in mg.`,
  String.raw`Compute $\Delta$ first, then $\Delta_x, \Delta_y, \Delta_z$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 2 & 1 & 1 \\ 1 & 2 & 3 \end{vmatrix} = 1(3 - 2) - 1(6 - 1) + 1(4 - 1) = 1 - 5 + 3 = -1` },
    { title: "Delta_x and x (Sodium)", math: String.raw`\Delta_x = \begin{vmatrix} 90 & 1 & 1 \\ 130 & 1 & 1 \\ 160 & 2 & 3 \end{vmatrix} = 90(1) - 1(390 - 160) + 1(260 - 160) = -40 \implies x = 40\text{ mg}` },
    { title: "Delta_y and y (Potassium)", math: String.raw`\Delta_y = \begin{vmatrix} 1 & 90 & 1 \\ 2 & 130 & 1 \\ 1 & 160 & 3 \end{vmatrix} = (390 - 160) - 90(5) + (320 - 130) = -30 \implies y = 30\text{ mg}` },
    { title: "Delta_z and z (Magnesium)", math: String.raw`\Delta_z = \begin{vmatrix} 1 & 1 & 90 \\ 2 & 1 & 130 \\ 1 & 2 & 160 \end{vmatrix} = (160 - 260) - (320 - 130) + 90(3) = -20 \implies z = 20\text{ mg}` }
  ],
  String.raw`x = 40\text{ mg Sodium},\quad y = 30\text{ mg Potassium},\quad z = 20\text{ mg Magnesium}`, "MTH101 · Sheet 10 · Extra Practice"
);

addMathProblem("math-10", 9, 4, "Singular Systems",
  String.raw`Consider the system:
  $$\begin{cases} 3x - y + 2z = 5 \\ 6x - 2y + 4z = 11 \\ x + y - z = 2 \end{cases}$$
  (a) Compute the coefficient determinant $D$.
  (b) State whether Cramer's Rule can be used to find a unique solution.`,
  String.raw`Notice Row 2 is $2 \times \text{Row 1}$ in the coefficient matrix.`,
  [
    { title: "Part (a): Determinant D", math: String.raw`D = \begin{vmatrix} 3 & -1 & 2 \\ 6 & -2 & 4 \\ 1 & 1 & -1 \end{vmatrix} = 3(2 - 4) - (-1)(-6 - 4) + 2(6 + 2) = -6 - 10 + 16 = 0` },
    { title: "Part (b): Conclusion", math: String.raw`\text{No — since } D = 0, \text{ Cramer's Rule cannot give a unique solution (in fact, } 2(5) = 10 \ne 11 \text{ means no solution).}` }
  ],
  String.raw`\text{(a) } D = 0; \qquad \text{(b) No — Cramer's Rule cannot be used (no unique solution)}`, "MTH101 · Sheet 10 · Extra Practice"
);

addMathProblem("math-10", 10, 4, "Pharmacy Cramer's Rule",
  String.raw`A pharmacist mixes two stock syrups ($x$ mL of Syrup A and $y$ mL of Syrup B) satisfying:
  $$\begin{cases} x + y = 50 \\ 0.2x + 0.5y = 16 \end{cases}$$
  Use **Cramer's Rule** to find $x$ and $y$ (in mL).`,
  String.raw`Compute $\Delta = 0.5 - 0.2 = 0.3$, then $\Delta_x$ and $\Delta_y$.`,
  [
    { title: "Main determinant Delta", math: String.raw`\Delta = \begin{vmatrix} 1 & 1 \\ 0.2 & 0.5 \end{vmatrix} = 0.5 - 0.2 = 0.3` },
    { title: "Delta_x and Delta_y", math: String.raw`\Delta_x = \begin{vmatrix} 50 & 1 \\ 16 & 0.5 \end{vmatrix} = 25 - 16 = 9, \qquad \Delta_y = \begin{vmatrix} 1 & 50 \\ 0.2 & 16 \end{vmatrix} = 16 - 10 = 6` },
    { title: "Solve for x and y", math: String.raw`x = \frac{9}{0.3} = 30\text{ mL}, \qquad y = \frac{6}{0.3} = 20\text{ mL}` }
  ],
  String.raw`x = 30\text{ mL Syrup A}, \qquad y = 20\text{ mL Syrup B}`, "MTH101 · Sheet 10 · Extra Practice"
);

// =========================================================================
// VERIFIED ONLINE YOUTUBE VIDEOS FOR MTH101 (Prioritizing The Organic Chemistry Tutor)
// Every single ID verified live via YouTube oEmbed API (200 OK)
// =========================================================================
const MATH_VIDEOS = [
  {
    unitId: "math-1",
    code: "Sheet 1 Videos",
    title: "Functions, Domain, Lines, Odd/Even & Composition",
    desc: "Master function domains, linear slope/equations, even vs. odd symmetry tests, and composite functions (f∘g and g∘f).",
    videos: [
      { id: "wbBY2tTqXDA", channel: "The Organic Chemistry Tutor", title: "Relations and Functions | Domain & Range" },
      { id: "i6sbjtJjJ-A", channel: "The Organic Chemistry Tutor", title: "Linear Equations, Slope & Factoring Review" },
      { id: "fKyBOLsqRlo", channel: "The Organic Chemistry Tutor", title: "Even, Odd, or Neither Functions The Easy Way!" },
      { id: "GEgFmxxOJno", channel: "The Organic Chemistry Tutor", title: "Composite Functions (f∘g and g∘f)" }
    ]
  },
  {
    unitId: "math-2",
    code: "Sheet 2 Videos",
    title: "Logarithms, Properties & Exponential Equations",
    desc: "Expand and condense logs, solve log equations with domain checks, and solve quadratic exponential equations like e^(2x) - 5e^x + 6 = 0.",
    videos: [
      { id: "Jtv9Lnf7Zw8", channel: "The Organic Chemistry Tutor", title: "Properties of Logarithms" },
      { id: "k7m2z0bX_tg", channel: "The Organic Chemistry Tutor", title: "Solving Logarithmic Equations" },
      { id: "9tutJ5xrRwg", channel: "The Organic Chemistry Tutor", title: "Solving Exponential Equations" }
    ]
  },
  {
    unitId: "math-3",
    code: "Sheet 3 Videos",
    title: "Limits, Limits at Infinity & Continuity",
    desc: "Direct substitution, 0/0 factoring, conjugates, trig limits, limits at ±∞, piecewise one-sided limits, and the 3-step continuity test.",
    videos: [
      { id: "hAkG54E-zH8", channel: "The Organic Chemistry Tutor", title: "Limits, Continuity, and Piecewise Functions" },
      { id: "NmLljBAg82o", channel: "The Organic Chemistry Tutor", title: "How To Find The Limit At Infinity" },
      { id: "6e4Wtgc43KQ", channel: "The Organic Chemistry Tutor", title: "One-Sided Limits, Graphs & Continuity Review" }
    ]
  },
  {
    unitId: "math-4",
    code: "Sheet 4 Videos",
    title: "Differentiation Rules, Product/Quotient & Chain Rule",
    desc: "Power rule, radicals, product & quotient rules, exponential/logarithmic derivatives, trig derivatives, and chain rule step-by-step.",
    videos: [
      { id: "vNXjMTv4vHs", channel: "The Organic Chemistry Tutor", title: "Derivatives — Chain Rule, Product & Quotient Rule" },
      { id: "GLev1YcjWKU", channel: "The Organic Chemistry Tutor", title: "Product Rule & Chain Rule Practice" },
      { id: "_niP0JaOgHY", channel: "The Organic Chemistry Tutor", title: "Derivatives of Trigonometric Functions" }
    ]
  },
  {
    unitId: "math-5",
    code: "Sheet 5 Videos",
    title: "Relative Extrema, Absolute Extrema & Sign Charts",
    desc: "Critical points, first derivative test, intervals of increase/decrease, and absolute maximum/minimum on closed intervals [a, b].",
    videos: [
      { id: "V239IIoGVT8", channel: "The Organic Chemistry Tutor", title: "Relative Extrema, Local Max/Min & First Derivative Test" },
      { id: "3wrXDw5ETh4", channel: "The Organic Chemistry Tutor", title: "Finding Absolute Maximum and Minimum Values" }
    ]
  },
  {
    unitId: "math-6",
    code: "Sheet 6 Videos",
    title: "Indefinite Integrals, U-Substitution & Definite Integrals",
    desc: "Basic integration rules, reverse power rule, logarithmic/exponential integrals, u-substitution, and evaluating definite integrals.",
    videos: [
      { id: "o75AqTInKDU", channel: "The Organic Chemistry Tutor", title: "Indefinite Integral — Basic Integration Rules & Formulas" },
      { id: "sdYdnpYn-1o", channel: "The Organic Chemistry Tutor", title: "How To Integrate Using U-Substitution" },
      { id: "rCWOdfQ3cwQ", channel: "The Organic Chemistry Tutor", title: "Definite Integral Examples & Practice Problems" }
    ]
  },
  {
    unitId: "math-7",
    code: "Sheet 7 Videos",
    title: "Exponential Decay Modeling & pH Calculations",
    desc: "Solve drug elimination C(t) = C₀e^(-rt), half-life word problems, and pH / [H+] logarithmic pharmacy calculations.",
    videos: [
      { id: "e5nwJKUc3bA", channel: "The Organic Chemistry Tutor", title: "Exponential Growth and Decay Word Problems" },
      { id: "OEW4-Sfyvik", channel: "The Organic Chemistry Tutor", title: "pH, pOH & [H+] Concentration Calculations" }
    ]
  },
  {
    unitId: "math-8",
    code: "Sheet 8 Videos",
    title: "Separable & First-Order Linear Differential Equations",
    desc: "Master separation of variables and the integrating factor method μ(x) = e^(∫P(x)dx) for solving first-order linear DEs.",
    videos: [
      { id: "C7nuJcJriWM", channel: "The Organic Chemistry Tutor", title: "Separable First Order Differential Equations" },
      { id: "gd1FYn86P0c", channel: "The Organic Chemistry Tutor", title: "First Order Linear Differential Equations (Integrating Factor)" }
    ]
  },
  {
    unitId: "math-9",
    code: "Sheet 9 Videos",
    title: "Matrices, Multiplication & 2×2 / 3×3 Determinants",
    desc: "Check matrix dimensions, multiply 2×2, 4×2, and 3×3 matrices accurately, and compute 2×2 and 3×3 determinants.",
    videos: [
      { id: "vzt9c7iWPxs", channel: "The Organic Chemistry Tutor", title: "Multiplying Matrices Step-by-Step" },
      { id: "3ROzG6n4yMc", channel: "The Organic Chemistry Tutor", title: "Determinant of 2×2 and 3×3 Matrices" }
    ]
  },
  {
    unitId: "math-10",
    code: "Sheet 10 Videos",
    title: "Solving Linear Systems Using Cramer's Rule",
    desc: "Solve 2×2 and 3×3 systems with Δ, Δx, Δy, Δz determinants — and know what happens when Δ = 0.",
    videos: [
      { id: "vXqlIOX2itM", channel: "The Organic Chemistry Tutor", title: "Cramer's Rule — 2×2 Linear Systems" },
      { id: "Ot87qLTODdQ", channel: "The Organic Chemistry Tutor", title: "Cramer's Rule — 3×3 Linear Systems" }
    ]
  }
];
