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
        "A language is in $\\mathrm{NP}$ iff every YES instance has a short proof checkable in polynomial time.",
        thmCard(
          "Certificate Characterization of NP (Lemma 5.1)",
          "$$L \\in \\mathrm{NP} \\iff L = \\{x \\mid \\exists y:\\; (x, y) \\in R\\}$$",
          "Where $R$ is poly-decidable and poly-balanced ($|y| < |x|^k$). ($\\Leftarrow$) NTM guesses $y$ and verifies $(x, y) \\in R$. ($\\Rightarrow$) $y$ = encoding of an accepting run of the NTM on $x$!",
        ),
        "This turns $\\mathrm{P} \\stackrel{?}{=} \\mathrm{NP}$ into a concrete question: is FINDING a short proof no harder (up to a polynomial) than VERIFYING a proof someone hands you?",
      ],
      [
        s5(6),
        "First Machine Class (Polynomial Equivalence)",
        "Why $\\mathrm{P}$ and $\\mathrm{NP}$ do not depend on whether we use RAM or a $1$-tape or $k$-tape TM.",
        table(
          "Model|Simulation overhead vs. $k$-tape DTM|In 1st Machine Class?",
          "1-tape DTM|Quadratic $O(T^2)$|Yes ✓",
          "2-tape DTM (Hennie–Stearns)|$O(T\\log T)$|Yes ✓",
          "RAM (unit or log cost)|$O(T^3)$ / $O(T^2)$|Yes ✓",
          "MRAM (log cost)|$O(T^3)$|Yes ✓ (unit MRAM: No!)",
        ),
        "Two models are polynomially equivalent if each simulates the other with at most polynomial slowdown. Every reasonable sequential model defines the exact same class $\\mathrm{P}$!",
      ],
    ],
    [
      [
        s5(3),
        "Polynomial-Time Reduction ($L \\le_p L'$)",
        "Translate any instance $x$ of $L$ into an equivalent instance $M(x)$ of $L'$ in polynomial time.",
        reductionPipeSvg,
        "Definition: $L \\le_p L'$ (written $L \\rightsquigarrow L'$) if a deterministic polynomial-time TM $M$ transforms every $x \\in \\Sigma^*$ into $M(x) \\in \\Sigma'^*$ with $x \\in L \\iff M(x) \\in L'$. Crucially, $\\le_p$ is transitive: $L_1 \\le_p L_2$ and $L_2 \\le_p L_3 \\implies L_1 \\le_p L_3$!",
      ],
    ],
    [
      [
        s5(3),
        "NP-Hard vs. NP-Complete ($\\mathrm{NPC}$)",
        "NP-hard = at least as hard as every problem in $\\mathrm{NP}$; NP-complete = NP-hard AND inside $\\mathrm{NP}$.",
        npVennSvg,
        "Key theorems (slidy 05, pp. 4–5): (1) If ANY $L \\in \\mathrm{NPC}$ belongs to $\\mathrm{P}$, then $\\mathrm{P} = \\mathrm{NP}$ (reduce every $L^? \\in \\mathrm{NP}$ to $L$ in poly time and solve $L$!). (2) Equivalently, if $\\mathrm{P} \\ne \\mathrm{NP}$, then $\\mathrm{NPC} \\subseteq \\mathrm{NP} \\setminus \\mathrm{P}$ — no NPC problem has a polynomial algorithm.",
      ],
      [
        s5(7),
        "Two-Step Recipe to Prove $L^* \\in \\mathrm{NPC}$",
        "Once we have ONE first $\\mathrm{NPC}$ language $L_h$, every future proof only needs a single reduction!",
        table(
          "Step|What you must prove|How to prove it",
          "1. Membership ($L^* \\in \\mathrm{NP}$)|$L^*$ is solvable in poly $\\mathrm{NTIME}$|Give a short certificate $y$ + poly verifier (or NTM)",
          "2. NP-Hardness ($\\forall L \\in \\mathrm{NP}: L \\le_p L^*$)|$L^*$ is at least as hard as $\\mathrm{NP}$|Pick a known $L_h \\in \\mathrm{NPC}$ and poly $f$: $x \\in L_h \\iff f(x) \\in L^*$",
        ),
        "Watch the reduction direction! ALWAYS reduce FROM a known hard problem TO your new problem ($L_h \\rightsquigarrow L^*$), NEVER the reverse! Where does the very first NPC language come from? Cook–Levin!",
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
        "The very first NP-complete problem — proved directly from the definition of $\\mathrm{NP}$!",
        thmCard(
          "Cook–Levin Theorem",
          "$$\\mathrm{SAT} \\text{ is } \\mathrm{NP}\\text{-complete} \\qquad (\\text{and } \\mathrm{CNF\\text{-}SAT} \\text{ is } \\mathrm{NP}\\text{-complete})$$",
          "$\\mathrm{SAT} \\in \\mathrm{NP}$: guess a truth assignment and evaluate in poly time. NP-hard: for ANY $L \\in \\mathrm{NP}$ (1-tape NTM $M$ in $p(n)$ steps), construct $\\mathrm{BF}_w$ in poly time with $w \\in L(M) \\iff \\mathrm{BF}_w \\in \\mathrm{SAT}$!",
        ),
        "We encode the entire $p(n)$-step computation of $M$ on input $w$ into a single Boolean formula $\\mathrm{BF}_w$ over 3 families of variables: $C[i,j,t]$ (cell $i$ has symbol $j$ at time $t$), $S[k,t]$ (state $k$ at time $t$), and $H[i,t]$ (head at cell $i$ at time $t$).",
      ],
      [
        s5(12),
        "The Computation Tableau",
        "A valid accepting run $Q_0, Q_1, \\dots, Q_{p(n)}$ is captured by 7 local Boolean conditions.",
        tableauSvg,
        "Parameters: cell $i \\in [1, p(n)]$, tape symbol $j \\in [1, s]$ ($1 =$ blank), state $k \\in [1, q]$ ($1 =$ start, $q =$ accept), time $t \\in [0, p(n)]$. Total variables $= O(p(n)^2)$.",
      ],
    ],
    [
      [
        s5(15),
        "Formulas $A$–$G$ · Encoding the 7 Conditions",
        "Use the uniqueness gadget $U(x_1,\\dots,x_r) = (x_1 \\lor \\dots \\lor x_r) \\land \\bigwedge_{a \\ne b}(\\neg x_a \\lor \\neg x_b)$ ('exactly one true').",
        table(
          "Part|Meaning|Boolean formula",
          "$A$|Start config $Q_0$|$S[1,0] \\land H[1,0] \\land \\bigwedge_{i\\le n} C[i,w_i,0] \\land \\bigwedge_{i>n} C[i,1,0]$",
          "$B, C, D$|1 head, 1 state, 1 sym/cell|$\\bigwedge_t U(H[\\cdot,t]) \\land \\bigwedge_t U(S[\\cdot,t]) \\land \\bigwedge_{i,t} U(C[i,\\cdot,t])$",
          "$E$|Frame (off-head unchanged)|$\\bigwedge_{i,j,t} \\big((C[i,j,t] \\Leftrightarrow C[i,j,t+1]) \\lor H[i,t]\\big)$",
          "$F$|Valid $\\delta$-transition at head|$\\bigwedge_{i,j,k,t} \\big((\\neg H[i,t] \\lor \\neg S[k,t] \\lor \\neg C[i,j,t]) \\lor \\bigvee_\\ell \\mathrm{next}_\\ell\\big)$",
          "$G$|Accepts at step $p(n)$|$S[q, p(n)]$",
        ),
        "Every single clause is local! Formula $F$ says: if at time $t$ the head is at $i$, state is $k$, and cell $i$ holds $j$, then at time $t+1$ one of the legal tuples $(i + \\mathrm{pos}_\\ell, k_\\ell, j_\\ell) \\in \\delta(j, k)$ must hold!",
      ],
    ],
    [
      [
        s5(22),
        "Correctness & Polynomial Size",
        "Why $\\mathrm{BF}_w = A \\land B \\land C \\land D \\land E \\land F \\land G$ works in both directions and takes poly time.",
        thmCard(
          "Equivalence & Complexity",
          "$$w \\in L(M) \\iff \\mathrm{BF}_w = A \\land B \\land C \\land D \\land E \\land F \\land G \\in \\mathrm{SAT}$$",
          "($\\Rightarrow$) Any accepting run sets $C, H, S$ to $1$ for its actual facts, satisfying $A$–$G$. ($\\Leftarrow$) Any satisfying assignment defines valid configs $Q_0\\dots Q_{p(n)}$ accepting $w$. Length of $\\mathrm{BF}_w$ is $O(p(n)^3 \\log p(n))$!",
          "green",
        ),
        "Even better: each piece $A, B, C, D, G$ is already in CNF, and each fixed-size piece of $E$ and $F$ converts to CNF in $O(1)$ clauses — giving the immediate corollary that $\\mathrm{CNF\\text{-}SAT}$ is NP-complete!",
      ],
    ],
  ),

  lesson(
    "3-SAT & Clique",
    ["CNF → 3-SAT", "CNF → Clique"],
    [
      [
        s5(27),
        "3-SAT Is NP-Complete ($\\mathrm{CNF} \\le_p \\mathrm{3\\text{-}SAT}$)",
        "Every clause with $> 3$ literals breaks into a chain of 3-literal clauses using fresh helper variables.",
        cnfTo3SatSvg,
        "For $(x_1 \\lor \\dots \\lor x_n)$, introduce $y_1,\\dots,y_{n-3}$ and emit $(x_1\\lor x_2\\lor y_1) \\land (\\neg y_1\\lor x_3\\lor y_2) \\land \\dots \\land (\\neg y_{n-3}\\lor x_{n-1}\\lor x_n)$. (Short clauses with 1 or 2 literals pad via dummy variables!) Time is linear $\\implies \\mathrm{3\\text{-}SAT} \\in \\mathrm{NPC}$!",
      ],
    ],
    [
      [
        s5(28),
        "$k$-Clique Is NP-Complete ($\\mathrm{CNF} \\le_p \\mathrm{Clique}$)",
        "Turn a $q$-clause CNF formula $F = F_1 \\land \\dots \\land F_q$ into a graph $G$ that has a $q$-clique iff $F \\in \\mathrm{SAT}$.",
        cliqueReduceSvg,
        "Construct $V = \\{[i, j] \\mid \\text{literal } j \\text{ in clause } F_i\\}$ and connect $[i, j]$ to $[k, l]$ iff $i \\ne k$ (different clauses) and $x_{ij} \\ne \\neg x_{kl}$ (compatible literals). A $q$-clique picks 1 true literal from each of the $q$ clauses with no contradiction!",
      ],
      [
        s5(29),
        "Verifying Both Directions of $\\mathrm{CNF} \\to \\mathrm{Clique}$",
        "Check why $q$-cliques correspond bijectively to consistent clause-satisfying choices.",
        table(
          "Direction|Construction|Why it works",
          "$F \\in \\mathrm{SAT} \\Rightarrow q\\text{-clique}$|In each $F_i$, pick one true literal $[i, m_i]$|Different clauses, and no two true literals can be $x$ and $\\neg x \\implies$ all pairs have edges!",
          "$q\\text{-clique} \\Rightarrow F \\in \\mathrm{SAT}$|Set $S_1 = \\{\\text{pos vars}\\}$, $S_0 = \\{\\text{neg vars}\\}$|Edges forbid choosing both $x$ and $\\neg x \\implies S_1 \\cap S_0 = \\emptyset \\implies$ consistent assignment!",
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
        "$k$-Coloring Is NP-Complete ($\\mathrm{3\\text{-}SAT} \\le_p \\mathrm{Color}$)",
        "Given 3-SAT $F = F_1 \\land \\dots \\land F_t$ over $x_1,\\dots,x_n$ ($n \\ge 4$), build graph $G$ colorable with $k = n + 1$ colors.",
        table(
          "Graph component|Edges added|Forced coloring property",
          "Base clique $v_1\\dots v_n$|All pairs $(v_i, v_j)$, $i \\ne j$|Uses $n$ distinct colors $c_1,\\dots,c_n$",
          "Literal pairs $x_i, \\neg x_i$|$(x_i, \\neg x_i)$ and $(v_i, x_j), (v_i, \\neg x_j)$ ($i \\ne j$)|One of $\\{x_i, \\neg x_i\\}$ gets $c_i$ (TRUE), the other gets $s$ (FALSE)!",
          "Clause nodes $F_1\\dots F_t$|Connect $F_j$ to EVERY literal NOT in $F_j$|$F_j$ cannot use $s$ ($n \\ge 4$); $F_j$ has color $c_i \\iff$ a literal in $F_j$ is TRUE!",
        ),
        "Thus $G$ is $(n+1)$-colorable $\\iff$ every clause $F_j$ contains a literal colored $c_i$ (TRUE) $\\iff F$ is satisfiable! (With a similar 3-color triangle gadget, even 3-Coloring is NP-complete.)",
      ],
    ],
    [
      [
        s6(6),
        "Vertex Cover Is NP-Complete ($\\mathrm{Clique} \\le_p \\mathrm{VC}$)",
        "In the complement graph $\\overline{G}$, cliques flip into independent sets — whose complements are vertex covers!",
        thmCard(
          "Complement Graph Duality",
          "$$k\\text{-Clique in } G \\iff k\\text{-IS in } \\overline{G} \\iff (|V|-k)\\text{-VC in } \\overline{G}$$",
          "Proof: $S$ is a clique in $G \\iff$ no edge of $\\overline{G}$ lies inside $S \\iff$ every edge of $\\overline{G}$ touches at least one vertex in $V \\setminus S$!",
          "green",
        ),
        "That one-line complement reduction immediately proves BOTH Independent Set and Vertex Cover are NP-complete in $O(|V|^2)$ time!",
      ],
    ],
    [
      [
        s6(7),
        "Hamiltonian Cycle Is NP-Complete ($\\mathrm{VC} \\le_p \\mathrm{HK}$)",
        "Build a directed graph from $(G, k)$ with $k$ selector nodes $a_1\\dots a_k$ and one 4-node gadget per edge!",
        hkGadgetSvg,
        "For each vertex $v_i$, chain its incident edge gadgets in order $[v_i, e_{i1}, 0]\\to[v_i, e_{i1}, 1]\\to\\dots\\to[v_i, e_{ip}, 1]$ and link all starts/ends to selectors $a_1\\dots a_k$. A Hamiltonian cycle visits all $k$ selectors and therefore picks $k$ vertex chains covering EVERY edge gadget!",
      ],
    ],
  ),

  lesson(
    "Subset-Sum & Knapsack",
    ["3-SAT → Subset-Sum", "Reduction Tree"],
    [
      [
        s6(10),
        "Subset-Sum Is NP-Complete ($\\mathrm{3\\text{-}SAT} \\le_p \\mathrm{Subset\\text{-}Sum}$)",
        "Encode a 3-SAT formula $F$ ($n$ vars, $q$ clauses) as $(n + q)$-digit base-10 numbers with target $W = 1^n 3^q$!",
        subsetSumGridSvg,
        "For each variable $x_i$, add $h_i^1$ ($1$ in col $i$ + $1$s in clauses with $x_i$) and $h_i^0$ ($1$ in col $i$ + $1$s in clauses with $\\neg x_i$). For each clause $F_j$, add two slack items $f_j^1, f_j^2$ ($1$ in col $n+j$). Column sums are at most $3 + 2 = 5 < 10$ — ZERO carries!",
      ],
      [
        s6(11),
        "Why Target $W = 1^n 3^q$ Forces Satisfiability",
        "Because no digit ever carries into the next column, each column is an independent equation!",
        table(
          "Digit columns|Target digit|What it forces",
          "First $n$ cols ($x_1\\dots x_n$)|$1$ in every col|Must pick EXACTLY ONE of $\\{h_i^1, h_i^0\\} \\implies$ valid truth assignment $\\alpha$!",
          "Last $q$ cols ($F_1\\dots F_q$)|$3$ in every col|Slack items $f_j^1, f_j^2$ give at most $2 \\implies$ literals MUST give $\\ge 1$ ($F_j$ satisfied)!",
        ),
        "Conversely, if $F(\\alpha) = 1$ and clause $j$ has $c_j \\in \\{1, 2, 3\\}$ true literals, simply add $(3 - c_j)$ slack items from $\\{f_j^1, f_j^2\\}$ to hit exact target $3$! Setting profit $=$ weight immediately proves 0/1 Knapsack is NP-complete too!",
      ],
    ],
    [
      [
        sk(51),
        "The Complete NP-Complete Reduction Web",
        "Every problem below sits in $\\mathrm{NPC}$ — a poly algorithm for ANY one collapses $\\mathrm{P} = \\mathrm{NP}$!",
        table(
          "Chain|Problems proved NP-complete",
          "Boolean|$\\mathrm{SAT} \\to \\mathrm{CNF\\text{-}SAT} \\to \\mathrm{3\\text{-}SAT}$",
          "Graphs|$\\mathrm{CNF\\text{-}SAT} \\to k\\text{-Clique} \\to \\mathrm{IS} \\to \\mathrm{VC} \\to \\mathrm{HK} \\to \\mathrm{TSP}$",
          "Coloring|$\\mathrm{3\\text{-}SAT} \\to k\\text{-Coloring}$ (and 3-Coloring, Register Allocation)",
          "Numbers & Packing|$\\mathrm{3\\text{-}SAT} \\to \\mathrm{Subset\\text{-}Sum} \\to \\mathrm{0/1\\;Knapsack} \\cdot \\mathrm{Partition} \\to \\mathrm{Bin\\;Packing}$",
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
        "Can $\\mathrm{NP}$ split cleanly into ONLY $\\mathrm{P}$ and $\\mathrm{NPC}$? Ladner (1975) proved: NO!",
        thmCard(
          "Ladner's Theorem (1975)",
          "$$\\mathrm{P} \\ne \\mathrm{NP} \\implies \\exists L \\in \\mathrm{NP} \\setminus (\\mathrm{P} \\cup \\mathrm{NPC})$$",
          "Defines $L = \\{x \\mid x \\in \\mathrm{SAT} \\land f(|x|) \\text{ is even}\\}$, where poly-time $f(n)$ slowly alternates between defeating each poly TM $M_i$ ($k=2i$) and defeating each poly reduction $R_i$ from $\\mathrm{SAT}$ ($k=2i-1$)!",
        ),
        "If $L \\in \\mathrm{P}$, some $M_i$ matches $K$ everywhere, so $f$ freezes at $2i$ (even) $\\implies L$ differs from $\\mathrm{SAT}$ on finitely many words $\\implies \\mathrm{SAT} \\in \\mathrm{P}$ (contradiction!). If $L \\in \\mathrm{NPC}$, some $R_j$ reduces $\\mathrm{SAT}$ to $L$, so $f$ freezes at $2j-1$ (odd) $\\implies L$ is finite (contradiction!). Candidates: Graph Isomorphism, Factoring, Discrete Log.",
      ],
    ],
    [
      [
        s10(9),
        "Oracle TMs & Baker–Gill–Solovay Relativization",
        "An oracle TM $M^A$ has a query tape and states $q_?, q_{\\mathrm{yes}}, q_{\\mathrm{no}}$ that test '$x \\stackrel{?}{\\in} A$' in $1$ step.",
        oracleSvg,
        "Note $\\mathrm{P} \\stackrel{?}{=} \\mathrm{NP}$ is $\\mathrm{P}^\\emptyset \\stackrel{?}{=} \\mathrm{NP}^\\emptyset$. Baker, Gill & Solovay (1975) proved BOTH exist: an oracle $A$ where $\\mathrm{P}^A = \\mathrm{NP}^A$ and an oracle $B$ where $\\mathrm{P}^B \\ne \\mathrm{NP}^B$ — so any proof that relativizes (treats TMs as black boxes) CANNOT settle $\\mathrm{P} \\stackrel{?}{=} \\mathrm{NP}$!",
      ],
      [
        s10(10),
        "Proof · $\\exists A:\\; \\mathrm{P}^A = \\mathrm{NP}^A$",
        "Pick $A$ to be ANY $\\mathrm{PSPACE}$-complete language (e.g. $\\mathrm{TQBF}$) and collapse the entire chain!",
        table(
          "Inclusion|Proof idea",
          "$\\mathrm{PSPACE} \\subseteq \\mathrm{P}^A$|Given $L \\in \\mathrm{PSPACE}$, compute poly reduction $r(w)$ onto query tape, ask $r(w) \\stackrel{?}{\\in} A$ once!",
          "$\\mathrm{P}^A \\subseteq \\mathrm{NP}^A$|Trivial (every deterministic oracle TM is a nondeterministic oracle TM).",
          "$\\mathrm{NP}^A \\subseteq \\mathrm{NPSPACE}$|Simulate poly-time $M^A$ in poly space; answer each query $x \\stackrel{?}{\\in} A$ by running $A$'s $\\mathrm{PSPACE}$ decider $T_A(x)$!",
          "$\\mathrm{NPSPACE} = \\mathrm{PSPACE}$|Savitch's Theorem $\\implies \\mathrm{PSPACE} \\subseteq \\mathrm{P}^A \\subseteq \\mathrm{NP}^A \\subseteq \\mathrm{PSPACE} \\implies \\mathrm{P}^A = \\mathrm{NP}^A$!",
        ),
        "Giving both $\\mathrm{P}$ and $\\mathrm{NP}$ a $\\mathrm{PSPACE}$-complete oracle neutralizes nondeterminism because $\\mathrm{PSPACE} = \\mathrm{NPSPACE}$ already absorbs it!",
      ],
      [
        s10(11),
        "Proof · $\\exists B:\\; \\mathrm{P}^B \\ne \\mathrm{NP}^B$",
        "Define $L_B = \\{0^n \\mid \\exists x \\in B,\\; |x| = n\\} \\in \\mathrm{NP}^B$ and build $B$ in stages $i = 1, 2, \\dots$ to fool every poly oracle DTM $M_i^B$!",
        table(
          "Stage $i$ ($M_i^B(0^i)$, $i\\log i$ steps)|Rule for building $B_i$ & forbidden set $X$",
          "Query $\\lvert x \\rvert \\le i - 1$|Answer from fixed $B_{i-1}$ ($q_{\\mathrm{yes}}$ if $x \\in B_{i-1}$, else $q_{\\mathrm{no}}$).",
          "Query $\\lvert x \\rvert \\ge i$|Answer $q_{\\mathrm{no}}$ and freeze $x$ into $X$ (can NEVER enter $B$!).",
          "If $M_i$ rejects|Add $\\Delta(i) = \\{0,1\\}^i \\setminus X$ to $B_i \\implies 0^i \\in L_B$ (fooled!).",
          "If $M_i$ accepts / times out|Keep $B_i = B_{i-1}$ (no length-$i$ word in $B$) $\\implies 0^i \\notin L_B$!",
        ),
        "Why does $\\Delta(i)$ always have a free word? Total queries across stages $1\\dots i$ are $|X| \\le \\sum_{j=1}^i j\\log j < 2^i$! And since every poly DTM $M$ appears infinitely often in the enumeration, eventually $I\\log I \\ge I^s$ so $M$ halts in time and gets diagonalized!",
      ],
    ],
    [
      [
        sk(60),
        "ETH & SETH · Fine-Grained Complexity",
        "Define $s_k = \\inf\\{\\delta \\mid k\\text{-SAT solvable in } 2^{\\delta n}\\cdot\\mathrm{poly}(m)\\}$. We know $s_2 = 0$ and $s_3 \\le \\frac{\\log_2 7}{3} < 1$.",
        thmCard(
          "(Strong) Exponential Time Hypothesis",
          "$$\\mathrm{ETH}:\\; s_3 > 0\\; (\\text{no } 2^{o(n)} \\text{ 3-SAT}) \\qquad\\cdot\\qquad \\mathrm{SETH}:\\; \\lim_{k\\to\\infty} s_k = 1$$",
          "By the Sparsification Lemma (Impagliazzo–Paturi), $\\exists k: s_k > 0 \\iff s_3 > 0$! ETH rules out subexponential ($\\mathrm{SUBEXP}$) solvers for 3-SAT and many NPC problems.",
          "green",
        ),
        "Why is $s_3 \\le \\frac{\\log_2 7}{3} \\approx 0.936$? Branch on the 7 satisfying assignments of a 3-clause (eliminating 3 variables at a time) until only 2-SAT remains, taking $\\le 7^{n/3}\\cdot\\mathrm{poly}(m)$ time!",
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
        "$\\mathrm{TQBF} = \\{\\langle\\Phi\\rangle \\mid \\Phi = Q_1x_1\\dots Q_nx_n\\,\\varphi(x_1,\\dots,x_n) \\text{ is TRUE}\\}$.",
        thmCard(
          "Stockmeyer–Meyer Theorem ($\\mathrm{TQBF} \\in \\mathrm{PSPACE\\text{-}C}$)",
          "$$\\mathrm{TQBF} \\in \\mathrm{PSPACE} \\qquad\\text{and}\\qquad \\forall L \\in \\mathrm{PSPACE}:\\; L \\le_p \\mathrm{TQBF}$$",
          "Membership: recursive $A_{\\mathrm{TQBF}}$ evaluates $\\exists x\\,\\Psi$ (OR of $x=0,1$) and $\\forall x\\,\\Psi$ (AND of $x=0,1$), reusing space across branches $\\implies$ depth $n$, $O(n)$ space!",
        ),
        "To prove PSPACE-hardness, we encode Savitch-style reachability $C_1 \\to^\\ell C_2$ as a quantified formula $\\Phi_\\ell(\\tilde x, \\tilde y)$, starting from a Cook–Levin 1-step formula $\\Phi_1$ and doubling $\\ell$ up to $2^{r\\,S(n)}$!",
      ],
      [
        s9(5),
        "The Universal Quantifier Trick for $\\Phi_{2\\ell}$",
        "Why naive doubling blows up exponentially — and how $\\forall\\tilde x\\forall\\tilde y$ keeps $\\Phi_{2\\ell}$ polynomial!",
        table(
          "Approach|Formula for $\\Phi_{2\\ell}(\\tilde u, \\tilde v)$|Total size at $\\ell = 2^{rS(n)}$",
          "Naive (TOO BIG!)|$\\exists\\tilde z\\big(\\Phi_\\ell(\\tilde u,\\tilde z) \\land \\Phi_\\ell(\\tilde z,\\tilde v)\\big)$|2 copies of $\\Phi_\\ell \\implies$ doubles every level (exponential!)",
          "Smart ($\\forall$ trick!)|$\\exists\\tilde z\\,\\forall\\tilde x\\,\\forall\\tilde y\\big[((\\tilde x\\equiv\\tilde u\\land\\tilde y\\equiv\\tilde z)\\lor(\\tilde x\\equiv\\tilde z\\land\\tilde y\\equiv\\tilde v)) \\Rightarrow \\Phi_\\ell(\\tilde x,\\tilde y)\\big]$|ONLY ONE copy of $\\Phi_\\ell + O(S(n)) \\implies O(S^2(n))$ poly!",
        ),
        "Genius trick: universally quantifying $(\\tilde x, \\tilde y)$ lets ONE textual copy of $\\Phi_\\ell$ check BOTH halves $(\\tilde u \\to \\tilde z)$ and $(\\tilde z \\to \\tilde v)$! Thus any PSPACE computation reduces to TQBF in polynomial time!",
      ],
    ],
    [
      [
        s9(7),
        "Formula Game ($\\mathrm{BF}$) Is PSPACE-Complete",
        "Players H1 and H2 take turns assigning $b_1, b_2, \\dots, b_n$ to $\\varphi(x_1,\\dots,x_n)$. H1 wins iff $\\varphi = 1$!",
        thmCard(
          "Winning Strategy = Alternating Quantifiers",
          "$$\\text{H1 wins } \\varphi \\iff \\exists x_1\\,\\forall x_2\\,\\exists x_3\\,\\forall x_4\\cdots \\varphi(x_1,\\dots,x_n) \\in \\mathrm{TQBF}$$",
          "Reduction $\\mathrm{TQBF} \\le_p \\mathrm{BF}$: insert dummy variables $y_i$ via $\\land(y_i \\lor \\neg y_i)$ wherever two adjacent quantifiers don't alternate (e.g. $\\forall x_1\\exists x_2\\exists x_3 \\to \\exists y_1\\forall x_1\\exists x_2\\forall y_2\\exists x_3$)!",
          "green",
        ),
        "Two-player finite games with perfect information naturally mirror alternating quantifiers ($\\exists$ my move, $\\forall$ opponent's reply) — which is why so many board games are PSPACE-complete!",
      ],
      [
        s9(9),
        "Generalized Geography ($\\mathrm{GG}$) Is PSPACE-Complete",
        "Directed graph $G$ and start node $b$: players alternate moving to an unvisited out-neighbor.",
        ggGraphSvg,
        "$\\mathrm{GG} \\in \\mathrm{PSPACE}$ via recursive search $A_{\\mathrm{GG}}$ (depth $\\le |V|$, erasing $b$ and checking if ANY neighbor loses for opponent). PSPACE-hard via $\\mathrm{BF} \\le_p \\mathrm{GG}$: chain variable diamonds $V_1$ (H1/H2 pick $x_i = 0/1$) into a clause-verification tree $V_2$ where H2 challenges a clause and H1 must point to a true literal!",
      ],
    ],
  ),

  lesson(
    "NL & EXPSPACE",
    ["Log-Space & PATH", "EXPSPACE & EQ_REXP"],
    [
      [
        s9(15),
        "NL-Completeness & Log-Space Reductions ($\\le_L$)",
        "For $\\mathrm{NL} = \\mathrm{NSPACE}(\\log n)$, poly-time reductions are too powerful (every $L \\in \\mathrm{P}$ reduces to any nontrivial problem!).",
        thmCard(
          "Log-Space Reducibility & $\\mathrm{PATH} \\in \\mathrm{NL\\text{-}C}$",
          "$$A \\le_L B,\\; B \\in \\mathrm{L} \\implies A \\in \\mathrm{L} \\quad\\cdot\\quad \\mathrm{PATH} \\in \\mathrm{NL\\text{-}C}$$",
          "$\\mathrm{PATH} = \\{\\langle G, s, t\\rangle \\mid s \\to^* t\\}$. Composition trick: recompute bit $k$ of $y = T_{AB}(x)$ on-the-fly in $O(\\log n)$ space whenever $T_B$ reads position $k$!",
        ),
        "$L \\le_L \\mathrm{PATH}$ outputs the virtual configuration graph of an $O(\\log n)$-space NTM (polynomially many vertices, each of length $O(\\log n)$). Corollaries: $\\mathrm{NL} = \\mathrm{coNL} \\subseteq \\mathrm{P}$, and since $\\mathrm{TQBF} \\in \\mathrm{PSPACE\\text{-}C}$ and $\\mathrm{NL} \\subsetneq \\mathrm{PSPACE}$, $\\mathrm{TQBF} \\notin \\mathrm{NL}$!",
      ],
    ],
    [
      [
        s9(18),
        "EXPSPACE-Completeness · $\\mathrm{EQ}_{\\mathrm{REXP}}$",
        "$\\mathrm{REXP}$ = regular expressions extended with exponentiation $\\alpha \\uparrow k$ ($k$ written in binary).",
        table(
          "Half of proof|Core idea|Complexity",
          "$\\mathrm{EQ}_{\\mathrm{REXP}} \\in \\mathrm{EXPSPACE}$|Expand $\\uparrow$ (exp blowup) $\\to$ NFAs $N_1, N_2 \\to$ test inequivalence in $\\le 2^{q_1+q_2}$ steps|$\\mathrm{NSPACE}(2^{\\mathrm{poly}}) = \\mathrm{EXPSPACE}$ (Savitch!)",
          "$\\mathrm{EQ}_{\\mathrm{REXP}}$ is EXPSPACE-hard|For $2^{n^k}$-space TM $M$ on $w$, build $R_1 = \\Delta^*$ and $R_2 = R_{\\text{bad-start}} \\cup R_{\\text{no-rej}} \\cup R_{\\text{bad-step}}$|$R_1 \\equiv R_2 \\iff$ no rejecting run $\\iff w \\in L(M)$!",
        ),
        "Look at the killer trick in $R_{\\text{bad-step}}$: $\\Delta^* abc\\,\\Delta^{2^{n^k}-2}\\,def\\,\\Delta^*$ uses $\\uparrow$ to skip EXACTLY one configuration width $2^{n^k}-2$ in polynomial notation — proving equivalence of compact regexes requires exponential space!",
      ],
    ],
  ),
];
