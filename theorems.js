const s2 = (p) => ["slidy_2_tlac.pdf", "Turing machines", p];
const s3 = (p) => ["slidy_3_tlac.pdf", "Complexity classes", p];
const s4 = (p) => ["04slidy.pdf", "Complexity theorems", p];

// --- Custom SVG helpers for Complexity Theorems ---

function configGraphSvg() {
  const nodes = [
    [130, 125, "C₀", mint, green],
    [320, 62, "C₁", lilac, purple],
    [320, 185, "C₂", "#ffffff", "#aba6ba"],
    [520, 62, "C₃", lilac, purple],
    [520, 185, "C₄", "#ffffff", "#aba6ba"],
    [730, 125, "C_F", mint, green],
  ];
  const edges = [
    ["166 112 L 284 74", purple, 3.2],
    ["166 138 L 284 174", "#c6c0d8", 2.2],
    ["358 62 L 482 62", purple, 3.2],
    ["356 76 L 484 170", "#c6c0d8", 2.2],
    ["358 185 L 482 185", "#c6c0d8", 2.2],
    ["556 74 L 694 112", purple, 3.2],
    ["556 174 L 694 138", "#c6c0d8", 2.2],
  ];
  return (
    edges.map(([d, c, w]) => line(d, c, w)).join("") +
    // Cycle arrow C3 -> C1 to show why visited check is needed
    `<path d="M 505 32 Q 420 2 335 32" fill="none" stroke="#c86b28" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    text(420, 16, "cycles → track visited", "#a84f10", "", "14px") +
    nodes
      .map(
        ([x, y, lbl, bg, bd]) =>
          circle(x, y, 32, bg, bd) +
          text(x, y, lbl, bd === "#aba6ba" ? ink : bd, "", "21px"),
      )
      .join("") +
    text(
      460,
      235,
      "Virtual graph G has #(N) ≤ c^(f(n) + log n) vertices  ·  reachability = BFS/DFS in G",
      purple,
      "",
      "17px",
    )
  );
}

function classMapSvg() {
  const items = [
    ["L", 58, 56, "#ffffff", ink],
    ["NL", 154, 62, "#ffffff", ink],
    ["P", 254, 58, lilac, purple],
    ["NP", 354, 66, lilac, purple],
    ["PSPACE", 482, 102, mint, green],
    ["NPSPACE", 628, 108, mint, green],
    ["EXP", 756, 68, "#ffffff", ink],
    ["NEXP", 862, 76, "#ffffff", ink],
  ];
  const ops = [
    [105, "⊆", ink],
    [204, "⊆", ink],
    [303, "⊆", ink],
    [409, "⊆", ink],
    [553, "=", green],
    [702, "⊆", ink],
    [807, "⊆", ink],
  ];
  let out = "";
  // Open questions on top (amber dashed arcs, well separated)
  out +=
    `<path d="M 58 96 Q 206 16 354 96" fill="none" stroke="#c97b18" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    text(206, 36, "L ⊊ NP ?  (open)", "#9a5600", "", "14.5px") +
    `<path d="M 254 96 Q 368 48 482 96" fill="none" stroke="#c97b18" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    text(406, 56, "P ⊊ PSPACE ?  (open)", "#9a5600", "", "14px");
  // Known strict inclusions below (green & purple solid arcs)
  out +=
    `<path d="M 154 162 Q 318 224 482 162" fill="none" stroke="${green}" stroke-width="2.6"/>` +
    text(318, 206, "NL ⊊ PSPACE  ✓ (Space Hierarchy)", green, "", "14.5px") +
    `<path d="M 254 162 Q 505 256 756 162" fill="none" stroke="${purple}" stroke-width="2.6"/>` +
    text(535, 240, "P ⊊ EXP  ✓ (Time Hierarchy)", purple, "", "14.5px");
  // Boxes and operators
  items.forEach(([lbl, x, w, bg, fg]) => {
    out +=
      box(x, 128, w, 48, bg, fg === ink ? "#c8c2da" : fg, 10) +
      text(x, 128, lbl, fg, "", lbl.length > 5 ? "17px" : "20px");
  });
  ops.forEach(([x, op, c]) => {
    out += text(x, 128, op, c, "", "21px");
  });
  return out;
}

// --- Savitch's TEST(C1, C2, i) interactive side-by-side trace ---
const TEST_CODE = [
  "TEST(C₁, C₂, i):",
  "  if C₁ = C₂ or C₁ ⊢ C₂ (1 step):",
  "    return YES",
  "  if i > 1:",
  "    for each S(n)-config C₃:",
  "      if TEST(C₁, C₃, ⌈i/2⌉)",
  "         and TEST(C₃, C₂, ⌊i/2⌋):",
  "        return YES",
  "  return NO",
];

function savitchSvg(cfg) {
  const {
    nodes,
    activeSpan,
    mid,
    doneSpans = [],
    frames = [],
    freed = 0,
    caption = "",
  } = cfg;
  let out = "";

  // Top panel: Configuration path split
  out +=
    box(440, 82, 854, 146, "#ffffff", "#e1dced", 12) +
    `<text x="26" y="28" fill="${purple}" style="font-size:13px;text-anchor:start;font-weight:700">CONFIGURATION PATH  (max steps i = 8)</text>`;

  const xs = [84, 262, 440, 618, 796];
  // Base connecting line
  out += line(`${xs[0]} 96 L ${xs[4]} 96`, "#d5d0e4", 3);

  // Completed spans (green)
  doneSpans.forEach(([a, b, lbl]) => {
    out +=
      `<path d="M ${xs[a]} 74 Q ${(xs[a] + xs[b]) / 2} 34 ${xs[b]} 74" fill="none" stroke="${green}" stroke-width="3"/>` +
      text((xs[a] + xs[b]) / 2, 46, lbl, green, "", "13.5px");
  });

  // Active span (purple)
  if (activeSpan) {
    const [a, b, lbl] = activeSpan;
    out +=
      `<path d="M ${xs[a]} 74 Q ${(xs[a] + xs[b]) / 2} 34 ${xs[b]} 74" fill="none" stroke="${purple}" stroke-width="3.2" stroke-dasharray="6 4"/>` +
      text((xs[a] + xs[b]) / 2, 46, lbl, purple, "", "14px");
  }

  // Nodes
  nodes.forEach((lbl, idx) => {
    const isMid = idx === mid;
    const isEnd = idx === 0 || idx === 4;
    const bg = isMid ? lilac : isEnd ? mint : "#faf9fd";
    const bd = isMid ? purple : isEnd ? green : "#b8b2ca";
    const fg = isMid ? purple : isEnd ? green : ink;
    out +=
      box(xs[idx], 96, 86, 40, bg, bd, 9) +
      text(xs[idx], 96, lbl, fg, "", "18px");
  });
  out += text(440, 138, caption, ink, "", "15px");

  // Bottom panel: Explicit TM Call-Stack Tape ("rekurzia na TS??")
  out +=
    box(440, 250, 854, 162, "#ffffff", "#e1dced", 12) +
    `<text x="26" y="190" fill="${purple}" style="font-size:13px;text-anchor:start;font-weight:700">DETERMINISTIC TM CALL-STACK TAPE  (each frame = O(S(n)) cells)</text>`;

  const slotW = 192,
    startX = 128;
  for (let slot = 0; slot < 4; slot++) {
    const cx = startX + slot * (slotW + 16);
    const fr = frames[slot];
    if (fr) {
      const isTop = slot === frames.length - 1;
      const bg = fr.reused ? "#e9f9f3" : isTop ? lilac : "#f7f5fc";
      const bd = fr.reused ? green : isTop ? purple : "#c5bed8";
      const fg = fr.reused ? green : isTop ? purple : ink;
      out +=
        box(cx, 256, slotW, 88, bg, bd, 10) +
        text(
          cx,
          232,
          `Depth ${slot + 1}${fr.reused ? " · REUSED" : ""}`,
          fg,
          "",
          "13px",
        ) +
        text(cx, 258, fr.call, fg, "", "15.5px") +
        text(cx, 282, fr.info, ink, "", "13px");
    } else if (slot < frames.length + freed) {
      out +=
        `<rect x="${cx - slotW / 2}" y="${256 - 44}" width="${slotW}" height="88" rx="10" fill="#eefaf5" stroke="${green}" stroke-width="2" stroke-dasharray="5 4"/>` +
        text(cx, 246, `Depth ${slot + 1}`, green, "", "13px") +
        text(cx, 270, "ERASED / FREE", green, "", "14px");
    } else {
      out +=
        `<rect x="${cx - slotW / 2}" y="${256 - 44}" width="${slotW}" height="88" rx="10" fill="#f7f5fc" stroke="#d5d0e4" stroke-width="1.5" stroke-dasharray="5 4"/>` +
        text(cx, 256, `Depth ${slot + 1} (unused)`, gray, "", "13.5px");
    }
  }
  out += text(
    440,
    316,
    `Peak stack depth ≤ ⌈log₂ #(n)⌉ + 1 = O(S(n))   ×   O(S(n)) per frame   =   O(S²(n)) total space!`,
    purple,
    "",
    "14.5px",
  );
  return out;
}

function savitchTraceSlides() {
  const src = s3(8);
  const baseNodes = ["C₀", "Cₐ", "C₃", "C_b", "C_F"];
  return [
    {
      source: src,
      title: "TEST Step 1 · Top-level call",
      prompt:
        "Can M_N go from C₀ to C_F in ≤ 8 steps? Push frame 1 on the stack tape.",
      trace: {
        title: "Savitch · TEST(C₁, C₂, i)",
        badge: "Depth 1",
        watch: [
          "call = <b>(C₀, C_F, 8)</b>",
          "depth = <b>1</b>",
          "frames = <b>1</b>",
        ],
        code: TEST_CODE,
        lines: [0, 3, 4],
        skip: [1, 2],
        svg: () =>
          savitchSvg({
            nodes: baseNodes,
            activeSpan: [0, 4, "TEST(C₀, C_F, 8)  —  try midpoint C₃"],
            mid: 2,
            frames: [{ call: "TEST(C₀, C_F, 8)", info: "trying C₃ · phase L" }],
            caption:
              "i = 8 > 1, so loop through all S(n)-bounded midpoints C₃. Currently testing midpoint C₃.",
          }),
      },
      body: "Instead of storing an exponential BFS queue, Savitch asks a divide-and-conquer question: is there a midpoint C₃ splitting an 8-step path into two 4-step halves?",
    },
    {
      source: src,
      title: "TEST Step 2 · Recurse on LEFT half",
      prompt:
        "Check TEST(C₀, C₃, 4), which splits at Cₐ down to 1-step base cases.",
      trace: {
        title: "Savitch · TEST(C₁, C₂, i)",
        badge: "Left half",
        watch: [
          "call = <b>(C₀, Cₐ, 2)</b>",
          "depth = <b>4</b>",
          "frames = <b>4</b>",
        ],
        code: TEST_CODE,
        lines: [1, 2, 5],
        skip: [6],
        svg: () =>
          savitchSvg({
            nodes: baseNodes,
            activeSpan: [
              0,
              2,
              "LEFT: TEST(C₀, C₃, 4) → splits at Cₐ → base i=1",
            ],
            mid: 1,
            frames: [
              { call: "TEST(C₀, C_F, 8)", info: "mid C₃ · phase L" },
              { call: "TEST(C₀, C₃, 4)", info: "mid Cₐ · phase L" },
              { call: "TEST(C₀, Cₐ, 2)", info: "mid … · phase L" },
              { call: "TEST(C₀, …, 1)", info: "1-step check ✓" },
            ],
            caption:
              "Halving i at each level (8 → 4 → 2 → 1) hits base cases at depth log₂(8) + 1 = 4.",
          }),
      },
      body: "How does a deterministic TM do recursion ('rekurzia na TS??')? It writes explicit stack frames (C₁, C₂, C₃, i, phase) on a work tape! Each frame takes O(S(n)) cells, and depth is at most ⌈log₂ #(n)⌉ = O(S(n)).",
    },
    {
      source: src,
      title: "TEST Step 3 · Left returns YES → POP & FREE!",
      prompt:
        "Once TEST(C₀, C₃, 4) returns YES, we erase its entire subtree from the tape!",
      trace: {
        title: "Savitch · TEST(C₁, C₂, i)",
        badge: "Free stack!",
        watch: ["left = <b>YES ✓</b>", "depth = <b>1</b>", "frames = <b>1</b>"],
        code: TEST_CODE,
        lines: [5],
        skip: [1, 2],
        svg: () =>
          savitchSvg({
            nodes: baseNodes,
            doneSpans: [[0, 2, "C₀ →⁴ C₃  YES ✓"]],
            mid: 2,
            frames: [{ call: "TEST(C₀, C_F, 8)", info: "mid C₃ · L done!" }],
            freed: 3,
            caption:
              "All frames used by the left call (depths 2, 3, 4) are popped and ERASED!",
          }),
      },
      body: "This is the entire magic of Savitch's theorem: we only need a single bit (YES/NO) from the left half. We do NOT keep the path — we erase depths 2–4 so the right half can reuse the exact same tape cells!",
    },
    {
      source: src,
      title: "TEST Step 4 · Recurse RIGHT in REUSED space",
      prompt:
        "Now run TEST(C₃, C_F, 4) inside the exact same depth 2–4 stack slots.",
      trace: {
        title: "Savitch · TEST(C₁, C₂, i)",
        badge: "Reuse space",
        watch: [
          "call = <b>(C₃, C_F, 4)</b>",
          "depth = <b>4</b>",
          "frames = <b>4</b>",
        ],
        code: TEST_CODE,
        lines: [6],
        skip: [1, 2],
        svg: () =>
          savitchSvg({
            nodes: baseNodes,
            doneSpans: [[0, 2, "C₀ →⁴ C₃  YES ✓"]],
            activeSpan: [2, 4, "RIGHT: TEST(C₃, C_F, 4) → splits at C_b"],
            mid: 3,
            frames: [
              { call: "TEST(C₀, C_F, 8)", info: "mid C₃ · phase R" },
              {
                call: "TEST(C₃, C_F, 4)",
                info: "mid C_b · phase L",
                reused: true,
              },
              {
                call: "TEST(C₃, C_b, 2)",
                info: "mid … · phase L",
                reused: true,
              },
              { call: "TEST(C₃, …, 1)", info: "1-step check ✓", reused: true },
            ],
            caption:
              "Green frames overwrite the freed left-half cells. Peak stack height stays 4!",
          }),
      },
      body: "Even though the recursion tree has 2^(O(S(n))) calls in total, only ONE root-to-leaf path is ever on the stack tape at any moment — so space adds up only along depth, never across both halves!",
    },
    {
      source: src,
      title: "TEST Step 5 · Both halves YES → Accept!",
      prompt:
        "TEST(C₃, C_F, 4) also returns YES, so TEST(C₀, C_F, 8) returns YES.",
      trace: {
        title: "Savitch · TEST(C₁, C₂, i)",
        badge: "Return YES",
        watch: [
          "result = <b>YES ✓</b>",
          "peak depth = <b>4</b>",
          "space = <b>O(S²)</b>",
        ],
        code: TEST_CODE,
        lines: [7],
        skip: [1, 2, 8],
        svg: () =>
          savitchSvg({
            nodes: baseNodes,
            doneSpans: [
              [0, 2, "C₀ →⁴ C₃  YES ✓"],
              [2, 4, "C₃ →⁴ C_F  YES ✓"],
            ],
            mid: 2,
            frames: [
              { call: "TEST(C₀, C_F, 8)", info: "returns YES ✓", reused: true },
            ],
            freed: 3,
            caption:
              "If this C₃ had failed, we would simply advance to the next S(n)-config C₃ in the same frame!",
          }),
      },
      body: "Result: deterministic space is (max depth O(S(n))) × (frame size O(S(n))) = O(S²(n)). Notice time blows up to 2^(O(S²(n))) because we re-test subproblems — Savitch trades exponential time for quadratic space!",
    },
  ];
}

// --- Immerman-Szelepcsenyi diagrams ---
function immermanSetsSvg() {
  return (
    box(460, 128, 860, 224, "#faf9fd", "#d3cde3", 18) +
    text(135, 42, "KON  (all configs of T)", ink, "", "17px") +
    box(485, 138, 720, 168, "#ffffff", "#b8addb", 16) +
    text(255, 78, "K(n)  (configs within space f(n))", purple, "", "17px") +
    box(515, 148, 535, 114, lilac, purple, 14) +
    text(390, 114, "D(w)  (reachable from C₀)", purple, "", "18px") +
    box(565, 162, 315, 60, mint, green, 12) +
    text(565, 162, "D₀ = {C₀} ⊆ D₁ ⊆ … ⊆ D_i ⊆ D(w)", green, "", "16px")
  );
}

function immermanInductiveSvg() {
  const layers = [
    [115, "D₀(w)", "|D₀| = 1", mint, green],
    [290, "D₁(w)", "N₁ = |D₁|", lilac, purple],
    [475, "Dᵢ(w)", "known Nᵢ", lilac, purple],
    [685, "Dᵢ₊₁(w)", "count Nᵢ₊₁", mint, green],
  ];
  let out =
    line("175 110 L 230 110 m -10 -7 l 10 7 l -10 7", ink, 2.5) +
    text(382, 110, "…", gray, "", "26px") +
    line("545 110 L 610 110 m -10 -7 l 10 7 l -10 7", purple, 3);
  layers.forEach(([x, top, bot, bg, fg]) => {
    out +=
      box(x, 110, 136, 94, bg, fg, 12) +
      text(x, 92, top, fg, "", "21px") +
      text(x, 126, bot, ink, "", "16px");
  });
  out +=
    box(460, 212, 820, 56, "#ffffff", "#d5c9f5", 10) +
    text(
      460,
      212,
      "For each C' ∈ K(n): verify all Nᵢ configs C ∈ Dᵢ(w)  →  is any C = C' or C ⊢ C' ?",
      purple,
      "",
      "17px",
    );
  return out;
}

// --- Translation / Padding diagrams ---
function paddingSvg() {
  return (
    box(138, 102, 210, 102, lilac, purple, 12) +
    text(138, 82, "1. Pad input x", purple, "", "19px") +
    text(138, 112, "x  ↦  x#ⁱ", ink, "", "18px") +
    text(138, 136, "|x#ⁱ| = |x|⁵", green, "", "16px") +
    line("245 102 L 298 102 m -10 -7 l 10 7 l -10 7", ink, 2.5) +
    box(440, 102, 274, 102, "#ffffff", purple, 12) +
    text(440, 78, "2. Check L ∈ NSPACE(n⁴)", purple, "", "18px") +
    text(440, 106, "M₂₀(x) uses |x|²⁰ = |x#ⁱ|⁴", ink, "", "16px") +
    text(440, 132, "⇒ L ∈ NSPACE(n³) via M₃", green, "", "16px") +
    line("579 102 L 632 102 m -10 -7 l 10 7 l -10 7", ink, 2.5) +
    box(768, 102, 260, 102, mint, green, 12) +
    text(768, 78, "3. Build M₁₅ on x", green, "", "18px") +
    text(768, 106, "Run M₃ on x#ⁱ (len |x|⁵)", ink, "", "16px") +
    text(768, 132, "Space: (|x|⁵)³ = |x|¹⁵ ✓", green, "", "17px") +
    text(
      460,
      212,
      "Conclusion:  NSPACE(n⁴) ⊆ NSPACE(n³)   ⇒   NSPACE(n²⁰) ⊆ NSPACE(n¹⁵)",
      purple,
      "",
      "20px",
    )
  );
}

function nspaceContraSvg() {
  const steps = [
    [130, 80, "NSPACE(n²⁰)", lilac, purple],
    [350, 80, "NSPACE(n¹⁵)", lilac, purple],
    [570, 80, "NSPACE(n¹²)", lilac, purple],
    [790, 80, "NSPACE(n⁹)", lilac, purple],
    [790, 192, "DSPACE(n¹⁸)", mint, green],
    [520, 192, "DSPACE(n²⁰)", mint, green],
    [230, 192, "NSPACE(n²⁰)", "#ffe6e6", "#b42318"],
  ];
  let out = "";
  out +=
    line("218 80 L 262 80 m -9 -6 l 9 6 l -9 6", purple, 2.5) +
    text(240, 34, "f = n⁵", purple, "", "14px") +
    line("438 80 L 482 80 m -9 -6 l 9 6 l -9 6", purple, 2.5) +
    text(460, 34, "⊆ n¹⁶, f = n⁴", purple, "", "14px") +
    line("658 80 L 702 80 m -9 -6 l 9 6 l -9 6", purple, 2.5) +
    text(680, 34, "f = n³", purple, "", "14px") +
    line("790 112 L 790 158 m -6 -9 l 6 9 l 6 -9", green, 2.8) +
    text(712, 136, "Savitch", green, "", "15px") +
    line("700 192 L 610 192 m 9 -6 l -9 6 l 9 6", green, 2.8) +
    text(655, 168, "⊊ Space Hier.", green, "", "14px") +
    line("430 192 L 320 192 m 9 -6 l -9 6 l 9 6", "#b42318", 2.8) +
    text(375, 168, "⊆", "#b42318", "", "18px");

  steps.forEach(([x, y, lbl, bg, bd]) => {
    out += box(x, y, 174, 54, bg, bd, 10) + text(x, y, lbl, bd, "", "19px");
  });
  out += text(
    460,
    244,
    "NSPACE(n²⁰)  ⊊  NSPACE(n²⁰)   ⇒   CONTRADICTION!   ∴  NSPACE(n³) ⊊ NSPACE(n⁴)",
    "#b42318",
    "",
    "17px",
  );
  return out;
}

// --- Lower-bound diagrams ---
function crossingSvg() {
  return (
    // Word 1
    text(84, 52, "Word 1 ∈ L", purple, "", "16px") +
    box(245, 52, 160, 44, lilac, purple, 8) +
    text(245, 52, "w₁", purple, "", "22px") +
    box(495, 52, 320, 44, "#ffffff", "#c8c2da", 8) +
    text(495, 52, "w₂  c  w₂ᴿ  w₁ᴿ", ink, "", "20px") +
    // Word 2
    text(84, 128, "Word 2 ∈ L", green, "", "16px") +
    box(245, 128, 160, 44, "#ffffff", "#c8c2da", 8) +
    text(245, 128, "w₃  (≠ w₁)", ink, "", "19px") +
    box(495, 128, 320, 44, mint, green, 8) +
    text(495, 128, "w₄  c  w₄ᴿ  w₃ᴿ", green, "", "20px") +
    // Cut line + identical crossing sequence
    `<line x1="330" y1="22" x2="330" y2="232" stroke="#b42318" stroke-width="2.5" stroke-dasharray="6 4"/>` +
    text(780, 90, "Same crossing", "#b42318", "", "17px") +
    text(780, 114, "sequence at cut!", "#b42318", "", "17px") +
    // Spliced word (contradiction!)
    text(84, 204, "Splice ∉ L", "#b42318", "", "16px") +
    box(245, 204, 160, 44, lilac, purple, 8) +
    text(245, 204, "w₁", purple, "", "22px") +
    box(495, 204, 320, 44, mint, green, 8) +
    text(495, 204, "w₄  c  w₄ᴿ  w₃ᴿ", green, "", "20px") +
    text(780, 204, "Accepted! ✗", "#b42318", "", "19px")
  );
}

function transMatrixSvg() {
  return (
    // Input tape with suffix u
    text(115, 56, "Input w_k", ink, "", "18px") +
    box(295, 56, 200, 46, "#ffffff", "#c8c2da", 8) +
    text(295, 56, "prefix", gray, "", "19px") +
    box(535, 56, 260, 46, lilac, purple, 8) +
    text(535, 56, "suffix  u", purple, "", "21px") +
    `<line x1="400" y1="22" x2="400" y2="230" stroke="${purple}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
    // Trajectory 1: stays inside u -> 1*
    `<path d="M 400 116 Q 530 100 620 124" fill="none" stroke="${green}" stroke-width="3"/>` +
    text(
      535,
      100,
      "Tⁿ(i, j) = 1*   (reaches state j inside u)",
      green,
      "",
      "16px",
    ) +
    // Trajectory 2: enters u in i, first exits left in j -> *1
    `<path d="M 400 156 C 590 156, 590 206, 360 206" fill="none" stroke="${purple}" stroke-width="3"/>` +
    line("374 198 L 358 206 L 374 214", purple, 3) +
    text(
      535,
      182,
      "Tⁿ(i, j) = *1   (first exits u left in state j)",
      purple,
      "",
      "16px",
    ) +
    // Matrix badge on right
    box(795, 134, 190, 146, "#ffffff", "#d5c9f5", 12) +
    text(795, 92, "Matrix Tⁿ_{r×r}", purple, "", "18px") +
    text(795, 128, "r = q · k · tᵏ", ink, "", "17px") +
    text(795, 160, "≤ 4^(r²) distinct", green, "", "16px") +
    text(795, 186, "matrices total", ink, "", "15px")
  );
}

// --- Gap & Speedup diagrams ---
function gapLineSvg() {
  const pts = [
    [130, "S₁"],
    [205, "S₂"],
    [275, "S₃"],
    [685, "S₄"],
    [770, "S₅"],
    [835, "S_p"],
  ];
  let out =
    // Empty gap band (m, 2^m]
    box(480, 118, 286, 124, "#e9f9f3", green, 14) +
    text(480, 78, "EMPTY GAP  (m, 2ᵐ]", green, "", "19px") +
    text(480, 108, "ZERO halting/looping", ink, "", "16px") +
    text(480, 132, "runs of M₁…M_n stop here!", ink, "", "16px") +
    // Main space axis
    line("52 162 L 875 162 m -10 -7 l 10 7 l -10 7", ink, 2.8) +
    // m and 2^m markers
    line("337 148 L 337 182", purple, 3.2) +
    text(337, 206, "m = S(n)", purple, "", "19px") +
    line("623 148 L 623 182", purple, 3.2) +
    text(623, 206, "2ᵐ = 2^S(n)", purple, "", "19px");
  pts.forEach(([x, lbl]) => {
    out +=
      circle(x, 162, 8, purple, "#ffffff") +
      text(x, 136, lbl, purple, "", "16px");
  });
  out += text(
    460,
    240,
    "Every M_i (i ≤ n) that stays ≤ 2^S(n) MUST actually stay ≤ S(n)!",
    green,
    "",
    "17px",
  );
  return out;
}

function speedupLadderSvg() {
  const steps = [
    [130, 62, "M₁", "Time T₁(n)", lilac, purple],
    [350, 104, "M₂", "f(T₂(n)) ≤ T₁(n)", lilac, purple],
    [570, 146, "M₃", "f(T₃(n)) ≤ T₂(n)", mint, green],
    [790, 188, "M₄ …", "f(T₄(n)) ≤ T₃(n)", mint, green],
  ];
  let out = "";
  for (let i = 0; i < 3; i++) {
    const [x1, y1] = steps[i],
      [x2, y2] = steps[i + 1];
    out += line(
      `${x1 + 88} ${y1 + 12} L ${x2 - 88} ${y2 - 12} m -12 -2 l 12 2 l -7 -11`,
      ink,
      2.5,
    );
  }
  steps.forEach(([x, y, name, bound, bg, fg]) => {
    out +=
      box(x, y, 174, 68, bg, fg, 12) +
      text(x, y - 13, name, fg, "", "21px") +
      text(x, y + 15, bound, ink, "", "15px");
  });
  out += text(
    290,
    224,
    "Infinite chain of f-faster machines (for almost all n)  →  NO optimal algorithm for L!",
    purple,
    "",
    "17px",
  );
  return out;
}

// =========================================================================
// COMPLEXITY THEOREMS CHAPTER (7 lessons)
// =========================================================================
const theoremLessons = [
  lesson(
    "Det. vs. Nondet.",
    ["Time → Time", "Space → Time", "Class Map"],
    [
      [
        s2(10),
        "Deterministic vs. Nondeterministic",
        "Every deterministic TM is a special case of a nondeterministic TM.",
        () => tree(-1),
        "Immediately DSPACE(f(n)) ⊆ NSPACE(f(n)) and DTIME(f(n)) ⊆ NTIME(f(n)). In reverse, a deterministic simulator must search the computation tree (branching factor d, depth f(n)) to find an accepting leaf or rule them all out.",
      ],
      [
        s2(11),
        "BFS Simulation · Layer by Layer",
        "Generate every reachable configuration at depth i before moving to depth i + 1.",
        () => tree(2),
        "Depth i has at most dⁱ nodes, each taking O(i + log n) bits. Summing gives T_D(n) = O(∑ (i + log n)·dⁱ) = O(D^(f(n)+log n)) and S_D(n) = O(S_N(n)·d^(T_N(n))). BFS finds the shortest accepting run without knowing f(n), but uses exponential space.",
      ],
      [
        s2(12),
        "Constructible Bounds",
        "To enforce a budget f(n) or loop to depth f(n), a TM must be able to compute f(n) within that budget.",
        table(
          "Definition|What a deterministic TM must do on every input of length n",
          "Space-constructible S(n)|Use ≤ S(n) cells on every work tape, and exactly S(n) cells on tape 1",
          "Time-constructible T(n)|Halt in exactly T(n) steps (Hopcroft–Ullman), or write T(n) in binary in T(n) / O(T(n)) time",
        ),
        "Almost all natural functions (log n, n, n², 2ⁿ, n!) are constructible. Constructibility rules out pathological computable functions like the one in Borodin's Gap Theorem!",
      ],
      [
        s2(13),
        "Theorem · DFS Replay (NTIME → DSPACE)",
        "For constructible f(n), try choice strings α ∈ {1,…,d}^f(n) one route at a time.",
        () => tree(3),
        "Replaying each α reuses the same O(f(n)) work space! That proves BOTH NTIME(f(n)) ⊆ ⋃ₑ DTIME(e^(f(n))) and NTIME(f(n)) ⊆ DSPACE(f(n)). (If every branch halts, iterative deepening f = 1, 2, … even avoids needing constructibility!)",
      ],
    ],
    [
      [
        s3(6),
        "Theorem · Space to Time (NSPACE → DTIME)",
        "Any f(n)-space NTM has at most #(N) = c^(f(n)+log n) distinct configurations.",
        configGraphSvg,
        "Theorem: For constructible f(n), NSPACE(f(n)) ⊆ ⋃ₑ DTIME(e^(f(n))). A deterministic TM searches the virtual configuration graph G: generating neighbors costs O(f + log n), checking visited costs O(#(N)(f + log n)), so total time is O(#(N)²(f + log n)²) = O(e^(f(n))).",
      ],
      [
        s3(2),
        "Summary · Det. vs. Nondet. Bounds",
        "All fundamental simulations between deterministic and nondeterministic time & space.",
        table(
          "Direction|Theorem / Inclusion|Key mechanism",
          "Trivial|DTIME(f) ⊆ NTIME(f),  DSPACE(f) ⊆ NSPACE(f)|Branching factor d = 1",
          "NTIME → DTIME|NTIME(f) ⊆ ⋃ₑ DTIME(e^f)|BFS or DFS over d^f branches",
          "NTIME → DSPACE|NTIME(f) ⊆ DSPACE(f)|DFS choice-string replay",
          "NSPACE → DTIME|NSPACE(f) ⊆ ⋃ₑ DTIME(e^f)|Search virtual config graph G",
          "NSPACE → DSPACE|NSPACE(S) ⊆ DSPACE(S²)|Savitch's Theorem (next!)",
        ),
        "Notice the striking asymmetry: eliminating nondeterminism in TIME costs an exponential blowup (as far as we know), whereas eliminating nondeterminism in SPACE costs only a quadratic blowup (Savitch)!",
      ],
    ],
    [
      [
        s3(9),
        "The Complexity Class Map",
        "Combining all simulations with Space and Time Hierarchy Theorems.",
        classMapSvg,
        "Every inclusion along the chain follows from our simulations (with PSPACE = NPSPACE from Savitch). Hierarchy theorems prove NL ⊊ PSPACE and P ⊊ EXP, while L ⊊? NP and P ⊊? PSPACE remain famous open problems.",
      ],
    ],
  ),

  lesson(
    "Savitch's Theorem",
    ["Statement", "TEST Trace", "Space Cost"],
    [
      [
        s3(8),
        "Savitch's Theorem",
        "Nondeterministic space can be simulated deterministically with only quadratic overhead.",
        thmCard(
          "Savitch's Theorem (1970)",
          "NSPACE(S(n))  ⊆  DSPACE(S²(n))",
          "Assuming S(n) ≥ log n is space-constructible. Immediate corollaries:  PSPACE = NPSPACE  and  NL ⊆ DSPACE(log² n).",
        ),
        "Unlike BFS (which stores whole layers of size c^S(n)) or DFS on the config graph (which needs a visited table of size c^S(n)), Savitch tests reachability recursively while reusing space across halves!",
      ],
      [
        s3(7),
        "Configuration Count & Setup Questions",
        "M_N has k work tapes, q states, t tape symbols, and space bound S(n) ≥ log n.",
        thmCard(
          "Reachability Reduction",
          "#(n) ≤ q(n + 2)[(S(n) + 1) t^S(n)]ᵏ ≤ c^S(n)",
          "w ∈ L(M_N)  ⇔  ∃ accepting config C_F such that  TEST(C₀, C_F, #(n)) = 1.  (An accepting path never needs to repeat a configuration, so length ≤ #(n).)",
          "green",
        ),
        "Answering the two slide questions: (1) '// odkiaľ vieme S(n)?' — from space-constructibility, we mark S(n) cells first. (2) '// ako získame C_F?' — either modify M_N to erase tapes and park heads at 0 before accepting (making C_F unique), or loop over all S(n)-bounded accepting configs C_F.",
      ],
    ],
    savitchTraceSlides(),
    [
      [
        s3(8),
        "Why Space Is O(S²(n))",
        "Counting the exact tape space used by the deterministic stack simulation of TEST.",
        table(
          "Resource|Formula|Bound",
          "Max path length #(n)|q(n+2)[(S+1)t^S]^k|≤ c^S(n)",
          "Max recursion depth|⌈log₂ #(n)⌉ + 1|O(S(n))",
          "One stack frame|C₁, C₂, C₃, step count i, phase|O(S(n))",
          "Peak space (depth × frame)|O(S(n)) × O(S(n))|O(S²(n))",
        ),
        "Because the second recursive call TEST(C₃, C₂, ⌊i/2⌋) reuses the cells freed by the first call, total space is linear in depth rather than number of calls. Thus for any polynomial S(n) = n^k, S²(n) = n^(2k) is still polynomial → PSPACE = NPSPACE!",
      ],
    ],
  ),

  lesson(
    "Immerman–Szelepcsényi",
    ["Theorem", "Known Count", "Inductive Count"],
    [
      [
        s3(10),
        "Immerman–Szelepcsényi Theorem",
        "Nondeterministic space classes are closed under complement!",
        thmCard(
          "Immerman–Szelepcsényi Theorem (1987 / 1988)",
          "NSPACE(f(n))  =  coNSPACE(f(n))",
          "For every space-constructible f(n) ≥ log n.  In particular,  NL = coNL  (s-t non-reachability is in NL!).",
        ),
        "For deterministic classes, complementing is trivial (flip accept/reject). For nondeterministic machines, flipping leaves fails because ONE rejecting path doesn't prove NO accepting path exists. Inductive counting solves this in O(f(n)) space!",
      ],
      [
        s3(10),
        "The Four Configuration Sets",
        "For a fixed f(n)-space NTM T and input w of length n:",
        immermanSetsSvg,
        "KON = all configurations of T; K(n) = configurations using ≤ f(n) space (|K(n)| ≤ c^f(n)); D(w) = configurations reachable from C₀ on w; Dᵢ(w) = configurations reachable in at most i steps. Note D(w) = D_{|K(n)|}(w).",
      ],
    ],
    [
      [
        s4(2),
        "Step 1 · Deciding w ∉ L Given |D(w)|",
        "Suppose an oracle handed us the exact number N = |D(w)| of reachable configurations.",
        thmCard(
          "Certifying Non-Acceptance with N = |D(w)|",
          "Loop C ∈ K(n): guess if C ∈ D(w); verify path; reject if C accepts; count++",
          "After scanning all C ∈ K(n):  ACCEPT w ∉ L  iff  count == N!",
          "green",
        ),
        "Why can't a lying branch falsely accept when w ∈ L? To reach count == N, the branch MUST guess YES and exhibit a valid path for EVERY single configuration in D(w) — including any accepting one, which triggers immediate rejection!",
      ],
    ],
    [
      [
        s4(2),
        "Step 2 · Inductive Counting |Dᵢ| → |Dᵢ₊₁|",
        "We don't have an oracle — so compute N₀, N₁, …, N<sub>|K(n)|</sub> = |D(w)| iteratively!",
        immermanInductiveSvg,
        "Start with N₀ = |D₀(w)| = 1 (only C₀). Given Nᵢ = |Dᵢ(w)|, test each candidate C' ∈ K(n): scan all C ∈ K(n), verify all Nᵢ elements of Dᵢ(w) (using ≤ i-step paths), and flag if any C = C' or C ⊢ C'. If we verified all Nᵢ elements, we know with certainty whether C' ∈ Dᵢ₊₁(w)!",
      ],
      [
        s4(2),
        "Why It Fits in O(f(n)) Space",
        "We never store the sets Dᵢ(w) — only counters and a few configurations at a time!",
        table(
          "Stored variable|Range|Bits needed",
          "Step index i & counters Nᵢ, Nᵢ₊₁, seen|0 … &#124;K(n)&#124; ≤ c^f(n)|O(f(n))",
          "Current candidate C' and test config C|Elements of K(n)|O(f(n))",
          "Active config along guessed path|Element of K(n)|O(f(n))",
          "Total nondeterministic space|Constant # of O(f(n)) items|O(f(n))",
        ),
        "Every counter is bounded by |K(n)| ≤ c^f(n), so it fits in O(f(n)) bits! Computing Nᵢ₊₁ overwrites Nᵢ−₁, so we only ever hold two counts at once.",
      ],
    ],
  ),

  lesson(
    "Space & Time Hierarchies",
    ["Space Hierarchy", "Diagonal Proof", "Time Hierarchy"],
    [
      [
        s2(15),
        "Space Hierarchy Theorem",
        "A constant factor vanishes by space compression — a little-o gap strictly separates classes.",
        thmCard(
          "Deterministic Space Hierarchy Theorem",
          "log n ≤ S₁(n) = o(S₂(n))  ⇒  DSPACE(S₁(n)) ⊊ DSPACE(S₂(n))",
          "Requires S₂(n) to be space-constructible. Little-o means lim_{n→∞} S₁(n)/S₂(n) = 0.",
        ),
        "For example, DSPACE(log n) ⊊ DSPACE(log² n) ⊊ DSPACE(n) ⊊ DSPACE(n²). We prove strict inclusion by constructing a single diagonal language L = L(M₂) in DSPACE(S₂) that disagrees with every S₁-space TM M₁.",
      ],
      [
        s2(14),
        "Prefix Encoding 1*⟨M⟩",
        "Encode every transition δ(qⱼ, aₖ, aₗ) = (qₘ, dᵣ, aₛ, dₜ) in unary-separated binary.",
        thmCard(
          "Prefix Code of a TM M",
          "w = 1* · 111 kód₁ 11 kód₂ 11 … 11 kódₕ 111",
          "kódᵢ = 0ʲ 1 0ᵏ 1 0ˡ 1 0ᵐ 1 0ʳ 1 0ˢ 1 0ᵗ.  Leading 1* padding gives arbitrarily long inputs w all naming the exact same machine M!",
          "green",
        ),
        "Padding with leading ones is essential: for any fixed M₁, we can pick a padded code w = 1^m⟨M₁⟩ long enough that S₂(|w|) dwarfs M₁'s constant tape/alphabet simulation overhead.",
      ],
    ],
    [
      [
        s2(16),
        "The Diagonal Machine M₂",
        "On input w of length n, M₂ guarantees L(M₂) ∈ DSPACE(S₂(n)) by three rules:",
        table(
          "Rule|Action of M₂ on input w (&#124;w&#124; = n)",
          "(i) Space fence|Mark S₂(n) work cells (using constructibility); reject if simulation ever exceeds S₂(n)",
          "(ii) Syntax check|If w is not a valid prefix code 1*⟨M₁⟩, reject",
          "(iii) Flip answer|Simulate M₁ on w for at most 2^S₂(n) steps; ACCEPT w ⇔ M₁ does NOT accept within 2^S₂(n) steps",
        ),
        "Rule (i) enforces L(M₂) ∈ DSPACE(S₂(n)) unconditionally. The S₂(n)-bit step counter in rule (iii) guarantees M₂ always halts — even if M₁ enters an infinite loop!",
      ],
      [
        s2(17),
        "Proof by Contradiction · L ∉ DSPACE(S₁)",
        "Suppose for contradiction that some k-tape, q-state, t-symbol S₁-space TM M₁ decides L(M₂).",
        thmCard(
          "Two Inequalities That Hold for Large Padded n = |1^m⟨M₁⟩|",
          "(1) (n+2) q [(S₁+1) t^S₁]ᵏ ≤ 2^S₂(n)     and     (2) k · t · S₁(n) ≤ S₂(n)",
          "Because S₁(n) = o(S₂(n)) and S₁(n) ≥ log n, both (1) and (2) hold for infinitely many n!",
        ),
        "(1) guarantees M₂'s 2^S₂ step clock exceeds M₁'s maximum non-looping run, so M₂ never cuts off a late acceptance. (2) guarantees M₁'s simulation fits inside M₂'s S₂ space fence. Hence on w = 1^m⟨M₁⟩, M₂ accepts iff M₁ rejects → L(M₁) ≠ L(M₂), contradiction!",
      ],
    ],
    [
      [
        s2(18),
        "Infinite Space Hierarchy & Time Hierarchy",
        "There is no hardest decidable language — and time has an analogous hierarchy with a log factor.",
        thmCard(
          "Deterministic Time Hierarchy Theorem",
          "n ≤ T₁(n),  T₁(n) log T₁(n) = o(T₂(n))  ⇒  DTIME(T₁(n)) ⊊ DTIME(T₂(n))",
          "Requires T₂(n) time-constructible. Also for space: even the tower-of-twos S(n) = 2^(2^…^2) is space-constructible, so the space hierarchy is infinite!",
          "green",
        ),
        "Why does Time Hierarchy need T₁ log T₁ instead of just T₁? Because the universal diagonalizer M₂ has a FIXED number of tapes, while M₁ can have arbitrarily many k tapes — simulating M₁ via Hennie–Stearns on 2 tapes adds the O(log T₁) factor!",
      ],
    ],
  ),

  lesson(
    "Translation & NSPACE",
    ["Padding (Claim A)", "Translation", "NSPACE Hierarchy"],
    [
      [
        s4(3),
        "Claim A & Translational Theorem",
        "Padding lets us translate any hypothetical collapse upward to larger space bounds!",
        thmCard(
          "Translational Theorem (Translačná veta)",
          "NSPACE(S₁(n)) ⊆ NSPACE(S₂(n))  ⇒  NSPACE(S₁(f(n))) ⊆ NSPACE(S₂(f(n)))",
          "For space-constructible S₁, S₂, f with S₂(n) ≥ n, f(n) ≥ n.  Concrete warm-up (Claim A):  NSPACE(n⁴) ⊆ NSPACE(n³) ⇒ NSPACE(n²⁰) ⊆ NSPACE(n¹⁵).",
        ),
        "Why do we need translation for NSPACE? Ordinary diagonalization flips accept/reject, which is tricky on nondeterministic TMs. Translation lets us turn a tiny hypothetical NSPACE collapse into a HUGE collapse that breaks Savitch + DSPACE Hierarchy!",
      ],
      [
        s4(4),
        "Proof of Claim A · Padding („nafúknutie“)",
        "Assume NSPACE(n⁴) ⊆ NSPACE(n³). Take any L₂₀ ∈ NSPACE(n²⁰) decided by NTM M₂₀.",
        paddingSvg,
        "Define the padded language L = {x#ⁱ | x ∈ L₂₀, |x#ⁱ| = |x|⁵}. Checking |x#ⁱ| = |x|⁵ and running M₂₀(x) uses |x|²⁰ = (|x|⁵)⁴ = |x#ⁱ|⁴ space, so L ∈ NSPACE(n⁴) ⊆ NSPACE(n³) via some M₃. Then M₁₅ pads x to length |x|⁵ and runs M₃ in space (|x|⁵)³ = |x|¹⁵!",
      ],
    ],
    [
      [
        s4(5),
        "Claim B · NSPACE(n³) ⊊ NSPACE(n⁴)",
        "Prove strictness by contradiction: assume NSPACE(n⁴) ⊆ NSPACE(n³), then apply Translation 3 times!",
        nspaceContraSvg,
        "Applying Translation with f(n) = n³, n⁴, n⁵ collapses NSPACE(n²⁰) all the way down to NSPACE(n⁹): n²⁰ → n¹⁵ ⊆ n¹⁶ → n¹² → n⁹! Savitch puts NSPACE(n⁹) inside DSPACE(n¹⁸), and Space Hierarchy gives DSPACE(n¹⁸) ⊊ DSPACE(n²⁰) ⊆ NSPACE(n²⁰) — contradiction!",
      ],
    ],
    [
      [
        s4(3),
        "General NSPACE Hierarchy Theorem",
        "The same translation + Savitch + DSPACE Hierarchy trick generalizes to any polynomial gap.",
        thmCard(
          "Nondeterministic Space Hierarchy Theorem",
          "∀ ε > 0,  r ≥ 0:     NSPACE(nʳ)  ⊊  NSPACE(n^(r+ε))",
          "Proved by iterating Translation enough times until the gap exceeds Savitch's square factor — or directly via diagonalization using Immerman–Szelepcsényi!",
          "green",
        ),
        "Notice how all the big theorems interlock: Translation amplifies a tiny collapse (n⁴ vs n³) until it beats Savitch's quadratic penalty (n⁹ → n¹⁸ < n²⁰), where the deterministic Space Hierarchy Theorem delivers the contradiction!",
      ],
    ],
  ),

  lesson(
    "Lower-Bound Methods",
    ["Crossing Seq.", "Transition Matrix"],
    [
      [
        s3(4),
        "Crossing Sequences · 1-Tape Time Lower Bound",
        "Consider palindromes L = {wcwᴿ | w ∈ {a,b}⁺} on a 1-tape TM.",
        crossingSvg,
        "A crossing sequence at a boundary records the sequence of TM states every time the head crosses that boundary. Two words w₁w₂cw₂ᴿw₁ᴿ and w₃w₄cw₄ᴿw₃ᴿ with |w₁| = |w₃| and w₁ ≠ w₃ CANNOT have the same crossing sequence — otherwise splicing accepts w₁w₄cw₄ᴿw₃ᴿ ∉ L!",
      ],
      [
        s3(4),
        "Counting Crossing Sequences → Ω(n²)",
        "How many distinct crossing sequences of length ≤ ℓ can exist for a TM with q states?",
        thmCard(
          "Quadratic 1-Tape Lower Bound (Hennie)",
          "L = {wcwᴿ | w ∈ {a,b}⁺}  requires  Ω(n²)  time on any 1-tape TM",
          "There are 2^k distinct prefixes w₁ of length k, but at most O(q^ℓ) crossing sequences of length ≤ ℓ → average crossing length is Ω(k) across Ω(n) boundaries → Ω(n²) total steps!",
          "green",
        ),
        "On a 2-tape TM, L = {wcwᴿ} takes only O(n) time (copy w to tape 2, compare backwards). This is the classic proof that reducing 2 tapes to 1 tape truly requires squaring time in the worst case!",
      ],
    ],
    [
      [
        s3(5),
        "Transition Matrices · Space Lower Bound",
        "Summarize how a space-bounded TM interacts with a suffix u using an r × r matrix Tⁿ.",
        transMatrixSvg,
        "Let r be the number of distinct work-tape memory states (TM state + work tape contents + work head position). Entry Tⁿ(i, j) has two bits: '1*' if entering u in memory state i reaches state j without leaving u, and '*1' if entering u in state i first exits u leftward in state j.",
      ],
      [
        s3(5),
        "Shortest Witness w_k & Ω(log log n)",
        "Let w_k (length n_k) be the SHORTEST word on which the TM uses at least k work cells.",
        thmCard(
          "Non-Regular Space Lower Bound",
          "No two distinct suffixes of w_k can have the same transition matrix Tⁿ",
          "Otherwise deleting the substring between them produces a strictly shorter word with identical work-tape behavior — still using ≥ k cells! Since ≤ 4^(r²) matrices exist (r = q·k·t^k), n_k ≤ 2^(2^O(k)) ⇒ S(n) = Ω(log log n).",
        ),
        "Why Ω(log log n)? One exponential comes from the number of work-tape states r = q·k·t^k, and the SECOND exponential comes from counting 4^(r²) distinct r × r transition matrices! Any non-regular language needs at least Ω(log log n) space.",
      ],
    ],
  ),

  lesson(
    "Gap & Speedup Theorems",
    ["Gap Theorem", "Gap Proof", "Speedup Theorem"],
    [
      [
        s4(6),
        "Borodin's Gap Theorem",
        "Without constructibility, arbitrarily huge resource increases can add ZERO new languages!",
        thmCard(
          "Borodin's Gap Theorem (1972)",
          "∀ recursive g(n) ≥ n,  ∃ recursive S(n) ≥ n:   DSPACE(S(n)) = DSPACE(g(S(n)))",
          "Special case proved in full on the next slides:  ∃ recursive S(n) ≥ n  such that  DSPACE(S(n)) = DSPACE(2^S(n)).",
        ),
        "Take g(n) = 2ⁿ or even a tower of exponentials! Even though 2^S(n) is astronomically larger than S(n), there exists a computable space bound S(n) where no DTM stops between S(n) and 2^S(n) — so the two complexity classes are identical!",
      ],
      [
        s4(7),
        "Constructing the Empty Gap (m, 2ᵐ]",
        "Fix an effective enumeration M₁, M₂, … of all DTMs. For a given n, look at M₁…M_n on all x ∈ {0,1}ⁿ.",
        gapLineSvg,
        "Let S₁ < S₂ < … < S_p be all distinct space usages at the moment some M_i (i ≤ n) halts or enters a loop on some x ∈ {0,1}ⁿ. We want an integer m ≥ n such that NO S_j falls in (m, 2ᵐ] — i.e., for every j, either S_j ≤ m or 2ᵐ < S_j!",
      ],
    ],
    [
      [
        s4(8),
        "Why Finding m Always Halts (S Is Recursive)",
        "We don't know {S₁,…,S_p} in advance — so test m = n, n+1, … while simulating in parallel!",
        table(
          "For candidate m & step t|Condition checked for ALL i ≤ n and ALL x ∈ {0,1}ⁿ",
          "Case A (stays small)|M_i(x) already halted OR looped within t steps using ≤ m space",
          "Case B (already escaped)|M_i(x) has ALREADY used > 2ᵐ space by step t",
          "Stop rule|If EVERY pair (M_i, x) satisfies Case A or Case B → output S(n) := m!",
        ),
        "Why MUST this search terminate? Because {S₁,…,S_p} is FINITE! Every pair (M_i, x) either halts/loops with space ≤ S_p (detectable in finite time t!) or uses unbounded space (eventually > 2^max(n, S_p)). Thus m = max(n, S_p) is guaranteed to pass → S(n) is computable (recursive)!",
      ],
      [
        s4(9),
        "Proof of Equality · DSPACE(2^S) = DSPACE(S)",
        "Clearly DSPACE(S(n)) ⊆ DSPACE(2^S(n)). Now prove the reverse inclusion!",
        thmCard(
          "Verifying DSPACE(2^S(n)) ⊆ DSPACE(S(n))",
          "L ∈ DSPACE(2^S) ⇒ ∃ M_k with S(x) ≤ 2^S(n)  ⇒  ∀ n ≥ k: S(x) = S_j ≤ m = S(n)",
          "For every n ≥ k, machine M_k was included in the test that chose m = S(n)! Since M_k(x) halts with space ≤ 2ᵐ, the empty gap (m, 2ᵐ] forces S(x) ≤ m = S(n).",
          "green",
        ),
        "Finitely many short inputs |x| < k are handled by a lookup table, so L ∈ DSPACE(S(n))! Why doesn't this contradict the Space Hierarchy Theorem? Because S(n) is recursive, NOT space-constructible — computing S(n) simulates machines up to 2^S(n) space!",
      ],
    ],
    [
      [
        s4(10),
        "Blum's Speedup Theorem",
        "There exist decidable languages with NO optimal algorithm — every program can be arbitrarily beaten!",
        thmCard(
          "Blum's Speedup Theorem (1967)",
          "∀ recursive f(n) ≥ n², ∃ recursive L:  ∀ TM M for L in time T(n), ∃ TM M' for L in time T'(n) with  f(T'(n)) ≤ T(n)  a.e.",
          "'a.e.' = for almost all n (all sufficiently large n). Even for f(t) = 2^t, EVERY decider for L has an exponentially faster competitor!",
        ),
        "Notice this is vastly stronger than Linear Speedup (cT): here f can be n², 2ⁿ, or a tower of twos! The catch: each faster machine M' is larger (higher constant/code size) and only beats M past a larger threshold n₀, so there is no single uniform fastest TM.",
      ],
      [
        s4(10),
        "No Optimal Algorithm · Four Theorems Compared",
        "Visualize Blum's infinite chain of faster machines and contrast all four bound theorems.",
        speedupLadderSvg,
        "Linear Speedup (T → cT) works for EVERY language by packing symbols. Hierarchy Theorems separate classes when the larger bound is CONSTRUCTIBLE. Gap Theorem shows NON-constructible bounds create huge empty bands. Blum's Speedup builds a language with no best TM at all!",
      ],
    ],
  ),
];
