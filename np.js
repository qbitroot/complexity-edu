const s5 = (p) => ["slidy_5_tlac.pdf", "NP-completeness", p];
const s6 = (p) => ["slidy_6_tlac.pdf", "More NPC & NPO", p];
const s9 = (p) => ["slidy_09.pdf", "PSPACE, NL & EXPSPACE", p];
const s10 = (p) => ["10_spolu_tlac.pdf", "P vs NP & Recursion", p];
const sk = (p) => ["VZaV_skripta_dec2025.pdf", "VZaV lecture notes", p + 5];

// --- Custom SVG diagrams for P, NP & Reductions ---

function npVennSvg() {
  return (
    // Left: P != NP world
    box(235, 130, 405, 224, "#faf9fd", "#d5d0e4", 16) +
    text(235, 38, "If  P ≠ NP   (Ladner's world)", purple, "", "17px") +
    `<ellipse cx="235" cy="144" rx="176" ry="82" fill="#f3eeff" stroke="${purple}" stroke-width="2.2"/>` +
    text(110, 92, "NP", purple, "", "19px") +
    `<ellipse cx="162" cy="166" rx="82" ry="44" fill="${mint}" stroke="${green}" stroke-width="2.2"/>` +
    text(162, 166, "P", green, "", "22px") +
    `<ellipse cx="322" cy="128" rx="74" ry="42" fill="#ffe8d6" stroke="#c85a17" stroke-width="2.2"/>` +
    text(322, 128, "NPC", "#b44606", "", "20px") +
    text(266, 198, "NPI (Ladner)", "#5d4b8c", "", "15px") +
    // Right: P = NP world
    box(690, 130, 390, 224, "#faf9fd", "#d5d0e4", 16) +
    text(690, 38, "If  ∃ L ∈ NPC ∩ P", green, "", "17px") +
    `<ellipse cx="690" cy="144" rx="146" ry="68" fill="${mint}" stroke="${green}" stroke-width="2.6"/>` +
    text(690, 128, "P  =  NP  =  NPC*", green, "", "22px") +
    text(690, 166, "(except ∅ and Σ*)", ink, "", "15px")
  );
}

function reductionPipeSvg() {
  return (
    box(118, 115, 168, 72, lilac, purple, 12) +
    text(118, 101, "Input x", purple, "", "20px") +
    text(118, 130, "x ∈? L", ink, "", "16px") +
    line("204 115 L 266 115 m -10 -7 l 10 7 l -10 7", ink, 2.8) +
    box(378, 115, 220, 88, "#ffffff", purple, 12) +
    text(378, 95, "Poly reduction M", purple, "", "19px") +
    text(378, 122, "y = M(x)", ink, "", "17px") +
    text(378, 145, "time p(|x|)", green, "", "14.5px") +
    line("490 115 L 552 115 m -10 -7 l 10 7 l -10 7", ink, 2.8) +
    box(682, 115, 256, 88, mint, green, 12) +
    text(682, 95, "Decider for L'", green, "", "19px") +
    text(682, 122, "y ∈? L'  (time q(|y|))", ink, "", "16px") +
    text(682, 145, "YES ⇔ x ∈ L", green, "", "15.5px") +
    text(
      460,
      212,
      "Total time:  p(|x|) + q(p(|x|)) = poly(|x|)   ⇒   L ≤ₚ L' and L' ∈ P  ⇒  L ∈ P",
      purple,
      "",
      "17px",
    )
  );
}

function tableauSvg() {
  const rows = [
    ["t = 0", "q₁", "w₁", "w₂", "…", "wₙ", "⊔", "⊔"],
    ["t = 1", "…", "q'", "a'", "…", "…", "⊔", "⊔"],
    ["⋮", "⋮", "⋮", "⋮", "⋮", "⋮", "⋮", "⋮"],
    ["t = p(n)", "…", "…", "q_acc", "…", "…", "…", "…"],
  ];
  let out = text(
    460,
    26,
    "p(n) × p(n) Computation Tableau  →  Boolean Variables C[i,j,t], H[i,t], S[k,t]",
    purple,
    "",
    "16px",
  );
  const startX = 166,
    dx = 96;
  rows.forEach((r, ri) => {
    const y = 66 + ri * 46;
    out += text(82, y, r[0], purple, "", "15px");
    for (let ci = 1; ci < r.length; ci++) {
      const x = startX + (ci - 1) * dx;
      const hi =
        (ri === 0 && ci === 1) ||
        (ri === 1 && ci === 2) ||
        (ri === 3 && ci === 3);
      const isAcc = ri === 3 && ci === 3;
      out +=
        box(
          x,
          y,
          88,
          36,
          isAcc ? mint : hi ? lilac : "#ffffff",
          isAcc ? green : hi ? purple : "#d4cfe3",
          7,
        ) + text(x, y, r[ci], isAcc ? green : hi ? purple : ink, "", "16px");
    }
  });
  out += text(
    460,
    240,
    "BF_w = A(start) ∧ B(1 head) ∧ C(1 state) ∧ D(1 sym) ∧ E(frame) ∧ F(δ-step) ∧ G(accept)",
    green,
    "",
    "15px",
  );
  return out;
}

function cnfTo3SatSvg() {
  return (
    box(460, 48, 620, 48, lilac, purple, 10) +
    text(
      460,
      48,
      "Long clause:   ( x₁  ∨  x₂  ∨  x₃  ∨  x₄  ∨  x₅ )",
      purple,
      "",
      "20px",
    ) +
    line("460 76 L 460 112 m -8 -9 l 8 9 l 8 -9", ink, 2.6) +
    text(615, 94, "introduce helpers y₁, y₂", green, "", "15px") +
    box(172, 152, 244, 56, "#ffffff", purple, 10) +
    text(172, 152, "( x₁ ∨ x₂ ∨ y₁ )", purple, "", "19px") +
    text(315, 152, "∧", ink, "", "22px") +
    box(460, 152, 248, 56, mint, green, 10) +
    text(460, 152, "( ¬y₁ ∨ x₃ ∨ y₂ )", green, "", "19px") +
    text(605, 152, "∧", ink, "", "22px") +
    box(748, 152, 244, 56, "#ffffff", purple, 10) +
    text(748, 152, "( ¬y₂ ∨ x₄ ∨ x₅ )", purple, "", "19px") +
    text(
      460,
      222,
      "Original satisfied ⇔ some xᵢ = 1 ⇔ chain of y's splits cleanly (y=0 before xᵢ, y=1 after)!",
      ink,
      "",
      "16.5px",
    )
  );
}

function cliqueReduceSvg() {
  // F = (x1 v x2) ^ (¬x1 v x2) ^ (x1 v ¬x2)
  const cols = [
    {
      x: 185,
      title: "Clause F₁",
      nodes: [
        [185, 95, "x₁", true],
        [185, 178, "x₂", false],
      ],
    },
    {
      x: 460,
      title: "Clause F₂",
      nodes: [
        [460, 95, "¬x₁", false],
        [460, 178, "x₂", true],
      ],
    },
    {
      x: 735,
      title: "Clause F₃",
      nodes: [
        [735, 95, "x₁", true],
        [735, 178, "¬x₂", false],
      ],
    },
  ];
  let out = text(
    460,
    22,
    "F = (x₁ ∨ x₂) ∧ (¬x₁ ∨ x₂) ∧ (x₁ ∨ ¬x₂)   →   3-Clique for x₁ = 1, x₂ = 1",
    purple,
    "",
    "16px",
  );
  // Non-clique legal edges (light gray)
  const grayEdges = [
    [185, 178, 460, 95],
    [185, 178, 460, 178],
    [185, 178, 735, 95],
    [460, 95, 735, 178],
  ];
  grayEdges.forEach(([x1, y1, x2, y2]) => {
    out += line(`${x1} ${y1} L ${x2} ${y2}`, "#d2cde0", 2);
  });
  // Highlighted 3-clique: [1,x1] - [2,x2] - [3,x1]
  out +=
    line("185 95 L 460 178", green, 4) +
    line("460 178 L 735 95", green, 4) +
    `<path d="M 185 95 Q 460 44 735 95" fill="none" stroke="${green}" stroke-width="4"/>`;
  cols.forEach((c) => {
    out += text(c.x, 54, c.title, purple, "", "15px");
    c.nodes.forEach(([x, y, lbl, on]) => {
      out +=
        circle(x, y, 26, on ? mint : "#ffffff", on ? green : "#a7a1b8") +
        text(x, y, lbl, on ? green : ink, "", "18px");
    });
  });
  out += text(
    460,
    234,
    "Edges connect DIFFERENT clauses with NON-contradictory literals (no edge x₁ — ¬x₁ or x₂ — ¬x₂)",
    ink,
    "",
    "15.5px",
  );
  return out;
}

function hkGadgetSvg() {
  return (
    // 4-node edge gadget A-B-C-D
    box(255, 126, 360, 184, "#ffffff", "#d5c9f5", 14) +
    text(255, 52, "Edge gadget for e = (vᵢ, vⱼ)", purple, "", "16px") +
    line("165 98 L 345 98", purple, 2.5) +
    line("165 168 L 345 168", purple, 2.5) +
    line("165 98 L 165 168", green, 3) +
    line("345 98 L 345 168", green, 3) +
    circle(165, 98, 22, lilac, purple) +
    text(165, 98, "A", purple, "", "18px") +
    circle(345, 98, 22, lilac, purple) +
    text(345, 98, "B", purple, "", "18px") +
    circle(165, 168, 22, mint, green) +
    text(165, 168, "D", green, "", "18px") +
    circle(345, 168, 22, mint, green) +
    text(345, 168, "C", green, "", "18px") +
    text(
      255,
      200,
      "A=[vᵢ,e,0]  D=[vᵢ,e,1]  ·  B=[vⱼ,e,0]  C=[vⱼ,e,1]",
      ink,
      "",
      "13px",
    ) +
    // Right: 3 valid traversal modes
    box(665, 126, 390, 184, "#faf9fd", "#d5d0e4", 14) +
    text(
      665,
      54,
      "Only 3 ways a HamCycle can visit {A,B,C,D}:",
      purple,
      "",
      "16px",
    ) +
    text(
      665,
      94,
      "1.  A → B → C → D    (only vᵢ is in VC)",
      green,
      "",
      "16px",
    ) +
    text(
      665,
      128,
      "2.  B → A → D → C    (only vⱼ is in VC)",
      green,
      "",
      "16px",
    ) +
    text(
      665,
      162,
      "3.  A → D  and  B → C   (BOTH vᵢ, vⱼ in VC)",
      purple,
      "",
      "16px",
    ) +
    text(
      665,
      196,
      "k selector nodes a₁…aₖ pick exactly k vertices!",
      ink,
      "",
      "14.5px",
    )
  );
}

function subsetSumGridSvg() {
  const headers = ["Item", "x₁", "x₂", "x₃", "F₁", "F₂"];
  const rows = [
    ["h₁¹ (x₁=1)", "1", "0", "0", "1", "0", true],
    ["h₁⁰ (x₁=0)", "1", "0", "0", "0", "1", false],
    ["h₂¹ (x₂=1)", "0", "1", "0", "1", "1", false],
    ["h₂⁰ (x₂=0)", "0", "1", "0", "0", "0", true],
    ["h₃¹ (x₃=1)", "0", "0", "1", "0", "1", true],
    ["f₁¹, f₁²", "0", "0", "0", "1", "0", true],
    ["f₂¹, f₂²", "0", "0", "0", "0", "1", true],
    ["Target W", "1", "1", "1", "3", "3", "target"],
  ];
  const xs = [132, 290, 395, 500, 625, 745];
  let out = "";
  headers.forEach((h, i) => {
    out +=
      box(xs[i], 24, i === 0 ? 184 : 88, 30, lilac, purple, 6) +
      text(xs[i], 24, h, purple, "", "15px");
  });
  rows.forEach((r, ri) => {
    const y = 52 + ri * 26;
    const tag = r[6];
    const bg = tag === "target" ? mint : tag ? "#f3eeff" : "#ffffff";
    const bd = tag === "target" ? green : tag ? purple : "#dfdaef";
    const fg = tag === "target" ? green : tag ? purple : gray;
    for (let i = 0; i < 6; i++) {
      out +=
        box(xs[i], y, i === 0 ? 184 : 88, 23, bg, bd, 5) +
        text(xs[i], y, r[i], fg, "", "13.5px");
    }
  });
  return out;
}

function oracleSvg() {
  return (
    box(235, 118, 390, 186, mint, green, 14) +
    text(235, 54, "Oracle A  (any PSPACE-complete)", green, "", "17px") +
    text(235, 96, "PSPACE ⊆ Pᴬ ⊆ NPᴬ ⊆ NPSPACE", ink, "", "17px") +
    text(235, 128, "= PSPACE  (by Savitch)", green, "", "16px") +
    box(235, 174, 240, 42, "#ffffff", green, 9) +
    text(235, 174, "Pᴬ  =  NPᴬ", green, "", "21px") +
    box(685, 118, 390, 186, lilac, purple, 14) +
    text(685, 54, "Oracle B  (diagonalization)", purple, "", "17px") +
    text(685, 94, "L_B = { 0ⁿ | ∃ x ∈ B, |x| = n } ∈ NPᴮ", ink, "", "15.5px") +
    text(
      685,
      126,
      "Mᵢᴮ(0ⁱ) asks < 2ⁱ queries → flip B!",
      purple,
      "",
      "15.5px",
    ) +
    box(685, 174, 240, 42, "#ffffff", purple, 9) +
    text(685, 174, "Pᴮ  ≠  NPᴮ", purple, "", "21px") +
    text(
      460,
      238,
      "Baker–Gill–Solovay (1975): any proof that relativizes CANNOT settle P =? NP!",
      ink,
      "",
      "16.5px",
    )
  );
}

function ggGraphSvg() {
  // Simple directed geography game graph from slidy_09 p. 9
  const pts = [
    [155, 126, "b (0)", mint, green],
    [350, 62, "1", lilac, purple],
    [350, 190, "2", "#ffffff", "#aba6ba"],
    [555, 62, "3", "#ffffff", "#aba6ba"],
    [555, 190, "4", lilac, purple],
    [740, 126, "5", "#ffe6e6", "#b42318"],
  ];
  const edges = [
    ["190 112 L 316 72", purple, 3.2],
    ["190 140 L 316 180", "#b8b2ca", 2.2],
    ["384 62 L 520 62", "#b8b2ca", 2.2],
    ["378 82 L 526 172", purple, 3.2],
    ["384 190 L 520 190", "#b8b2ca", 2.2],
    ["586 76 L 708 114", "#b8b2ca", 2.2],
    ["586 176 L 708 138", purple, 3.2],
  ];
  return (
    edges.map(([d, c, w]) => line(d, c, w)).join("") +
    pts
      .map(
        ([x, y, lbl, bg, bd]) =>
          circle(x, y, 30, bg, bd) +
          text(x, y, lbl, bd === "#aba6ba" ? ink : bd, "", "17px"),
      )
      .join("") +
    text(
      460,
      238,
      "Players H1 & H2 alternate moving to an unvisited out-neighbor; no move loses!  (PSPACE-complete)",
      purple,
      "",
      "16px",
    )
  );
}

// =========================================================================
// CHAPTER 4: P, NP & REDUCTIONS (8 lessons)
// =========================================================================
const npLessons = [
  lesson(
    "P, NP & NPC",
    ["Certificates", "Reductions", "NPC & Hard"],
    [
      [
        s10(2),
        "NP as Short Verifiable Certificates",
        "A language is in NP iff every YES instance has a short proof checkable in polynomial time.",
        thmCard(
          "Certificate Characterization of NP (Lemma 5.1)",
          "L ∈ NP  ⇔  ∃ poly-decidable, poly-balanced R:   L = { x | ∃ y: (x, y) ∈ R }",
          "Poly-balanced means |y| < |x|^k.  (⇐) NTM guesses y and verifies (x, y) ∈ R.  (⇒) y = encoding of an accepting run of the NTM on x!",
        ),
        "This turns P =? NP into a concrete question: is FINDING a short proof no harder (up to a polynomial) than VERIFYING a proof someone hands you?",
      ],
      [
        s5(6),
        "First Machine Class (Polynomial Equivalence)",
        "Why P and NP do not depend on whether we use RAM or a 1-tape or k-tape TM.",
        table(
          "Model|Simulation overhead vs. k-tape DTM|In 1st Machine Class?",
          "1-tape DTM|Quadratic O(T²)|Yes ✓",
          "2-tape DTM (Hennie–Stearns)|O(T log T)|Yes ✓",
          "RAM (unit or log cost)|O(T³) / O(T²)|Yes ✓",
          "MRAM (log cost)|O(T³)|Yes ✓  (unit MRAM: No!)",
        ),
        "Two models are polynomially equivalent if each simulates the other with at most polynomial slowdown. Every reasonable sequential model defines the exact same class P!",
      ],
    ],
    [
      [
        s5(3),
        "Polynomial-Time Reduction (L ≤ₚ L')",
        "Translate any instance x of L into an equivalent instance M(x) of L' in polynomial time.",
        reductionPipeSvg,
        "Definition: L ≤ₚ L' (written L ⇝ L') if a deterministic polynomial-time TM M transforms every x ∈ Σ* into M(x) ∈ Σ'* with x ∈ L ⇔ M(x) ∈ L'. Crucially, ≤ₚ is transitive: L₁ ≤ₚ L₂ and L₂ ≤ₚ L₃ ⇒ L₁ ≤ₚ L₃!",
      ],
    ],
    [
      [
        s5(3),
        "NP-Hard vs. NP-Complete (NPC)",
        "NP-hard = at least as hard as every problem in NP; NP-complete = NP-hard AND inside NP.",
        npVennSvg,
        "Key theorems (slidy 05, pp. 4–5): (1) If ANY L ∈ NPC belongs to P, then P = NP (reduce every L? ∈ NP to L in poly time and solve L!). (2) Equivalently, if P ≠ NP, then NPC ⊆ NP \\ P — no NPC problem has a polynomial algorithm.",
      ],
      [
        s5(7),
        "Two-Step Recipe to Prove L* ∈ NPC",
        "Once we have ONE first NPC language L_h, every future proof only needs a single reduction!",
        table(
          "Step|What you must prove|How to prove it",
          "1. Membership (L* ∈ NP)|L* is solvable in poly NTIME|Give a short certificate y + poly verifier (or NTM)",
          "2. NP-Hardness (∀L ∈ NP: L ≤ₚ L*)|L* is at least as hard as NP|Pick a known L_h ∈ NPC and construct poly f: x ∈ L_h ⇔ f(x) ∈ L*",
        ),
        "Watch the reduction direction! ALWAYS reduce FROM a known hard problem TO your new problem (L_h ⇝ L*), NEVER the reverse! Where does the very first NPC language come from? Cook–Levin!",
      ],
    ],
  ),

  lesson(
    "Cook–Levin Theorem",
    ["SAT & Tableau", "Formulas A–G", "Proof & CNF"],
    [
      [
        s5(9),
        "Cook–Levin Theorem (1971)",
        "The very first NP-complete problem — proved directly from the definition of NP!",
        thmCard(
          "Cook–Levin Theorem",
          "SAT  is NP-complete   (and CNF-SAT is NP-complete)",
          "SAT ∈ NP: guess a truth assignment and evaluate in poly time.  NP-hard: for ANY L ∈ NP (decided by 1-tape NTM M in p(n) steps), construct BF_w in poly time with w ∈ L(M) ⇔ BF_w ∈ SAT!",
        ),
        "We encode the entire p(n)-step computation of M on input w into a single Boolean formula BF_w over 3 families of variables: C[i,j,t] (cell i has symbol j at time t), S[k,t] (state k at time t), and H[i,t] (head at cell i at time t).",
      ],
      [
        s5(12),
        "The Computation Tableau",
        "A valid accepting run Q₀, Q₁, …, Q<sub>p(n)</sub> is captured by 7 local Boolean conditions.",
        tableauSvg,
        "Parameters: cell i ∈ [1, p(n)], tape symbol j ∈ [1, s] (1 = blank), state k ∈ [1, q] (1 = start, q = accept), time t ∈ [0, p(n)]. Total variables = O(p(n)²).",
      ],
    ],
    [
      [
        s5(15),
        "Formulas A–G · Encoding the 7 Conditions",
        "Use the uniqueness gadget U(x₁,…,xᵣ) = (x₁ ∨ … ∨ xᵣ) ∧ ∧_{a≠b}(¬xₐ ∨ ¬x_b) ('exactly one true').",
        table(
          "Part|Meaning|Boolean formula",
          "A|Start config Q₀|S[1,0] ∧ H[1,0] ∧ ∧_{i≤n} C[i,wᵢ,0] ∧ ∧_{i>n} C[i,1,0]",
          "B, C, D|1 head, 1 state, 1 sym/cell|∧_t U(H[·,t])  ∧  ∧_t U(S[·,t])  ∧  ∧_{i,t} U(C[i,·,t])",
          "E|Frame (off-head unchanged)|∧_{i,j,t} ((C[i,j,t] ⇔ C[i,j,t+1]) ∨ H[i,t])",
          "F|Valid δ-transition at head|∧_{i,j,k,t} ((¬H[i,t] ∨ ¬S[k,t] ∨ ¬C[i,j,t]) ∨ ∨_ℓ next_ℓ)",
          "G|Accepts at step p(n)|S[q, p(n)]",
        ),
        "Every single clause is local! Formula F says: if at time t the head is at i, state is k, and cell i holds j, then at time t+1 one of the legal tuples (i+pos_ℓ, k_ℓ, j_ℓ) ∈ δ(j, k) must hold!",
      ],
    ],
    [
      [
        s5(22),
        "Correctness & Polynomial Size",
        "Why BF_w = A ∧ B ∧ C ∧ D ∧ E ∧ F ∧ G works in both directions and takes poly time.",
        thmCard(
          "Equivalence & Complexity",
          "w ∈ L(M)   ⇐⇒   BF_w = A ∧ B ∧ C ∧ D ∧ E ∧ F ∧ G ∈ SAT",
          "(⇒) Any accepting run sets C, H, S to 1 for its actual facts, satisfying A–G.  (⇐) Any satisfying assignment defines valid configs Q₀…Q_{p(n)} accepting w.  Length of BF_w is O(p(n)³ log p(n))!",
          "green",
        ),
        "Even better: each piece A, B, C, D, G is already in CNF, and each fixed-size piece of E and F converts to CNF in O(1) clauses — giving the immediate corollary that CNF-SAT is NP-complete!",
      ],
    ],
  ),

  lesson(
    "3-SAT & Clique",
    ["CNF → 3-SAT", "CNF → Clique"],
    [
      [
        s5(27),
        "3-SAT Is NP-Complete (CNF ≤ₚ 3-SAT)",
        "Every clause with > 3 literals breaks into a chain of 3-literal clauses using fresh helper variables.",
        cnfTo3SatSvg,
        "For (x₁ ∨ … ∨ xₙ), introduce y₁,…,y_{n-3} and emit (x₁∨x₂∨y₁) ∧ (¬y₁∨x₃∨y₂) ∧ … ∧ (¬y_{n-3}∨x_{n-1}∨xₙ). (Short clauses with 1 or 2 literals pad via dummy variables!) Time is linear → 3-SAT ∈ NPC!",
      ],
    ],
    [
      [
        s5(28),
        "k-Clique Is NP-Complete (CNF ≤ₚ Clique)",
        "Turn a q-clause CNF formula F = F₁ ∧ … ∧ F_q into a graph G that has a q-clique iff F ∈ SAT.",
        cliqueReduceSvg,
        "Construct V = {[i, j] | literal j in clause Fᵢ} and connect [i, j] to [k, l] iff i ≠ k (different clauses) and x<sub>ij</sub> ≠ ¬x<sub>kl</sub> (compatible literals). A q-clique picks 1 true literal from each of the q clauses with no contradiction!",
      ],
      [
        s5(29),
        "Verifying Both Directions of CNF → Clique",
        "Check why q-cliques correspond bijectively to consistent clause-satisfying choices.",
        table(
          "Direction|Construction|Why it works",
          "F ∈ SAT ⇒ q-clique|In each Fᵢ, pick one true literal [i, mᵢ]|Different clauses, and no two true literals can be x and ¬x → all pairs have edges!",
          "q-clique ⇒ F ∈ SAT|Set S₁ = {vars chosen pos}, S₀ = {vars chosen neg}|Edges forbid choosing both x and ¬x ⇒ S₁ ∩ S₀ = ∅ → consistent assignment satisfies every Fᵢ!",
        ),
        "Notice this is the classic template for graph NP-hardness reductions: force one choice per clause (no intra-clause edges) and forbid contradictory truth assignments (missing cross-edges)!",
      ],
    ],
  ),

  lesson(
    "Coloring, VC & HK",
    ["3-SAT → Color", "Clique → VC", "VC → HamCycle"],
    [
      [
        s6(4),
        "k-Coloring Is NP-Complete (3-SAT ≤ₚ Color)",
        "Given 3-SAT F = F₁ ∧ … ∧ F_t over x₁,…,xₙ (n ≥ 4), build graph G colorable with k = n + 1 colors.",
        table(
          "Graph component|Edges added|Forced coloring property",
          "Base clique v₁…vₙ|All pairs (vᵢ, vⱼ), i ≠ j|Uses n distinct colors c₁,…,cₙ",
          "Literal pairs xᵢ, ¬xᵢ|(xᵢ, ¬xᵢ) and (vᵢ, xⱼ), (vᵢ, ¬xⱼ) for i ≠ j|One of {xᵢ, ¬xᵢ} gets color cᵢ (= TRUE), the other gets color s (= FALSE)!",
          "Clause nodes F₁…F_t|Connect Fⱼ to EVERY literal NOT in Fⱼ|Fⱼ cannot use s (n ≥ 4); Fⱼ has a legal color cᵢ ⇔ some literal in Fⱼ has color cᵢ (TRUE)!",
        ),
        "Thus G is (n+1)-colorable ⇔ every clause Fⱼ contains a literal colored cᵢ (TRUE) ⇔ F is satisfiable! (With a similar 3-color triangle gadget, even 3-Coloring is NP-complete.)",
      ],
    ],
    [
      [
        s6(6),
        "Vertex Cover Is NP-Complete (Clique ≤ₚ VC)",
        "In the complement graph Ḡ, cliques flip into independent sets — whose complements are vertex covers!",
        thmCard(
          "Complement Graph Duality",
          "G has a k-Clique   ⇔   Ḡ has an Independent Set of size k   ⇔   Ḡ has a Vertex Cover of size |V| − k",
          "Proof: S is a clique in G ⇔ no edge of Ḡ lies inside S ⇔ every edge of Ḡ touches at least one vertex in V \\ S!",
          "green",
        ),
        "That one-line complement reduction immediately proves BOTH Independent Set and Vertex Cover are NP-complete in O(|V|²) time!",
      ],
    ],
    [
      [
        s6(7),
        "Hamiltonian Cycle Is NP-Complete (VC ≤ₚ HK)",
        "Build a directed graph from (G, k) with k selector nodes a₁…aₖ and one 4-node gadget per edge!",
        hkGadgetSvg,
        "For each vertex vᵢ, chain its incident edge gadgets in order [vᵢ, e_{i1}, 0]→[vᵢ, e_{i1}, 1]→…→[vᵢ, e_{ip}, 1] and link all starts/ends to selectors a₁…aₖ. A Hamiltonian cycle visits all k selectors and therefore picks k vertex chains covering EVERY edge gadget!",
      ],
    ],
  ),

  lesson(
    "Subset-Sum & Knapsack",
    ["3-SAT → Subset-Sum", "Reduction Tree"],
    [
      [
        s6(10),
        "Subset-Sum Is NP-Complete (3-SAT ≤ₚ Subset-Sum)",
        "Encode a 3-SAT formula F (n vars, q clauses) as (n + q)-digit base-10 numbers with target W = 1ⁿ 3^q!",
        subsetSumGridSvg,
        "For each variable xᵢ, add hᵢ¹ (1 in col i + 1s in clauses with xᵢ) and hᵢ⁰ (1 in col i + 1s in clauses with ¬xᵢ). For each clause Fⱼ, add two slack items fⱼ¹, fⱼ² (1 in col n+j). Column sums are at most 3 + 2 = 5 < 10 — ZERO carries!",
      ],
      [
        s6(11),
        "Why Target W = 1ⁿ 3^q Forces Satisfiability",
        "Because no digit ever carries into the next column, each column is an independent equation!",
        table(
          "Digit columns|Target digit|What it forces",
          "First n cols (x₁…xₙ)|1 in every col|Must pick EXACTLY ONE of {hᵢ¹, hᵢ⁰} → valid truth assignment α!",
          "Last q cols (F₁…F_q)|3 in every col|Slack items fⱼ¹, fⱼ² contribute at most 2 → literal items MUST contribute ≥ 1 (clause Fⱼ satisfied)!",
        ),
        "Conversely, if F(α) = 1 and clause j has cⱼ ∈ {1, 2, 3} true literals, simply add (3 − cⱼ) slack items from {fⱼ¹, fⱼ²} to hit exact target 3! Setting profit = weight immediately proves 0/1 Knapsack is NP-complete too!",
      ],
    ],
    [
      [
        sk(51),
        "The Complete NP-Complete Reduction Web",
        "Every problem below sits in NPC — a poly algorithm for ANY one collapses P = NP!",
        table(
          "Chain|Problems proved NP-complete",
          "Boolean|SAT  →  CNF-SAT  →  3-SAT",
          "Graphs|CNF-SAT → k-Clique → Independent Set → Vertex Cover → Hamiltonian Cycle → TSP",
          "Coloring|3-SAT  →  k-Coloring  (and 3-Coloring, Register Allocation)",
          "Numbers & Packing|3-SAT → Subset-Sum → 0/1 Knapsack · Equal Partition → Bin Packing",
        ),
        "Skripta Section 4.4 also catalogs practical NPC problems: Bin Packing, Partition, Warehouse Control, Grid Edge Embedding, Register Sufficiency, Crossword Construction, and Minimum Test Set.",
      ],
    ],
  ),

  lesson(
    "Ladner, Oracles & ETH",
    ["Ladner's Theorem", "Relativization", "(S)ETH"],
    [
      [
        s10(3),
        "Ladner's Theorem · NP-Intermediate Problems",
        "Can NP split cleanly into ONLY P and NPC? Ladner (1975) proved: NO!",
        thmCard(
          "Ladner's Theorem (1975)",
          "P ≠ NP   ⇒   ∃ L ∈ NP \\ (P ∪ NPC)",
          "Defines L = { x | x ∈ SAT  ∧  f(|x|) is even }, where poly-time f(n) slowly alternates between defeating each poly TM Mᵢ (k=2i) and defeating each poly reduction Rᵢ from SAT (k=2i−1)!",
        ),
        "If L ∈ P, some Mᵢ matches K everywhere, so f freezes at 2i (even) → L differs from SAT on finitely many words → SAT ∈ P (contradiction!). If L ∈ NPC, some Rⱼ reduces SAT to L, so f freezes at 2j−1 (odd) → L is finite (contradiction!). Real candidates: Graph Isomorphism, Factoring, Discrete Log.",
      ],
    ],
    [
      [
        s10(9),
        "Relativization · Why Diagonalization Isn't Enough",
        "Give a TM an oracle tape A that answers 'x ∈? A' in 1 step. Does P^? = NP^? depend on the oracle?",
        oracleSvg,
        "Baker, Gill & Solovay (1975) proved BOTH exist: oracle A (any PSPACE-complete language) gives Pᴬ = NPᴬ, while a diagonalized oracle B gives Pᴮ ≠ NPᴮ! Therefore, any proof technique that treats TMs as black boxes (relativizes) CANNOT resolve P =? NP!",
      ],
    ],
    [
      [
        sk(60),
        "ETH & SETH · Fine-Grained Complexity",
        "Define s_k = inf { δ | k-SAT can be solved in 2^(δn) · poly(m) time }. We know s₂ = 0 and s₃ ≤ (log₂ 7)/3 < 1.",
        thmCard(
          "(Strong) Exponential Time Hypothesis",
          "ETH:  s₃ > 0  (no 2^o(n) algorithm for 3-SAT)     ·     SETH:  lim_{k→∞} s_k = 1",
          "By the Sparsification Lemma (Impagliazzo–Paturi), ∃k: s_k > 0  ⇔  s₃ > 0!  ETH rules out subexponential (SUBEXP) solvers for 3-SAT and many NPC problems.",
          "green",
        ),
        "Why is s₃ ≤ (log₂ 7)/3 ≈ 0.936? Branch on the 7 satisfying assignments of a 3-clause (eliminating 3 variables at a time) until only 2-SAT remains, taking ≤ 7^(n/3) · poly(m) time!",
      ],
    ],
  ),

  lesson(
    "PSPACE-Completeness",
    ["TQBF", "Games: BF & GG"],
    [
      [
        s9(3),
        "TQBF Is PSPACE-Complete",
        "TQBF = { ⟨Φ⟩ | Φ = Q₁x₁…Qₙxₙ φ(x₁,…,xₙ) is a TRUE fully quantified Boolean formula }.",
        thmCard(
          "Stockmeyer–Meyer Theorem (TQBF ∈ PSPACE-C)",
          "TQBF ∈ PSPACE   and   ∀ L ∈ PSPACE:  L ≤ₚ TQBF",
          "Membership: recursive A_TQBF evaluates ∃x Ψ (OR of x=0, x=1) and ∀x Ψ (AND of x=0, x=1), reusing space across the two branches → depth n, O(n) space!",
        ),
        "To prove PSPACE-hardness, we encode Savitch-style reachability C₁ →^ℓ C₂ as a quantified formula Φ_ℓ(x̃, ỹ), starting from a Cook–Levin 1-step formula Φ₁ and doubling ℓ up to 2^(r·S(n))!",
      ],
      [
        s9(5),
        "The Universal Quantifier Trick for Φ_{2ℓ}",
        "Why naive doubling blows up exponentially — and how ∀x̃∀ỹ keeps Φ_{2ℓ} polynomial!",
        table(
          "Approach|Formula for Φ_{2ℓ}(ũ, ṽ)|Total size at ℓ = 2^{rS(n)}",
          "Naive (TOO BIG!)|∃z̃ ( Φ_ℓ(ũ, z̃) ∧ Φ_ℓ(z̃, ṽ) )|2 copies of Φ_ℓ → size doubles every level → exponential!",
          "Smart (∀ trick!)|∃z̃ ∀x̃ ∀ỹ [ (((x̃≡ũ)∧(ỹ≡z̃)) ∨ ((x̃≡z̃)∧(ỹ≡ṽ))) ⇒ Φ_ℓ(x̃, ỹ) ]|ONLY ONE copy of Φ_ℓ + O(S(n)) overhead → O(S²(n)) polynomial!",
        ),
        "Genius trick: universally quantifying (x̃, ỹ) lets ONE textual copy of Φ_ℓ check BOTH halves (ũ→z̃) and (z̃→ṽ)! Thus any PSPACE computation reduces to TQBF in polynomial time!",
      ],
    ],
    [
      [
        s9(7),
        "Formula Game (BF) Is PSPACE-Complete",
        "Players H1 and H2 take turns assigning b₁, b₂, …, bₙ to φ(x₁,…,xₙ). H1 wins iff φ = 1!",
        thmCard(
          "Winning Strategy = Alternating Quantifiers",
          "H1 has a winning strategy for φ  ⇔  ∃x₁ ∀x₂ ∃x₃ ∀x₄ … φ(x₁,…,xₙ) ∈ TQBF",
          "Reduction TQBF ≤ₚ BF: insert dummy variables yᵢ via ∧(yᵢ ∨ ¬yᵢ) wherever two adjacent quantifiers don't alternate (e.g. ∀x₁ ∃x₂ ∃x₃ → ∃y₁ ∀x₁ ∃x₂ ∀y₂ ∃x₃)!",
          "green",
        ),
        "Two-player finite games with perfect information naturally mirror alternating quantifiers (∃ my move, ∀ opponent's reply) — which is why so many board games are PSPACE-complete!",
      ],
      [
        s9(9),
        "Generalized Geography (GG) Is PSPACE-Complete",
        "Directed graph G and start node b: players alternate moving to an unvisited out-neighbor.",
        ggGraphSvg,
        "GG ∈ PSPACE via recursive search A_GG (depth ≤ |V|, erasing b and checking if ANY neighbor loses for opponent). PSPACE-hard via BF ≤ₚ GG: chain variable diamonds V₁ (H1/H2 pick xᵢ = 0/1) into a clause-verification tree V₂ where H2 challenges a clause and H1 must point to a literal made true!",
      ],
    ],
  ),

  lesson(
    "NL & EXPSPACE",
    ["Log-Space & PATH", "EXPSPACE & EQ_REXP"],
    [
      [
        s9(15),
        "NL-Completeness & Log-Space Reductions (≤_L)",
        "For NL = NSPACE(log n), poly-time reductions are too powerful (every L ∈ P reduces to any nontrivial problem!).",
        thmCard(
          "Log-Space Reducibility & PATH ∈ NL-Complete",
          "A ≤_L B  and  B ∈ L  ⇒  A ∈ L      ·      PATH = {⟨G, s, t⟩ | s →* t in G} ∈ NL-C",
          "Composition trick: to decide A in O(log n) space without storing the poly-length output y = T_{AB}(x), recompute bit k of y on-the-fly whenever T_B moves its input head to position k!",
        ),
        "L ≤_L PATH outputs the virtual configuration graph of an O(log n)-space NTM (polynomially many vertices, each of length O(log n)). Corollaries: NL = coNL ⊆ P, and since TQBF ∈ PSPACE-C and NL ⊊ PSPACE, TQBF ∉ NL!",
      ],
    ],
    [
      [
        s9(18),
        "EXPSPACE-Completeness · EQ_REXP",
        "REXP = regular expressions extended with squaring/exponentiation α ↑ k (k written in binary).",
        table(
          "Half of proof|Core idea|Complexity",
          "EQ_REXP ∈ EXPSPACE|Expand ↑ (exponential blowup) → build NFAs N₁, N₂ → nondet. test inequivalence in ≤ 2^(q₁+q₂) steps|NSPACE(2^poly) = EXPSPACE (Savitch!)",
          "EQ_REXP is EXPSPACE-hard|For 2^(n^k)-space TM M on w, build R₁ = Δ* and R₂ = R_{bad-start} ∪ R_{no-reject} ∪ R_{bad-step}|R₁ ≡ R₂ ⇔ no rejecting run ⇔ w ∈ L(M)!",
        ),
        "Look at the killer trick in R_{bad-step}: Δ* abc Δ^(2^(n^k) − 2) def Δ* uses ↑ to skip EXACTLY one configuration width 2^(n^k)−2 in polynomial notation — proving equivalence of compact regexes requires exponential space!",
      ],
    ],
  ),
];
