const s7 = (p) => ["slidy_7_tlac.pdf", "NPO & Probability", p];
const s8 = (p) => ["08_tlac.pdf", "Randomized, Monte Carlo & RSA", p];

// --- Custom SVG helpers for NPO, Approximations, Probability & Recursion ---

function npoFlowSvg() {
  return (
    box(142, 108, 224, 110, lilac, purple, 12) +
    text(142, 82, "1. Value K_x", purple, "", "19px") +
    text(142, 110, "Binary search on", ink, "", "15.5px") +
    text(142, 134, "[0, 2^(q'(|x|))] via L_A", green, "", "15px") +
    line("258 108 L 318 108 m -10 -7 l 10 7 l -10 7", ink, 2.8) +
    box(460, 108, 276, 110, "#ffffff", purple, 12) +
    text(460, 82, "2. Prefix language L'", purple, "", "19px") +
    text(460, 110, "x#K_x#za ∈? L'  (∈ NP)", ink, "", "15.5px") +
    text(460, 134, "reduce L' ≤ₚ L_A (since L_A ∈ NPC)", purple, "", "14px") +
    line("602 108 L 662 108 m -10 -7 l 10 7 l -10 7", ink, 2.8) +
    box(780, 108, 224, 110, mint, green, 12) +
    text(780, 82, "3. Build y_x", green, "", "19px") +
    text(780, 110, "Extend z by 1 char", ink, "", "15.5px") +
    text(780, 134, "≤ p(|x|)·|Σ| calls!", green, "", "15px") +
    text(
      460,
      214,
      "Theorem 4.1.2:  L_A ∈ NPC ∩ DTIME(T(n))  ⇒  Constructive A ∈ DTIME(r(n)·T(s(n)))  (P=NP ⇒ NPO ∈ P)",
      purple,
      "",
      "16px",
    )
  );
}

function tsp2Svg() {
  // Left: MST T + DFS walk; Right: triangle shortcut
  const pts = [
    [135, 68, "1"],
    [255, 52, "2"],
    [255, 168, "3"],
    [135, 168, "4"],
  ];
  return (
    box(215, 116, 360, 186, "#ffffff", "#d5c9f5", 14) +
    text(215, 38, "1. MST T  +  DFS preorder walk", purple, "", "16px") +
    line("135 68 L 255 52", purple, 4) +
    line("135 68 L 135 168", purple, 4) +
    line("135 168 L 255 168", purple, 4) +
    // DFS shortcut dashed edges
    line("255 52 L 135 168", green, 2.5) +
    `<path d="M 255 168 Q 315 110 255 52" fill="none" stroke="${green}" stroke-width="2.5" stroke-dasharray="5 4"/>` +
    pts
      .map(
        ([x, y, l]) =>
          circle(x, y, 20, lilac, purple) + text(x, y, l, purple, "", "17px"),
      )
      .join("") +
    text(
      215,
      198,
      "c(T) < OPT  ⇒  c(DFS walk W) = 2·c(T) < 2·OPT",
      green,
      "",
      "13.5px",
    ) +
    // Right: Triangle inequality shortcut
    box(665, 116, 410, 186, "#faf9fd", "#d5d0e4", 14) +
    text(
      665,
      38,
      "2. Shortcut repeated vertices (Δ-inequality)",
      green,
      "",
      "16px",
    ) +
    line("545 152 L 665 82", purple, 3) +
    line("665 82 L 785 152", purple, 3) +
    line("545 152 L 785 152", green, 4) +
    circle(545, 152, 20, "#ffffff", purple) +
    text(545, 152, "l", purple, "", "18px") +
    circle(665, 82, 20, lilac, purple) +
    text(665, 82, "o", purple, "", "18px") +
    circle(785, 152, 20, "#ffffff", purple) +
    text(785, 152, "r", purple, "", "18px") +
    text(
      665,
      184,
      "c(l, r)  ≤  c(l, o) + c(o, r)   ⇒   c(Tour) ≤ 2·OPT",
      green,
      "",
      "15px",
    )
  );
}

function christofidesSvg() {
  // Hexagon of 6 odd vertices v1..v6 showing alternating matchings M1 (purple) and M2 (green)
  const cx = 235,
    cy = 106,
    r = 64;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), `v${i + 1}`];
  });
  let out = box(235, 122, 390, 212, "#ffffff", "#d5c9f5", 14);
  for (let i = 0; i < 6; i++) {
    const [x1, y1] = pts[i],
      [x2, y2] = pts[(i + 1) % 6];
    const isM1 = i % 2 === 0;
    out += line(`${x1} ${y1} L ${x2} ${y2}`, isM1 ? purple : green, 4);
  }
  pts.forEach(([x, y, lbl]) => {
    out +=
      circle(x, y, 17, "#ffffff", ink) + text(x, y, lbl, ink, "", "13.5px");
  });
  out += text(235, 206, "M₁ (purple) + M₂ (green) ≤ c(H*)", ink, "", "14px");

  // Right: 3-step Christofides calculation
  out +=
    box(665, 122, 410, 212, "#faf9fd", "#d5d0e4", 14) +
    text(665, 48, "Christofides 3/2-Approximation", purple, "", "18px") +
    text(665, 86, "1. MST T:   c(T) ≤ c(H*)", ink, "", "16px") +
    text(665, 118, "2. Min matching M on odd vertices S:", ink, "", "15.5px") +
    text(665, 146, "c(M) ≤ min(M₁, M₂) ≤ ½ c(H*)", green, "", "16.5px") +
    text(
      665,
      180,
      "3. Euler tour on T ∪ M  →  shortcut H:",
      ink,
      "",
      "15.5px",
    ) +
    text(665, 208, "c(H) ≤ c(T) + c(M) ≤ (3/2) · c(H*)", purple, "", "17.5px");
  return out;
}

function ampCurveSvg() {
  // Exponential decay of error (1 - 4*eps^2)^(t/2) for eps = 0.2 -> base 0.84
  const bars = [
    ["t = 1", 0.3, "30%"],
    ["t = 5", 0.16, "16%"],
    ["t = 15", 0.05, "5%"],
    ["t = 35", 0.01, "1%"],
    ["t = 100", 0.0004, "0.04%"],
  ];
  let out =
    text(
      460,
      28,
      "Majority Vote A_t  (error ≤ (1 − 4ε²)^(t/2),  example ε = 0.2)",
      purple,
      "",
      "17px",
    ) + line("90 198 L 830 198", ink, 2.2);
  bars.forEach(([lbl, val, pct], idx) => {
    const x = 165 + idx * 148;
    const h = Math.max(8, Math.round((val / 0.3) * 130));
    const y = 198 - h / 2;
    const ok = idx >= 3;
    out +=
      box(x, y, 86, h, ok ? mint : lilac, ok ? green : purple, 8) +
      text(x, 198 - h - 14, pct, ok ? green : purple, "", "16px") +
      text(x, 222, lbl, ink, "", "16px");
  });
  return out;
}

function monteIntegralSvg() {
  const dots = [
    [145, 168, true],
    [182, 128, true],
    [215, 78, false],
    [255, 148, true],
    [290, 96, true],
    [325, 58, false],
    [360, 126, true],
    [392, 74, false],
    [422, 152, true],
    [455, 108, true],
    [486, 62, false],
    [166, 72, false],
  ];
  let out =
    // Rectangle [a, b] x [0, c]
    box(318, 124, 396, 156, "#ffffff", "#b8b2ca", 6) +
    // Shaded area under curve f(x)
    `<path d="M 120 202 L 120 144 C 200 68, 310 158, 415 84 C 460 56, 495 82, 516 108 L 516 202 Z" fill="#e5f7f0" stroke="${green}" stroke-width="3"/>` +
    text(94, 48, "c", ink, "", "18px") +
    text(94, 202, "0", ink, "", "18px") +
    text(120, 224, "a", ink, "", "18px") +
    text(516, 224, "b", ink, "", "18px") +
    text(305, 86, "f(x)", green, "", "18px");
  dots.forEach(([x, y, hit]) => {
    out += circle(x, y, 6, hit ? green : purple, "#ffffff");
  });
  // Formula panel on right
  out +=
    box(715, 124, 326, 168, "#faf9fd", "#d5c9f5", 14) +
    text(715, 68, "Monte Carlo Integral", purple, "", "18px") +
    text(715, 104, "I  ≈  (k / n) · c · (b − a)", green, "", "19px") +
    text(715, 142, "If  n ≥ ⌈1 / (4 ε² δ)⌉ :", ink, "", "16px") +
    text(715, 174, "Pr[ |I − ∫f| < ε ]  ≥  1 − δ", purple, "", "16.5px");
  return out;
}

function montePiSvg() {
  const dots = [
    [168, 178, true],
    [205, 132, true],
    [248, 166, true],
    [275, 92, true],
    [192, 82, true],
    [306, 142, true],
    [332, 66, false],
    [304, 58, false],
    [336, 98, false],
    [232, 106, true],
    [162, 126, true],
  ];
  let out =
    // Unit square [0,1]^2 (x: 135..355, y: 38..218 -> 180x180 square!)
    `<rect x="155" y="38" width="180" height="180" rx="6" fill="#ffffff" stroke="#b8b2ca" stroke-width="2.2"/>` +
    // Quarter circle centered at bottom-left (155, 218), radius 180
    `<path d="M 155 218 L 155 38 A 180 180 0 0 1 335 218 Z" fill="#e5f7f0" stroke="${green}" stroke-width="3"/>` +
    text(136, 40, "1", ink, "", "16px") +
    text(136, 218, "0", ink, "", "16px") +
    text(335, 236, "1", ink, "", "16px") +
    text(225, 152, "x² + y² ≤ 1", green, "", "16px");
  dots.forEach(([x, y, hit]) => {
    out += circle(x, y, 6, hit ? green : purple, "#ffffff");
  });
  out +=
    box(642, 128, 466, 180, "#faf9fd", "#d5c9f5", 14) +
    text(642, 64, "Monte Carlo Estimation of π", purple, "", "19px") +
    text(
      642,
      98,
      "1. Sample n points (x, y) ∈ [0, 1]² uniformly",
      ink,
      "",
      "15.5px",
    ) +
    text(
      642,
      126,
      "2. Count k hits with x² + y² ≤ 1   (area = π / 4)",
      ink,
      "",
      "15.5px",
    ) +
    text(642, 160, "Estimate:   π  ≈  4 · k / n", green, "", "21px") +
    text(
      642,
      194,
      "10× better accuracy (ε/10) needs 100× more samples!",
      purple,
      "",
      "15px",
    );
  return out;
}

function rsaZkSvg() {
  return (
    box(148, 122, 234, 178, lilac, purple, 14) +
    text(148, 60, "Prover A", purple, "", "20px") +
    text(148, 94, "Randomly permutes", ink, "", "15px") +
    text(148, 118, "3-coloring b₁…bₙ", ink, "", "15px") +
    text(148, 150, "yᵢ = Pᵢ(3xᵢ + bᵢ)", purple, "", "16px") +
    text(148, 182, "sends (Pᵢ, yᵢ) ∀i", ink, "", "14.5px") +
    // Arrows A <-> B
    line("268 78 L 620 78 m -10 -7 l 10 7 l -10 7", purple, 2.8) +
    text(
      444,
      60,
      "1. Commit: send (Pᵢ, yᵢ) for all vertices",
      purple,
      "",
      "15px",
    ) +
    line("620 124 L 268 124 m 10 -7 l -10 7 l 10 7", green, 2.8) +
    text(
      444,
      108,
      "2. Challenge: pick random edge (i, j) ∈ E",
      green,
      "",
      "15px",
    ) +
    line("268 170 L 620 170 m -10 -7 l 10 7 l -10 7", purple, 2.8) +
    text(
      444,
      154,
      "3. Reveal ONLY keys Sᵢ, Sⱼ  →  check bᵢ ≠ bⱼ",
      purple,
      "",
      "15px",
    ) +
    box(740, 122, 236, 178, mint, green, 14) +
    text(740, 60, "Verifier B", green, "", "20px") +
    text(740, 96, "Computes", ink, "", "15px") +
    text(740, 122, "bᵢ = Sᵢ(yᵢ) mod 3", green, "", "15.5px") +
    text(740, 148, "bⱼ = Sⱼ(yⱼ) mod 3", green, "", "15.5px") +
    text(740, 182, "Learns ONLY bᵢ ≠ bⱼ!", green, "", "15px") +
    text(
      460,
      238,
      "After k·|E| rounds:  Pr[cheating A fools B]  ≤  (1 − 1/|E|)^(k|E|)  ≤  e⁻ᵏ   (Zero-Knowledge!)",
      ink,
      "",
      "16px",
    )
  );
}

function recHierarchySvg() {
  return (
    box(460, 126, 860, 224, "#faf9fd", "#d3cde3", 18) +
    text(
      200,
      40,
      "All functions  f : ℕⁿ → ℕ   (uncountable)",
      ink,
      "",
      "16px",
    ) +
    box(482, 138, 720, 168, "#ffffff", "#b8addb", 16) +
    text(
      285,
      76,
      "Partial Recursive  ≡  Turing-Computable  (countable)",
      purple,
      "",
      "16px",
    ) +
    box(506, 150, 560, 114, lilac, purple, 14) +
    text(
      395,
      114,
      "Recursive  (total, regular μ)   —   Ackermann",
      purple,
      "",
      "16px",
    ) +
    box(548, 168, 376, 56, mint, green, 12) +
    text(
      548,
      168,
      "Primitive Recursive (0, s, Iₘⁿ, comp, prim. rec.)",
      green,
      "",
      "15px",
    )
  );
}

// =========================================================================
// CHAPTER 5: NPO, APPROXIMATIONS, PROBABILITY & RECURSION (7 lessons)
// =========================================================================
const approxLessons = [
  lesson(
    "NP-Optimization",
    ["NPO Definition", "Opt vs Decision"],
    [
      [
        s6(13),
        "NP-Optimization Problems (NPO)",
        "Formalizing optimization problems like TSP or 0/1 Knapsack inside the NP framework.",
        table(
          "Part|Requirement|Example: TSP",
          "Goal|min or max|min (shortest tour)",
          "Relation R|Poly-bounded &#124;y&#124; ≤ p(&#124;x&#124;), R ∈ P|y = HamCycle of Kₙ",
          "Measure m|m : Σ* × Σ* → ℕ in poly time|Weight of tour y",
        ),
        "Every NPO problem has THREE versions: (1) Constructive (build optimal y), (2) Value (output optimal number m*(x)), and (3) Decision (L_A = {x#k | ∃y: m(x,y) ≤ k}, which is ALWAYS in NP!).",
      ],
    ],
    [
      [
        s6(17),
        "Theorem 4.1.2 · Decision vs. Construction",
        "If an NP-complete decision version L_A is solvable in time T(n), we can CONSTRUCT optimal solutions too!",
        npoFlowSvg,
        "Step 1: binary search [0, 2^(q'(|x|))] finds the exact optimum K_x in O(q'(|x|)) calls to L_A. Step 2: since L' = {x#k#z | ∃y=zy': m(x,y)≤k} ∈ NP and L_A ∈ NPC, reduce L' ≤ₚ L_A to extend optimal y_x one symbol at a time!",
      ],
      [
        s6(21),
        "Corollaries for P = NP and Value Version",
        "Why solving decision problems in P would immediately solve EVERY NPO construction problem in P!",
        thmCard(
          "Self-Reducibility Corollary",
          "P = NP   ⇒   Constructive version of EVERY A ∈ NPO is in P",
          "Even without L_A ∈ NPC, binary search alone always reduces the Value problem to Decision: L_A ∈ DTIME(T(n)) ⇒ Value(A) ∈ DTIME(r(n)·T(s(n))).",
          "green",
        ),
        "Remark (slidy 06, p. 17): it is actually UNKNOWN whether Theorem 4.1.2 (decision → construction) still holds if we drop the assumption that L_A is NP-complete!",
      ],
    ],
  ),

  lesson(
    "Approximability & Δ-TSP",
    ["Tiers & TSP", "2-Approx Δ-TSP", "3/2-Approx Δ-TSP"],
    [
      [
        s7(3),
        "α-Approximability & the Three NPO Tiers",
        "Trade exactness for polynomial time: guarantee a feasible solution within factor α > 1 of OPT.",
        table(
          "Tier|Definition (min: m(x,M(x)) ≤ α·m*(x); max: m*(x) ≤ α·m(x,M(x)))|Examples (if P ≠ NP)",
          "Well-approximable (PTAS)|α-approximable for EVERY α > 1 (α → 1)|0/1 Knapsack (FPTAS!)",
          "Constant-approximable only|α-approximable for some α, NOT all α > 1|Δ-TSP (3/2), Bin Packing (3/2)",
          "Inapproximable|NOT α-approximable for ANY constant α > 1|General TSP, Max-Clique, Longest Path",
        ),
        "Existence Theorem (slidy 06, p. 24): if P ≠ NP, all three tiers are non-empty — even on the same Hamiltonian-cycle relation R using objective values (|x| vs |x|−1), (2 vs 1), and (|x| vs 1)!",
      ],
      [
        s7(5),
        "Theorem · General TSP Is Inapproximable",
        "If P ≠ NP, NO polynomial algorithm can α-approximate general TSP for ANY constant α > 1!",
        thmCard(
          "Gap Reduction: HK ≤ₚ α-Approx TSP",
          "c(i, j) = 1  if (i, j) ∈ E,     c(i, j) = α|V| + 1  if (i, j) ∉ E",
          "If G has a HamCycle: OPT = |V|, so α-approx M outputs cost ≤ α|V|.  If G has NO HamCycle: every tour uses ≥ 1 non-edge, so cost ≥ α|V| + 1!  Thus M decides HK ∈ NPC in P!",
        ),
        "Notice how clean that gap proof is: an arbitrarily huge penalty α|V| + 1 on missing edges separates YES and NO instances by factor > α, turning ANY α-approximation into an exact decider for HK!",
      ],
    ],
    [
      [
        s7(6),
        "2-Approximation for Metric Δ-TSP",
        "When edge weights obey the triangle inequality c(u, w) ≤ c(u, v) + c(v, w), TSP becomes approximable!",
        tsp2Svg,
        "Algorithm A-ΔTSP: (1) find Minimum Spanning Tree T (Prim/Kruskal); (2) DFS preorder walk W traverses every edge of T twice, so c(W) = 2c(T) < 2·OPT; (3) shortcutting repeated vertices never increases cost by Δ-inequality → Tour < 2·OPT!",
      ],
    ],
    [
      [
        s7(8),
        "Christofides 3/2-Approximation for Δ-TSP",
        "Beat factor 2 by repairing ONLY the odd-degree vertices of the MST instead of doubling every edge!",
        christofidesSvg,
        "Find MST T, let S be its even-sized set of odd-degree vertices, compute min-weight perfect matching M on S, take an Euler tour on T ∪ M, and shortcut! Along OPT H*, alternating pairs form two matchings M₁, M₂ with c(M₁)+c(M₂) ≤ c(H*), so c(M) ≤ ½c(H*) ⇒ c(H) ≤ 3/2·c(H*)!",
      ],
    ],
  ),

  lesson(
    "Knapsack FPTAS & Strong NPC",
    ["Pseudopoly DP", "Knapsack FPTAS", "Strong NP-Hard"],
    [
      [
        s7(11),
        "Exact DP for 0/1 Knapsack Is Pseudopolynomial",
        "Let W(i, c) = minimum weight to achieve exact profit c using items 1…i (C = ∑ cᵢ).",
        thmCard(
          "Pseudopolynomial Complexity O(n · C)",
          "W(i+1, c) = min( W(i, c),  w_{i+1} + W(i, c − c_{i+1}) )      ⇒      T(x) = O(|x|² · MaxInt(x))",
          "Why NOT polynomial? Binary encoding of n-bit numbers has length |x| = Θ(n²), while MaxInt(x) = 2^Θ(n) = 2^Θ(√|x|) — exponential in input size |x|!",
        ),
        "An algorithm with running time O(p(|x|, MaxInt(x))) is called pseudopolynomial: fast whenever numbers are small (unary), but exponential when numbers are huge (binary)!",
      ],
    ],
    [
      [
        s7(14),
        "Theorem · 0/1 Knapsack Is Well-Approximable (FPTAS)",
        "For ANY 1 < α < 2, round profits down by d = ⌊(α − 1)·c_max / (n + 1)⌋ and run the exact DP!",
        table(
          "Step|Formula|Guarantee",
          "1. Scale profits|c̃ᵢ = ⌊cᵢ / d⌋  (if d = 0, keep c̃ᵢ = cᵢ)|c̃_max ≤ c_max / d ≈ (n + 1)/(α − 1)",
          "2. Run exact DP|Optimal S̃ for scaled profits c̃ᵢ|Time = Θ(n² c̃_max) = O(n³ / (α − 1))  — polynomial!",
          "3. Quality proof|∑_{S*} cᵢ − ∑_{S̃} cᵢ ≤ n·d ≤ (α − 1)·∑_{S̃} cᵢ|∑_{S*} cᵢ ≤ α · ∑_{S̃} cᵢ   ∀ α > 1!",
        ),
        "Because every item loses at most d in rounding, n items lose at most n·d ≤ (α − 1) c_max ≤ (α − 1) ∑_{S̃} cᵢ. Thus 0/1 Knapsack has a Fully Polynomial-Time Approximation Scheme (FPTAS)!",
      ],
    ],
    [
      [
        s7(16),
        "Strong NP-Hardness Rules Out Pseudopoly DP",
        "Problem U is strongly NP-hard if restricting inputs to MaxInt(x) ≤ p(|x|) stays NP-hard.",
        thmCard(
          "No Pseudopolynomial Algorithm for Strongly NP-Hard Problems",
          "If P ≠ NP and U is strongly NP-hard  ⇒  U has NO pseudopolynomial algorithm!",
          "Proof: if U had an O(p(|x|, MaxInt(x))) algorithm, then on any poly h-restriction (MaxInt ≤ h(|x|)) it would run in true polynomial time O(p(|x|, h(|x|))) — contradicting NP-hardness!",
          "green",
        ),
        "Example (slidy 07, p. 17): TSP is strongly NP-hard! The reduction HK ≤ₚ TSP uses edge weights strictly in {1, 2} (MaxInt = 2 = O(1)), so TSP remains NP-hard even with tiny constant weights!",
      ],
    ],
  ),

  lesson(
    "BPP & Error Amplification",
    ["Probabilistic TM", "Amplification", "Adleman & BPP"],
    [
      [
        s7(19),
        "Probabilistic Algorithms & Two-Sided Error",
        "A probabilistic TM uses brand() ∈ {0, 1} (fair coin flips); a run with ℓ flips has probability 2⁻ℓ.",
        table(
          "Concept|Definition",
          "Error ε < 1/2|x ∈ L ⇒ Pr[reject] ≤ ε;   x ∉ L ⇒ Pr[accept] ≤ ε   (equiv. Pr[correct] ≥ 1/2 + ε')",
          "Monte Carlo|Always fast (time T(n)); small probability of wrong answer (e.g. Miller–Rabin, BPP)",
          "Las Vegas|Always 100% correct answer; random running time (fast in expectation)",
          "Class BPP|Languages accepted by a poly-time PTM with two-sided error ε < 1/2",
        ),
        "The magic of BPP: ANY constant error ε < 1/2 (say 49%) is just as powerful as error 10⁻¹⁰⁰ — thanks to the Error Amplification Theorem!",
      ],
    ],
    [
      [
        s7(21),
        "Error Amplification Theorem (Veta o vylepšovaní)",
        "Run A independently t times and output the majority answer (algorithm A_t)!",
        ampCurveSvg,
        "Exact binomial bound (slidy 07, p. 22): if Pr[A(x) correct] ≥ 1/2 + ε, then Pr[A_t wrong] < (1 − 4ε²)^(t/2). Choosing constant t = ⌈2 ln(δ) / ln(1 − 4ε²)⌉ shrinks error to ANY δ > 0 in O(T(n)) time!",
      ],
    ],
    [
      [
        s8(4),
        "Adleman's Theorem · One Good Random String",
        "For any L ∈ BPP and every input length n, there exists ONE fixed bitstring bⁿ that NEVER errs on {0,1}ⁿ!",
        thmCard(
          "Existence of Universal Coin String bⁿ (BPP ⊆ P/poly)",
          "Total bad coin strings across all 2ⁿ inputs  <  2ⁿ · 2^{p(n)} · (1/2)^{n + 3/2}  <  2^{p(n)}",
          "Step 1: amplify error to 1/7, then repeat 2n+1 times → error per word < (1/2)^(n+3/2).  Step 2: pad every run to p(n) coin flips.  Step 3: by union bound, at least one bⁿ ∈ {0,1}^{p(n)} works for ALL x ∈ {0,1}ⁿ!",
        ),
        "Watch the subtlety: bⁿ is guaranteed to EXIST, giving a small polynomial-size circuit for every n — but finding bⁿ deterministically isn't known to be in P!",
      ],
      [
        s8(7),
        "Where Does BPP Sit Among Complexity Classes?",
        "Connecting randomized polynomial time to deterministic time and space.",
        thmCard(
          "BPP Inclusion Theorem",
          "P  ⊆  BPP  ⊆  PSPACE",
          "P ⊆ BPP is trivial (0 random bits).  BPP ⊆ PSPACE: deterministically loop over all Bⁿ ∈ {0,1}^{p(n)} in poly space, simulate M(x, Bⁿ), tally Pr[accept], and check ≥ 1 − ε!",
          "green",
        ),
        "Open questions (slidy 08, p. 7): we know P ⊆ NP ⊆ PSPACE and P ⊆ BPP ⊆ PSPACE, but the relation between NP and BPP, and whether P = BPP (widely conjectured YES via pseudorandomness!), remain open.",
      ],
    ],
  ),

  lesson(
    "Monte Carlo: Integrals & π",
    ["Definite Integral", "Estimating π"],
    [
      [
        s8(8),
        "Monte Carlo Integration & Error Bound",
        "Estimate ∫ₐᵇ f(x) dx (0 ≤ f(x) ≤ c) by throwing n uniform darts into rectangle [a, b] × [0, c]!",
        monteIntegralSvg,
        "Each dart (x, y) lands under f(x) with probability p = (∫ₐᵇ f(x) dx) / (c(b − a)). Setting integral ← (k/n)·c(b − a), Chebyshev's inequality guarantees Pr[|integral − ∫f| < ε] ≥ 1 − δ whenever n ≥ ⌈1 / (4ε²δ)⌉!",
      ],
    ],
    [
      [
        s8(9),
        "Monte Carlo Estimation of π",
        "Special case: f(x) = √(1 − x²) on [0, 1] × [0, 1] has area π / 4!",
        montePiSvg,
        "Throw n uniform points (x, y) ∈ [0, 1]² and count k hits satisfying x² + y² ≤ 1. Return 4k / n! Because sample size scales as O(1 / (ε²δ)), Monte Carlo converges as O(1/√n) — slow in 1D, but independent of dimension in high-D integrals!",
      ],
    ],
  ),

  lesson(
    "Primes, RSA & Zero-Knowledge",
    ["Miller–Rabin", "RSA System", "Zero-Knowledge"],
    [
      [
        s8(10),
        "Miller–Rabin Primality Test & Generating Primes",
        "Write odd b − 1 = 2ᵗ · u. Test r random bases a ∈ {1, …, b − 1} for Fermat or square-root witnesses!",
        table(
          "Property|Guarantee",
          "One-sided error|If b is PRIME → ALWAYS outputs 'probably prime'.  If COMPOSITE → caught w.p. ≥ 1/2 per round!",
          "After r rounds|False-prime probability ≤ (1/2)ʳ  (for r = 50: error ≤ 10⁻¹⁵ in O(r·m³) time!)",
          "Generating 100-digit primes|By Prime Number Theorem (#primes ≤ n ~ n / ln n), test ~ln(10¹⁰⁰) ≈ 230 random odd candidates!",
        ),
        "Miller–Rabin checks two conditions for each random a: (1) no x ∈ {a^u, a^{2u}, …, a^{(b-1)/2}} has x² ≡ 1 (mod b) with x ≢ ±1 (nontrivial square root of 1), and (2) Fermat test a^{b-1} ≡ 1 (mod b).",
      ],
    ],
    [
      [
        s8(13),
        "RSA Public-Key Cryptosystem (1977)",
        "Generate random 100-digit primes p, q via Miller–Rabin; publish n = pq, keep p, q secret!",
        table(
          "Step|Formula|Visibility",
          "1. Modulus|n = pq,  φ(n) = (p−1)(q−1)|p, q, φ(n) SECRET · n PUBLIC",
          "2. Keys|Odd e ⊥ φ(n);  d = e⁻¹ mod φ(n)|e PUBLIC · d SECRET",
          "3. Cipher|P_U(M) = Mᵉ mod n,  S_U(M) = Mᵈ mod n|S_U(P_U(M)) = M = P_U(S_U(M))",
          "4. Sign|Send (M, S_U(M)); check M =? P_U(S_U(M))|Unforgeable without d!",
        ),
        "Fast modular exponentiation computes Mᵉ mod n in O(log e) multiplications. Breaking RSA reduces to finding d from (e, n), for which no algorithm faster than factoring n → p, q is known!",
      ],
    ],
    [
      [
        s8(16),
        "Zero-Knowledge Proof of 3-Coloring (via RSA)",
        "Prover A convinces Verifier B that graph G is 3-colorable WITHOUT revealing a single bit of the coloring!",
        rsaZkSvg,
        "In each round, A randomly re-permutes colors {0,1,2} and encrypts each vertex color with a fresh RSA key Pᵢ and random padding 3xᵢ. B challenges ONE edge (i, j) and checks bᵢ ≠ bⱼ. A cheater fails ≥ 1/|E| per round → caught w.p. ≥ 1 − e⁻ᵏ after k|E| rounds!",
      ],
    ],
  ),

  lesson(
    "Recursive Functions & Church",
    ["PrR & μ-Operator", "Equiv. with TMs", "Main Theorem"],
    [
      [
        s10(14),
        "Primitive Recursive, Recursive & Partial Recursive",
        "An axiomatic, machine-free construction of computable functions f : ℕⁿ → ℕ!",
        table(
          "Class|Building blocks & closure operations|Always total?",
          "Primitive Recursive (PrR)|Base: 0, s(x)=x+1, projections Iₘⁿ  +  Composition  +  Primitive Recursion|YES (always halts!)",
          "Recursive|PrR operations  +  Regular Minimization μy(g(y, x̄) = 0) (total!)|YES (total computable)",
          "Partial Recursive|PrR operations  +  Unrestricted Minimization μy(g(y, x̄) = 0)|NO (may loop forever)",
        ),
        "Primitive recursion captures bounded 'for' loops (+, ·, yˣ, sg, ∸, bounded sums/products, prime functions p(x), ex(x,y), and bounded minimization!). Unrestricted μy captures unbounded 'while' loops!",
      ],
    ],
    [
      [
        s10(28),
        "Equivalence with Turing Machines (Kleene Normal Form)",
        "A function f : ℕⁿ → ℕ is Turing-computable IF AND ONLY IF it is partial recursive!",
        thmCard(
          "Universal Function & Single-Minimization Theorem",
          "T_un(y, x₁,…,xₙ)  =  tobs( μx ( tvp(x, y, x₁,…,xₙ) = 0 ) )",
          "Encode TM configs & computations as Gödel numbers (2^{c₀}·3^{c₁}·…·pₜ^{cₜ}). Checking a valid halting run tvp(x, y, x̄) is PRIMITIVE RECURSIVE — so ONE single minimization μx suffices for ANY partial recursive function!",
        ),
        "Corollaries (slidy 10, p. 30): (1) Every partial recursive function can be built with AT MOST ONE minimization! (2) Every total partial recursive function is recursive (since tvp is PrR and μx always terminates → regular minimization)!",
      ],
    ],
    [
      [
        s10(31),
        "Main Theorem on Recursive Functions & Church's Thesis",
        "Diagonalization strictly separates every layer of the computability hierarchy!",
        recHierarchySvg,
        "Main Theorem: (a) ∃ partial recursive H(j) = fⱼ(j)+1 not extendable to any total recursive function; (b) ∃ non-computable functions (uncountable vs countable); (c) ∃ recursive function not primitive recursive (Ackermann / diagonalization). Church's Thesis: intuitively computable ≡ (partial) recursive ≡ Turing-computable!",
      ],
    ],
  ),
];
