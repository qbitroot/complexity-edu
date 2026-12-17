const tm = (p) => ["slidy_2_tlac.pdf", "Turing machines", p];
const ram = (p) => ["1_MRAM_TS_ slidy.pdf", "RAM & MRAM", p];
const hs = (p) => ["HennieStearns66.pdf", "Hennie & Stearns", p];
const formula = (a, b) => `<div class="formula">${a}<small>${b}</small></div>`;
const thmCard = (tag, eq, sub = "", cls = "") =>
  `<div class="thm-card${cls ? " " + cls : ""}"><span class="thm-tag">${tag}</span><div class="thm-eq">${eq}</div>${sub ? `<div class="thm-sub">${sub}</div>` : ""}</div>`;
function table(...rows) {
  return (
    "<table>" +
    rows
      .map((r, i) => {
        const tag = i ? "td" : "th";
        return (
          "<tr>" +
          r
            .split("|")
            .map((s) => `<${tag}>${s}</${tag}>`)
            .join("") +
          "</tr>"
        );
      })
      .join("") +
    "</table>"
  );
}
function lesson(name, tabs, ...groups) {
  const slides = [],
    starts = [];
  for (const group of groups) {
    starts.push(slides.length);
    for (const entry of group) {
      if (Array.isArray(entry)) {
        const [source, title, prompt, visual, body, viewBox] = entry;
        slides.push({ source, title, prompt, visual, body, viewBox });
      } else slides.push(entry);
    }
  }
  const icons =
    tabs.length === 4 ? ["bulb", "code", "code", "code"] : undefined;
  return { name, tabs, icons, starts, slides };
}

const HS_ALGO = [
  "0  Write H; if head stays: done",
  "4  Scan left to 1st nonempty Lᵢ",
  "5  if Lᵢ.upper is full:",
  "     copy Lᵢ.upper → Tape 2",
  "   else:",
  "     copy Lᵢ.lower → Tape 2",
  "   Fill Lᵢ₋₁…L₁ lower from Tape 2",
  "   Swap last Tape 2 char with H",
  "6  Append R₁…Rᵢ₋₁ (up,lo) → Tape 2",
  "   Fill R₁…Rᵢ₋₁ lower from Tape 2",
  "   if Rᵢ.lower is empty:",
  "     put rest in Rᵢ.lower",
  "   else:",
  "     put rest in Rᵢ.upper",
  "   Clear Tape 2 & return to H",
];

function algoHtml(debug) {
  const live = new Set(debug.lines || []);
  const skip = new Set(debug.skip || []);
  const fmt = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replace(/\b(if|else|done)\b/g, "<b>$1</b>");
  const headName =
    debug.head == null
      ? "—"
      : ["L3", "L2", "L1", "H", "R1", "R2", "R3"][debug.head];
  const chips = [
    `i = <b>${debug.order ?? "?"}</b>`,
    `head = <b>${headName}</b>`,
    `Tape 2 = <b>${debug.copy ? `"${debug.copy}"` : "empty"}</b>`,
  ]
    .map((c) => `<span>${c}</span>`)
    .join("");
  const badge = debug.branch ? `${debug.branch}` : "Head ← · Pull →";
  const rows = HS_ALGO.map((line, idx) => {
    const isLive = live.has(idx),
      isSkip = skip.has(idx);
    const cls = `algo-line${isLive ? " live" : ""}${isSkip ? " skip" : ""}`;
    return `<div class="${cls}"><span class="g">${isLive ? "▶" : ""}</span><span>${fmt(line)}</span></div>`;
  }).join("");
  return `<div class="algo-box"><div class="algo-head"><span>Rules 4–6</span><span>${badge}</span></div><div class="algo-watch">${chips}</div><div class="algo-lines">${rows}</div></div>`;
}

function codePanelHtml(cfg) {
  const { title, badge, watch = [], code, lines = [], skip = [] } = cfg;
  const live = new Set(lines);
  const dim = new Set(skip);
  const fmt = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replace(/\b(if|else|for|each|and|or|then|return|done)\b/g, "<b>$1</b>");
  const chips = watch.map((c) => `<span>${c}</span>`).join("");
  const rows = code
    .map((lineStr, idx) => {
      const isLive = live.has(idx),
        isSkip = dim.has(idx);
      const cls = `algo-line${isLive ? " live" : ""}${isSkip ? " skip" : ""}`;
      return `<div class="${cls}"><span class="g">${isLive ? "▶" : ""}</span><span>${fmt(lineStr)}</span></div>`;
    })
    .join("");
  return `<div class="algo-box"><div class="algo-head"><span>${title}</span><span>${badge}</span></div>${chips ? `<div class="algo-watch">${chips}</div>` : ""}<div class="algo-lines">${rows}</div></div>`;
}

function renderMachine(l, s, i) {
  if (s.debug) {
    const art = `<svg viewBox="0 0 880 340" role="img" aria-label="${s.prompt}">${hsTape(s.debug)}</svg>`;
    $("section").innerHTML =
      `<article class="machine debug"><div class="eyebrow">${pad(i + 1)} · ${l.name}</div><h1>${s.title}</h1><p>${s.prompt}</p><div class="debug-grid">${algoHtml(s.debug)}<figure>${art}</figure></div><div class="note"><div class="bulb">${icon("play")}</div><p>${s.body}</p></div></article>`;
    return;
  }
  if (s.trace) {
    const vb = s.viewBox || "0 0 880 340";
    const art = `<svg viewBox="${vb}" role="img" aria-label="${s.prompt}">${s.trace.svg()}</svg>`;
    $("section").innerHTML =
      `<article class="machine debug"><div class="eyebrow">${pad(i + 1)} · ${l.name}</div><h1>${s.title}</h1><p>${s.prompt}</p><div class="debug-grid">${codePanelHtml(s.trace)}<figure>${art}</figure></div><div class="note"><div class="bulb">${icon("play")}</div><p>${s.body}</p></div></article>`;
    return;
  }
  const vb = s.viewBox || "0 0 920 260";
  const art =
    typeof s.visual === "function"
      ? `<svg viewBox="${vb}" role="img" aria-label="${s.prompt}">${s.visual()}</svg>`
      : s.visual;
  $("section").innerHTML =
    `<article class="machine"><div class="eyebrow">${pad(i + 1)} · ${l.name}</div><h1>${s.title}</h1><p>${s.prompt}</p><figure>${art}</figure><div class="note"><div class="bulb">${icon("bulb")}</div><p>${s.body}</p></div></article>`;
}

function strip(label, items, y, active) {
  const w = Math.min(172, 735 / items.length);
  return (
    text(88, y, label, purple, "tiny") +
    draw(items, (v, i) => {
      const x = 538 + (i - (items.length - 1) / 2) * w,
        on = i === active;
      return (
        box(x, y, w - 7, 50, on ? lilac : "white", on ? purple : "#cec9dd", 8) +
        text(x, y, v, on ? purple : ink, "", v.length > 6 ? "20px" : "25px")
      );
    })
  );
}
const registers = (write, move) => () =>
  strip("Address", ["R1", "R2", "R3", "R4", "R5"], 50, move ? 4 : 3) +
  strip("Value", [move ? "5" : "4", "1", "2", write ? "4" : "3", "1"], 120, 0) +
  text(
    460,
    207,
    move
      ? "State p   ·   R1 points to R5"
      : write
        ? "State q   ·   R4 now holds 4"
        : "State q   ·   R1 points to R4",
    purple,
  );
const store = (k) => () =>
  strip(
    "Memory",
    [
      "##100#110",
      k >= 2 ? "##110#1111" : "##110#1",
      k === 1 || k === 2 ? "·" : "##111#10",
    ],
    47,
    k ? 1 : 0,
  ) +
  strip("Scratch 1", ["110"], 130, 0) +
  strip(
    "Scratch 2",
    [k === 1 || k === 2 ? "##111#10" : "·"],
    210,
    k === 1 ? 0 : -1,
  );
const scan = (k) => () =>
  strip("Tape A", [..."abcdefgh"], 48, k === 2 ? 2 : 1) +
  strip("Tape B", [..."12345678"], 124, k === 2 ? 5 : 6) +
  text(
    490,
    212,
    [
      "Head marks: b and 7",
      "Sweep → read b and 7     ·     ← return to update",
      "A moves right to c    ·    B moves left to 6",
    ][k],
    purple,
  );

// Clear Hennie-Stearns storage tape visualizer (viewBox 0 0 880 340).
// Shows logical Mk tape, grouped blocks L3..R3, Upper/Lower rows, M2 head,
// auto-computed Pair Balance badges, and Tape 2 (Copy).
function hsTape(cfg) {
  const {
    lower,
    upper,
    copy = "",
    logical,
    head = null,
    order = null,
    hot = [],
    copyHot = false,
    zOrder = false,
    action = "",
  } = cfg;
  const widths = [4, 2, 1, 1, 1, 2, 4];
  const names = ["L3", "L2", "L1", "H", "R1", "R2", "R3"];
  const isHot = (b, r) => hot.some(([bi, ri]) => bi === b && ri === r);
  let out = "";

  // 1. Logical Mk tape bar at top
  if (logical) {
    out +=
      box(440, 22, 856, 34, "#ffffff", "#e1dced", 10) +
      `<text x="26" y="22" fill="${purple}" style="font-size:13px;text-anchor:start;font-weight:700">LOGICAL Mₖ TAPE</text>`;
    const chars = [...logical.left, logical.head, ...logical.right];
    const headIdx = logical.left.length;
    const step = 30;
    const startX = 528 - ((chars.length - 1) * step) / 2;
    out += text(startX - 28, 22, "…", gray, "", "18px");
    chars.forEach((ch, idx) => {
      const cx = startX + idx * step;
      const isH = idx === headIdx;
      if (isH) out += box(cx, 22, 26, 24, mint, green, 6);
      out += text(cx, 22, ch, isH ? green : ink, "", "18px");
    });
    out += text(startX + chars.length * step - 2, 22, "…", gray, "", "18px");
  }

  // Row labels on the left
  out +=
    text(34, 102, "Upper", ink, "", "13.5px") +
    text(34, 148, "Lower", ink, "", "13.5px") +
    text(34, 298, "Tape 2", purple, "", "13.5px");

  const cw = 42,
    dx = 45,
    bgap = 12;
  let x = 92;
  const centers = [];

  widths.forEach((w, bi) => {
    const dist = Math.abs(bi - 3);
    const dimmed = order != null && dist > order;
    const groupW = w * dx - 2;
    const leftX = x - cw / 2;
    const centerX = leftX + groupW / 2;
    centers.push(centerX);

    out += `<g opacity="${dimmed ? 0.34 : 1}">`;
    // Subtle container backdrop per block
    const isHome = bi === 3;
    const grpFill = isHome ? "#eefaf5" : "#f7f5fc";
    const grpStroke = isHome ? "#a8dec9" : "#dfd9ec";
    out += box(centerX, 125, groupW + 8, 98, grpFill, grpStroke, 10);

    // Block title & width badge
    const lbl = isHome ? "H" : `${names[bi]} (${w})`;
    out += text(
      centerX,
      64,
      lbl,
      isHome ? green : dimmed ? gray : ink,
      "",
      "14px",
    );

    for (let j = 0; j < w; j++, x += dx) {
      const uCh = upper[bi][j] || "";
      const lCh = lower[bi][j] || "";
      const uHot = isHot(bi, "U");
      const lHot = isHot(bi, "L");

      // Upper cell (Home has no upper shelf)
      if (isHome) {
        out +=
          `<rect x="${x - cw / 2}" y="${102 - 19}" width="${cw}" height="38" rx="6" fill="#e8e5ef" stroke="#d5d0e2" stroke-width="1.5" stroke-dasharray="4 3"/>` +
          text(x, 102, "×", "#aba6ba", "", "18px");
      } else if (uCh) {
        out +=
          box(
            x,
            102,
            cw,
            38,
            uHot ? lilac : "#ffffff",
            uHot ? purple : "#8d87a4",
            6,
          ) + text(x, 102, uCh, uHot ? purple : ink, "", "22px");
      } else {
        out += `<rect x="${x - cw / 2}" y="${102 - 19}" width="${cw}" height="38" rx="6" fill="#f3f1f8" stroke="${uHot ? purple : "#d3cee0"}" stroke-width="${uHot ? 2.2 : 1.5}" stroke-dasharray="4 3"/>`;
      }

      // Lower cell
      if (isHome) {
        out +=
          box(x, 148, cw, 38, lHot ? lilac : mint, lHot ? purple : green, 6) +
          text(x, 148, lCh || " ", lHot ? purple : green, "", "22px");
      } else if (lCh) {
        out +=
          box(
            x,
            148,
            cw,
            38,
            lHot ? lilac : "#ffffff",
            lHot ? purple : "#8d87a4",
            6,
          ) + text(x, 148, lCh, lHot ? purple : ink, "", "22px");
      } else {
        out += `<rect x="${x - cw / 2}" y="${148 - 19}" width="${cw}" height="38" rx="6" fill="#f3f1f8" stroke="${lHot ? purple : "#d3cee0"}" stroke-width="${lHot ? 2.2 : 1.5}" stroke-dasharray="4 3"/>`;
      }
    }

    // Optional Z-order reading arrows on L3 (lower→upper) and R2 (upper→lower)
    if (zOrder && bi === 0) {
      out +=
        `<path d="M ${leftX + 10} 171 L ${leftX + groupW - 10} 171 C ${leftX + groupW + 2} 171, ${leftX - 2} 79, ${leftX + 10} 79 L ${leftX + groupW - 12} 79" fill="none" stroke="${purple}" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>` +
        text(leftX + groupW - 10, 79, "▶", purple, "", "12px") +
        text(centerX, 192, "Left: Lower → Upper", purple, "", "14px");
    }
    if (zOrder && bi === 5) {
      out +=
        `<path d="M ${leftX + 10} 79 L ${leftX + groupW - 10} 79 C ${leftX + groupW + 2} 79, ${leftX - 2} 171, ${leftX + 10} 171 L ${leftX + groupW - 12} 171" fill="none" stroke="${green}" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>` +
        text(leftX + groupW - 10, 171, "▶", green, "", "12px") +
        text(centerX + 16, 192, "Right: Upper → Lower", green, "", "14px");
    }

    out += "</g>";
    x += bgap;
  });

  // 2. Storage head pointer ▲ M2
  if (head != null) {
    const hx = centers[head];
    out +=
      `<polygon points="${hx},179 ${hx - 8},193 ${hx + 8},193" fill="${purple}"/>` +
      text(hx, 204, "M₂ head", purple, "", "13px");
  }

  // 3. Pair Balance Strip (auto-computed from lower/upper)
  const pairXs = [210, 465, 720];
  [1, 2, 3].forEach((p, idx) => {
    const lRows = (lower[3 - p] ? 1 : 0) + (upper[3 - p] ? 1 : 0);
    const rRows = (lower[3 + p] ? 1 : 0) + (upper[3 + p] ? 1 : 0);
    const balanced = lRows === 1 && rRows === 1;
    const valid = lRows + rRows === 2;
    const bg = balanced ? "#e9f9f3" : valid ? "#f0ebff" : "#fff3d6";
    const bd = balanced ? "#76ccb0" : valid ? "#bfb0f0" : "#e3a43b";
    const fg = balanced ? green : valid ? purple : "#8a4b00";
    const tag = balanced
      ? `Pair ${p}: 1+1 ✓`
      : valid
        ? `Pair ${p}: ${lRows}+${rRows}`
        : `Pair ${p}: ${lRows}+${rRows} moving`;
    out +=
      box(pairXs[idx], 233, 218, 28, bg, bd, 8) +
      text(pairXs[idx], 233, tag, fg, "", "14px");
  });

  // 4. Divider + Tape 2 (Copy)
  out += line("18 260 L 862 260", "#e3dfed", 1.5);
  for (let j = 0; j < 7; j++) {
    const cx = 104 + j * 46;
    const ch = copy[j] || "";
    if (ch) {
      out +=
        box(
          cx,
          298,
          42,
          38,
          copyHot ? lilac : "#ffffff",
          copyHot ? purple : "#8d87a4",
          6,
        ) + text(cx, 298, ch, copyHot ? purple : ink, "", "22px");
    } else {
      out += `<rect x="${cx - 21}" y="${298 - 19}" width="42" height="38" rx="6" fill="#f3f1f8" stroke="#d3cee0" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    }
  }

  // Action callout on right of Tape 2
  const noteText = action || "Dashed = unused slot   ·   H = fixed home square";
  out +=
    box(
      652,
      298,
      412,
      42,
      action ? "#f3eeff" : "#ffffff",
      action ? "#c9b7f7" : "#e1dced",
      10,
    ) + text(652, 298, noteText, action ? purple : ink, "", "16px");

  return out;
}

function cleanupCycle() {
  return (
    box(112, 118, 178, 86, "#ffffff", "#c8c2da", 12) +
    text(112, 102, "1. Read H", purple, "", "21px") +
    text(112, 134, "all k tracks at once", ink, "", "15px") +
    line("201 118 L 245 118 m -10 -8 l 10 8 l -10 8", ink, 2.5) +
    box(338, 118, 180, 86, "#ffffff", "#c8c2da", 12) +
    text(338, 102, "2. Write H", purple, "", "21px") +
    text(338, 134, "overprint home cells", ink, "", "15px") +
    line("428 118 L 472 118 m -10 -8 l 10 8 l -10 8", ink, 2.5) +
    box(568, 118, 184, 86, lilac, purple, 12) +
    text(568, 102, "3. Track moved?", purple, "", "20px") +
    text(568, 134, "check each track j", ink, "", "15px") +
    line("660 95 L 718 65 m -12 -1 l 12 1 l -5 11", green, 2.5) +
    box(814, 60, 178, 62, mint, green, 12) +
    text(814, 48, "Stay → Done!", green, "", "19px") +
    text(814, 73, "no cleanup needed", ink, "", "14px") +
    line("660 141 L 718 171 m -5 -11 l 5 11 l -12 1", purple, 2.5) +
    box(814, 176, 178, 68, lilac, purple, 12) +
    text(814, 162, "Left / Right", purple, "", "19px") +
    text(814, 189, "run Cleanup(dir)", ink, "", "15px") +
    text(
      460,
      235,
      "Cleanup runs ONLY on tracks whose simulated head moved — at most once per step per track.",
      purple,
      "",
      "18px",
    )
  );
}

function directionDemo() {
  return (
    strip("Before", [..."kgrayfo"], 56, 4) +
    line("660 92 Q 615 114 575 94 m 8 11 l -8 -11 l 13 -3", green, 2.8) +
    text(390, 103, "Head moves LEFT (y → a)", green, "", "17px") +
    strip("Fixed H", [..."ckgrayf"], 162, 4) +
    line("545 126 L 660 126 m -10 -7 l 10 7 l -10 7", purple, 2.8) +
    text(785, 126, "Tape pulls RIGHT", purple, "", "17px") +
    text(
      460,
      230,
      "Same logical effect!  Rules 4–6 do this locally with two rows instead of shifting every cell.",
      ink,
      "",
      "17px",
    )
  );
}

const fig2aCfg = {
  lower: ["equi", "", "a", "y", "f", "ju", ""],
  upper: ["ckgr", "", "", "", "", "ox", ""],
  logical: { left: "equickgra", head: "y", right: "foxju" },
};

function traceOrder1() {
  const src = hs(6);
  const logBefore = { left: "equickgra", head: "m", right: "foxju" };
  const logAfter = { left: "equickgr", head: "a", right: "mfoxju" };
  return [
    {
      source: src,
      title: "Step 1 · Overprint H",
      prompt: "Figure 2a: Mₖ writes 'm' over 'y' and moves its head LEFT.",
      debug: {
        lines: [0],
        lower: ["equi", "", "a", "m", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "", "ox", ""],
        copy: "",
        logical: logBefore,
        head: 3,
        order: null,
        hot: [[3, "L"]],
        action: "Write m over y at H",
      },
      body: "Always start at home H: overwrite y with m. If Mₖ's head stayed put, we would stop right here. Because the head moves LEFT, we must pull the tape right so 'a' enters H.",
    },
    {
      source: src,
      title: "Step 2 · Find order i = 1",
      prompt: "Rule 4: scan left from H until the first nonempty block.",
      debug: {
        lines: [1],
        lower: ["equi", "", "a", "m", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "", "ox", ""],
        copy: "",
        logical: logBefore,
        head: 2,
        order: 1,
        hot: [[2, "L"]],
        action: "Hit L1 immediately → order i = 1",
      },
      body: "One step left from H hits 'a' in L1, so i = 1! Notice the dimmed blocks L2, L3, R2, R3: an order-1 cleanup never even touches them.",
    },
    {
      source: src,
      title: "Step 3 · Lift L1.lower to Tape 2",
      prompt: "Rule 5 (else branch): L1.upper is empty, so copy L1.lower.",
      debug: {
        lines: [4, 5],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["equi", "", "", "m", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "", "ox", ""],
        copy: "a",
        copyHot: true,
        logical: logBefore,
        head: 2,
        order: 1,
        hot: [[2, "L"]],
        action: "L1.lower (a) → Tape 2",
      },
      body: "L1.upper is empty, so the 'if' branch dims out and we copy L1.lower ('a') onto Tape 2. Because i = 1, there are i − 1 = 0 smaller left blocks to fill, so line 6 does nothing.",
    },
    {
      source: src,
      title: "Step 4 · Swap 'a' into H",
      prompt: "Rule 5: put the last Tape 2 symbol into H and save old H.",
      debug: {
        lines: [7],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["equi", "", "", "a", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "", "ox", ""],
        copy: "m",
        copyHot: true,
        logical: logAfter,
        head: 3,
        order: 1,
        hot: [[3, "L"]],
        action: "a → H   ·   old H (m) → Tape 2",
      },
      body: "Drop 'a' into home H and pick up the displaced 'm' onto Tape 2. The simulated head now sits on 'a' — one cell to the left!",
    },
    {
      source: src,
      title: "Step 5 · Put 'm' in R1.upper",
      prompt:
        "Rule 6 (else branch): R1.lower already holds 'f', so use R1.upper.",
      debug: {
        lines: [12, 13],
        skip: [2, 3, 10, 11],
        branch: "6c (upper)",
        lower: ["equi", "", "", "a", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "m", "ox", ""],
        copy: "",
        logical: logAfter,
        head: 4,
        order: 1,
        hot: [[4, "U"]],
        action: "R1.lower full → put m in R1.upper",
      },
      body: "With i − 1 = 0, there are no inner right blocks between H and R1. R1.lower already holds 'f', so 'm' goes onto R1.upper (the shelf closer to H). Right blocks read upper-then-lower → 'm' then 'f'!",
    },
    {
      source: src,
      title: "Step 6 · Done! (Figure 2b)",
      prompt: "Clear Tape 2 and return the storage head to H.",
      debug: {
        lines: [14],
        skip: [2, 3, 10, 11],
        lower: ["equi", "", "", "a", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "m", "ox", ""],
        copy: "",
        logical: logAfter,
        head: 3,
        order: 1,
        hot: [
          [3, "L"],
          [4, "U"],
        ],
        action: "Figure 2b!  Pair 1: (1+1) → (0+2)",
      },
      body: "Order-1 cleanup finished in O(1) moves! Pair 1 shifted from 1+1 to 0+2. Notice BOTH L1 and L2 are now empty — watch what happens on the very next left move!",
    },
  ];
}

function traceOrder3Upper() {
  const src = hs(6);
  const logBefore = { left: "equickgr", head: "i", right: "mfoxju" };
  const logAfter = { left: "equickg", head: "r", right: "imfoxju" };
  return [
    {
      source: src,
      title: "Step 1 · Overprint H",
      prompt:
        "Figure 2b: Mₖ writes 'i' over 'a' and moves its head LEFT again.",
      debug: {
        lines: [0],
        lower: ["equi", "", "", "i", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "m", "ox", ""],
        copy: "",
        logical: logBefore,
        head: 3,
        order: null,
        hot: [[3, "L"]],
        action: "Write i over a at H",
      },
      body: "Continuing from Figure 2b: overwrite 'a' with 'i' in H. The head moves left again, so we need 'r' (the rightmost letter left of H) to move into H.",
    },
    {
      source: src,
      title: "Step 2 · Scan left → order i = 3",
      prompt: "Rule 4: L1 and L2 are empty, so scan left until L3.",
      debug: {
        lines: [1],
        lower: ["equi", "", "", "i", "f", "ju", ""],
        upper: ["ckgr", "", "", "", "m", "ox", ""],
        copy: "",
        logical: logBefore,
        head: 0,
        order: 3,
        hot: [
          [0, "U"],
          [0, "L"],
        ],
        action: "L1, L2 empty → hit L3 → order i = 3",
      },
      body: "Scanning past $L_1$ (1 col) and $L_2$ (2 cols) lands in $L_3$ at step $4$ — which automatically marks off width $2^{3-1} = 4$ on Tape 2! Notice Pairs 1 & 2 are both $0+2$ (empty on left, completely full on right).",
    },
    {
      source: src,
      title: "Step 3 · Lift L3.upper to Tape 2",
      prompt:
        "Rule 5 (if branch): L3.upper IS full, so copy all 4 letters 'ckgr'.",
      debug: {
        lines: [2, 3],
        skip: [4, 5],
        branch: "5a (upper)",
        lower: ["equi", "", "", "i", "f", "ju", ""],
        upper: ["", "", "", "", "m", "ox", ""],
        copy: "ckgr",
        copyHot: true,
        logical: logBefore,
        head: 0,
        order: 3,
        hot: [[0, "U"]],
        action: "L3.upper (ckgr) → Tape 2 (4 chars)",
      },
      body: "L3.upper is full, so we take the 'if' branch and lift all 4 letters 'ckgr' (the shelf closer to H). We cannot peel off just 'r' — Rule 1 forbids half-full rows! L3.lower ('equi') stays put.",
    },
    {
      source: src,
      title: "Step 4 · Refill L2 and L1 lower",
      prompt:
        "Rule 5: pour the first 3 letters of Tape 2 into L2.lower and L1.lower.",
      debug: {
        lines: [6],
        skip: [4, 5],
        branch: "5a (upper)",
        lower: ["equi", "ck", "g", "i", "f", "ju", ""],
        upper: ["", "", "", "", "m", "ox", ""],
        copy: "r",
        copyHot: true,
        logical: logBefore,
        head: 2,
        order: 3,
        hot: [
          [1, "L"],
          [2, "L"],
        ],
        action: "ck → L2.lo  ·  g → L1.lo  ·  'r' left",
      },
      body: "Why powers of two (1, 2, 4, …)? Because L2 (2) + L1 (1) = 3 slots, so a 4-letter row fills L2 and L1 completely and leaves EXACTLY 1 letter ('r') on Tape 2 for home!",
    },
    {
      source: src,
      title: "Step 5 · Swap 'r' into H",
      prompt: "Rule 5: place 'r' in H and save the displaced 'i' on Tape 2.",
      debug: {
        lines: [7],
        skip: [4, 5],
        branch: "5a (upper)",
        lower: ["equi", "ck", "g", "r", "f", "ju", ""],
        upper: ["", "", "", "", "m", "ox", ""],
        copy: "i",
        copyHot: true,
        logical: logAfter,
        head: 3,
        order: 3,
        hot: [[3, "L"]],
        action: "r → H   ·   old H (i) → Tape 2",
      },
      body: "Swap 'r' into H and keep 'i' on Tape 2. The entire left side (L3, L2, L1) and H are now finished! Next, Rule 6 packs 'i' plus the overflowing right side.",
    },
    {
      source: src,
      title: "Step 6 · Collect R1 and R2",
      prompt:
        "Rule 6: append both rows of R1 (m, f) and R2 (ox, ju) onto Tape 2.",
      debug: {
        lines: [8],
        skip: [4, 5],
        branch: "5a (upper)",
        lower: ["equi", "ck", "g", "r", "", "", ""],
        upper: ["", "", "", "", "", "", ""],
        copy: "imfoxju",
        copyHot: true,
        logical: logAfter,
        head: 5,
        order: 3,
        hot: [
          [4, "U"],
          [4, "L"],
          [5, "U"],
          [5, "L"],
        ],
        action: "i + mf + oxju = imfoxju (7 chars)",
      },
      body: "Read R1 and R2 in reading order (upper then lower in each block) and append after 'i'. Because R1 (2) and R2 (4) were completely full, Tape 2 now holds 1 + 2 + 4 = 7 letters: 'imfoxju'.",
    },
    {
      source: src,
      title: "Step 7 · Refill R1 and R2 lower",
      prompt:
        "Rule 6: pour the first 3 letters ('i', 'mf') into R1.lower and R2.lower.",
      debug: {
        lines: [9],
        skip: [4, 5],
        branch: "5a (upper)",
        lower: ["equi", "ck", "g", "r", "i", "mf", ""],
        upper: ["", "", "", "", "", "", ""],
        copy: "oxju",
        copyHot: true,
        logical: logAfter,
        head: 5,
        order: 3,
        hot: [
          [4, "L"],
          [5, "L"],
        ],
        action: "i → R1.lo  ·  mf → R2.lo  ·  oxju left",
      },
      body: "R1.lower gets 'i' (1) and R2.lower gets 'mf' (2), leaving their upper rows empty. Look at the Pair badges: Pairs 1 and 2 just snapped back to 1+1 ✓! Exactly 7 − 3 = 4 letters ('oxju') remain for R3.",
    },
    {
      source: src,
      title: "Step 8 · Put 'oxju' in R3.lower",
      prompt: "Rule 6 (if branch): R3.lower is empty, so drop 'oxju' there.",
      debug: {
        lines: [10, 11],
        skip: [4, 5, 12, 13],
        branch: "6c (lower)",
        lower: ["equi", "ck", "g", "r", "i", "mf", "oxju"],
        upper: ["", "", "", "", "", "", ""],
        copy: "",
        logical: logAfter,
        head: 6,
        order: 3,
        hot: [[6, "L"]],
        action: "R3.lower empty → put oxju in R3.lower",
      },
      body: "Because L3 started with BOTH rows full (2+0), Rule 2 guaranteed R3 was completely empty. So we take the 'if' branch and place 'oxju' in R3.lower — turning Pair 3 from 2+0 into 1+1 ✓!",
    },
    {
      source: src,
      title: "Step 9 · Done! (Figure 2c)",
      prompt: "Clear Tape 2 and return the storage head to H.",
      debug: {
        lines: [14],
        skip: [4, 5, 12, 13],
        lower: ["equi", "ck", "g", "r", "i", "mf", "oxju"],
        upper: ["", "", "", "", "", "", ""],
        copy: "",
        logical: logAfter,
        head: 3,
        order: 3,
        hot: [[3, "L"]],
        action: "Figure 2c!  All 3 pairs balanced (1+1 ✓)",
      },
      body: "Figure 2c complete! Every inner pair (1 and 2) AND Pair 3 are balanced 1+1 ✓. Because L1 and L2 now hold 3 fresh symbols, another Order-3 cleanup CANNOT happen for at least 4 more moves!",
    },
  ];
}

function traceOrder3Lower() {
  const src = hs(7);
  const logBefore = { left: "equi", head: "c", right: "kgrayfoxju" };
  const logAfter = { left: "equ", head: "i", right: "ckgrayfoxju" };
  return [
    {
      source: src,
      title: "Step 1 · Scan left → order i = 3",
      prompt:
        "Figure 3a: keep 'c' at H, move head LEFT. L1, L2 empty → hit L3.",
      debug: {
        lines: [1],
        lower: ["equi", "", "", "c", "g", "yf", "oxju"],
        upper: ["", "", "", "", "k", "ra", ""],
        copy: "",
        logical: logBefore,
        head: 0,
        order: 3,
        hot: [[0, "L"]],
        action: "Hit L3 (only lower full) → order i = 3",
      },
      body: "Figure 3a shows the OTHER Order-3 case: Pair 3 starts balanced (1+1), meaning L3.upper is EMPTY and R3.lower already holds 'oxju'. Watch both 'else' branches execute this time!",
    },
    {
      source: src,
      title: "Step 2 · Lift L3.lower to Tape 2",
      prompt:
        "Rule 5 (else branch): L3.upper is empty, so copy L3.lower ('equi').",
      debug: {
        lines: [4, 5],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["", "", "", "c", "g", "yf", "oxju"],
        upper: ["", "", "", "", "k", "ra", ""],
        copy: "equi",
        copyHot: true,
        logical: logBefore,
        head: 0,
        order: 3,
        hot: [[0, "L"]],
        action: "L3.upper empty → L3.lower (equi) → Tape 2",
      },
      body: "Since L3.upper is empty, we take the 'else' branch and lift L3.lower ('equi') to Tape 2. L3 is now completely empty — so by Rule 2, R3 will have to end up completely FULL (0+2)!",
    },
    {
      source: src,
      title: "Step 3 · Refill L2 and L1 lower",
      prompt: "Rule 5: pour 'eq' into L2.lower and 'u' into L1.lower.",
      debug: {
        lines: [6],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["", "eq", "u", "c", "g", "yf", "oxju"],
        upper: ["", "", "", "", "k", "ra", ""],
        copy: "i",
        copyHot: true,
        logical: logBefore,
        head: 2,
        order: 3,
        hot: [
          [1, "L"],
          [2, "L"],
        ],
        action: "eq → L2.lo  ·  u → L1.lo  ·  'i' left",
      },
      body: "Exact same block math: 4 letters fill L2 (2) + L1 (1) = 3 slots, leaving exactly 1 letter ('i') on Tape 2 for home.",
    },
    {
      source: src,
      title: "Step 4 · Swap 'i' into H",
      prompt: "Rule 5: put 'i' into H and save the displaced 'c' on Tape 2.",
      debug: {
        lines: [7],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["", "eq", "u", "i", "g", "yf", "oxju"],
        upper: ["", "", "", "", "k", "ra", ""],
        copy: "c",
        copyHot: true,
        logical: logAfter,
        head: 3,
        order: 3,
        hot: [[3, "L"]],
        action: "i → H   ·   old H (c) → Tape 2",
      },
      body: "'i' moves into home H, and 'c' moves onto Tape 2 so it stays immediately to the right of 'i' in reading order.",
    },
    {
      source: src,
      title: "Step 5 · Collect R1 and R2",
      prompt:
        "Rule 6: append R1 (k, g) and R2 (ra, yf) in reading order onto Tape 2.",
      debug: {
        lines: [8],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["", "eq", "u", "i", "", "", "oxju"],
        upper: ["", "", "", "", "", "", ""],
        copy: "ckgrayf",
        copyHot: true,
        logical: logAfter,
        head: 5,
        order: 3,
        hot: [
          [4, "U"],
          [4, "L"],
          [5, "U"],
          [5, "L"],
        ],
        action: "c + kg + rayf = ckgrayf (7 chars)",
      },
      body: "Collect both rows of R1 (k, g) and R2 (ra, yf), upper before lower, after 'c' → 7 letters 'ckgrayf' on Tape 2. Notice R3.lower ('oxju') is still waiting untouched.",
    },
    {
      source: src,
      title: "Step 6 · Refill R1 and R2 lower",
      prompt: "Rule 6: pour 'c' into R1.lower and 'kg' into R2.lower.",
      debug: {
        lines: [9],
        skip: [2, 3],
        branch: "5b (lower)",
        lower: ["", "eq", "u", "i", "c", "kg", "oxju"],
        upper: ["", "", "", "", "", "", ""],
        copy: "rayf",
        copyHot: true,
        logical: logAfter,
        head: 5,
        order: 3,
        hot: [
          [4, "L"],
          [5, "L"],
        ],
        action: "c → R1.lo  ·  kg → R2.lo  ·  rayf left",
      },
      body: "Pairs 1 and 2 are reset to balanced 1+1 ✓! The remaining 4 letters ('rayf') belong logically between 'kg' (R2) and 'oxju' (R3.lower).",
    },
    {
      source: src,
      title: "Step 7 · Put 'rayf' in R3.upper",
      prompt:
        "Rule 6 (else branch): R3.lower is already full ('oxju'), so use R3.upper.",
      debug: {
        lines: [12, 13],
        skip: [2, 3, 10, 11],
        branch: "6c (upper)",
        lower: ["", "eq", "u", "i", "c", "kg", "oxju"],
        upper: ["", "", "", "", "", "", "rayf"],
        copy: "",
        logical: logAfter,
        head: 6,
        order: 3,
        hot: [[6, "U"]],
        action: "R3.lower full → put rayf in R3.upper",
      },
      body: "Because R3.lower already contains 'oxju', we take the 'else' branch and place 'rayf' on R3.upper — the shelf closer to H! Reading right blocks upper-then-lower gives 'rayf' then 'oxju'!",
    },
    {
      source: src,
      title: "Step 8 · Done! (Figure 3b)",
      prompt: "Clear Tape 2 and return the storage head to H.",
      debug: {
        lines: [14],
        skip: [2, 3, 10, 11],
        lower: ["", "eq", "u", "i", "c", "kg", "oxju"],
        upper: ["", "", "", "", "", "", "rayf"],
        copy: "",
        logical: logAfter,
        head: 3,
        order: 3,
        hot: [
          [3, "L"],
          [6, "U"],
        ],
        action: "Figure 3b!  Pairs 1,2: 1+1 ✓  ·  Pair 3: 0+2",
      },
      body: "Figure 3b complete! Pairs 1 and 2 are balanced 1+1 ✓, and Pair 3 shifted 1+1 → 0+2. Every single letter of '… equ [i] ckgrayfoxju …' is intact and all 3 invariants hold!",
    },
  ];
}

const machineLessons = [
  lesson(
    "Time & space",
    ["Measures", "Speedup", "Classes"],
    [
      [
        tm(2),
        "What counts as a step?",
        "A Turing machine (TM, or TS in the slides) has a fixed number of tapes.",
        scan(0),
        "Each head reads one symbol. Together with the current state, those symbols select a rule. In one step the machine writes, moves each head left, right or nowhere, and changes state.",
      ],
      [
        tm(2),
        "Count the worst case",
        "Compare three runs on inputs of the same length.",
        table("Input|Steps|Work cells", "00|5|3", "01|8|2", "10 and 11|6|4"),
        "T(2) = 8 and S(2) = 4. Different inputs can set the two records. Count distinct cells visited on the busiest work tape, even if erased later. A separate read-only input is excluded.",
      ],
    ],
    [
      [
        tm(3),
        "Theorem · Linear Space Compression",
        "For any constant $c > 0$, every $f(n)$-space TM has an equivalent $c\\,f(n)$-space TM.",
        () =>
          strip("Before", [..."abcdefghi"], 65, 4) +
          strip("After", ["abc", "def", "ghi"], 154, 1) +
          text(475, 224, "Pack b cells per symbol → 9 cells become 3", purple),
        "Both machines stay deterministic or both stay nondeterministic. A larger fixed alphabet packs $b$ old symbols into one new symbol while the finite control tracks the offset inside the block, dividing space by $b$.",
      ],
      [
        tm(3),
        "Theorem · Linear Time Speedup",
        "For any $c > 0$ with $c\\,f(n) \\ge n$, every $f(n)$-time TM has an equivalent $c\\,f(n)$-time TM.",
        thmCard(
          "Linear Speedup Theorem",
          "$$\\mathrm{DTIME}(f) = \\mathrm{DTIME}(c\\,f) \\quad\\&\\quad \\mathrm{NTIME}(f) = \\mathrm{NTIME}(c\\,f)$$",
          "Requires $c\\,f(n) \\ge n$ (to read the input). Pack $b$ cells per symbol; in $b$ steps a head stays inside its home block and two neighbors, so one table lookup simulates $b$ steps in $O(1)$ moves.",
        ),
        "Because constants can always be absorbed into the tape alphabet and transition table, complexity classes ignore constant factors — and a constant speedup never separates complexity classes.",
      ],
    ],
    [
      [
        tm(4),
        "Read a complexity class",
        "D means deterministic. N allows several legal next moves.",
        table(
          "Budget|Deterministic|Nondeterministic",
          "Polynomial time|$\\mathrm{P}$|$\\mathrm{NP}$",
          "Logarithmic space|$\\mathrm{L}$ ($\\mathrm{DLOG}$)|$\\mathrm{NL}$ ($\\mathrm{NLOG}$)",
          "Polynomial space|$\\mathrm{PSPACE}$|$\\mathrm{NPSPACE}$",
          "Time $2^{\\mathrm{poly}(n)}$|$\\mathrm{EXP}$|$\\mathrm{NEXP}$",
        ),
        "$\\mathrm{DTIME}(f)$ and $\\mathrm{DSPACE}(f)$ group languages by $O(f)$ time and space. $\\mathrm{NTIME}$ and $\\mathrm{NSPACE}$ use nondeterministic machines. One accepting branch suffices; here resource limits apply to every branch.",
      ],
    ],
  ),
  lesson(
    "RAM costs",
    ["Registers", "Operands", "Growth"],
    [
      [
        ram(4),
        "What does random access buy?",
        "A register machine can follow an address in one instruction.",
        () =>
          strip("Register", ["R0", "R1", "R4", "R6"], 55, 2) +
          strip("Value", ["15", "0", "6", "13"], 124, 3) +
          text(465, 211, "R4 points to R6", purple),
        "R0 is the accumulator. A program counter selects instructions: read input, load or store, compute, jump, write output or halt. RAM has addition and subtraction; MRAM also has multiplication and integer division.",
      ],
      [
        ram(6),
        "Choose a price for work",
        "Does adding two thousand-bit numbers cost the same as adding 1 and 2?",
        table(
          "Cost model|Time|Space",
          "Unit|Instructions|Registers used",
          "Logarithmic|Sum of bit charges|Peak bits per register, summed",
        ),
        "Unit cost says yes. Log cost charges for lengths of addresses and numbers involved. A nonzero $x$ uses $\\lfloor\\log_2 |x|\\rfloor + 1$ bits for its magnitude; zero costs $1$. Take the worst run of each input length.",
      ],
    ],
    [
      [
        ram(7),
        "Follow the operand",
        "Suppose R4 holds 6 and R6 holds 13. What does LOAD put in R0?",
        table(
          "Instruction|Follow|Log charge",
          "LOAD =4|4|3",
          "LOAD 4|4 → 6|3 + 3 = 6",
          "LOAD *4|4 → 6 → 13|3 + 3 + 4 = 10",
        ),
        "The equals sign gives a literal. A bare number names a register. A star follows one more address. In binary the numbers are 100, 110 and 1101. All three instructions cost one each under unit pricing.",
      ],
      [
        ram(7),
        "Reading versus writing",
        "Start each example with R0 = 15, R4 = 6 and R6 = 13.",
        table(
          "Instruction|Effect|Log charge",
          "ADD *4|R0 becomes 28|4 + 10 = 14",
          "STORE *4|R6 becomes 15|4 + 3 + 3 = 10",
          "JZERO label|No jump|4",
        ),
        "Arithmetic also reads the accumulator. A store pays for its new value and the address chain, not the overwritten value. A conditional jump tests R0; an unconditional jump costs one.",
      ],
    ],
    [
      [
        ram(26),
        "When one step hides a lot",
        "Start at 2. Compare doubling with squaring for four steps.",
        table(
          "Operation|Values|Final bit length",
          "Add to itself|4 → 8 → 16 → 32|6",
          "Square|4 → 16 → 256 → 65536|17",
        ),
        "Addition grows the maximum length by at most one bit. Multiplication can double it. Starting with at most $L$ bits, after $t$ steps the bounds are $L + t$ and $L \\cdot 2^t$. Unit-cost MRAM can hide exponentially long words.",
      ],
    ],
  ),
  lesson(
    "TM → RAM",
    ["Encoding", "One step", "Cost"],
    [
      [
        ram(10),
        "Turn a head into a pointer",
        "Copy the input into R2 onward. Start R1 at 2 and update it as the head moves.",
        registers(false, false),
        "Here we are partway through a run. R1 holds 4, so the scanned symbol is in R4. The active program label remembers the machine state q. Empty tape cells use a fixed blank code.",
      ],
    ],
    [
      [
        ram(14),
        "Read the scanned symbol",
        "Rule: in q on 3, write 4, move right and enter p.",
        registers(false, false),
        "LOAD *1 follows R1 to R4 and gets 3. Reload and subtract each candidate symbol until the difference is zero. The alphabet is fixed, so even testing every symbol takes a constant number of instructions.",
      ],
      [
        ram(14),
        "Write through the pointer",
        "Load the literal 4, then STORE *1.",
        registers(true, false),
        "The target address is still R1’s content, 4. We replaced the symbol in R4. The head has not moved yet.",
      ],
      [
        ram(14),
        "Move and change state",
        "Add one to R1 and jump to the code for p.",
        registers(true, true),
        "R1 now points to R5. Only the pointer moved. For fixed k, give each tape its own pointer and interleave their cell addresses. Read all k symbols before writing.",
      ],
    ],
    [
      [
        ram(16),
        "Theorem · TM → RAM Simulation",
        "Let $S$ include the copied input and assume $T \\ge n$ so the initial copy fits.",
        table(
          "RAM cost model|Simulated time|Simulated space",
          "Unit cost|$O(T(n))$|$O(S(n)) \\le O(T(n))$",
          "Logarithmic cost|$O(T(n)\\log S(n)) \\le O(T(n)\\log T(n))$|$O(S(n)\\log S(n))$",
        ),
        "The largest tape address needs $O(\\log S)$ bits. Each of $T$ steps uses a constant number of register accesses. Since $S \\le T$, log-cost time is also $O(T\\log T)$. The same bound holds for any fixed $k$-tape TM.",
      ],
    ],
  ),
  lesson(
    "RAM → TM",
    ["Five tapes", "STORE *4", "Bounds"],
    [
      [
        ram(20),
        "Replace addresses with records",
        "How can a tape find register 6 without jumping there?",
        table(
          "Tape|What it holds",
          "1 and 2|Input and accumulator",
          "3|##address#value for each stored register",
          "4 and 5|Scratch space for operands and copying",
        ),
        "Keep the program counter in the finite control. Store only used registers, in binary, and scan for the matching address. A missing register reads as zero. A huge address needs only its digits.",
      ],
    ],
    [
      [
        ram(21),
        "Find the destination",
        "STORE *4 with accumulator 15. The tape records R4 = 6, R6 = 1 and R7 = 2.",
        store(0),
        "Find address 100 (4). Copy its value 110 (6) to scratch 1. Scan again to find the record starting ##110#. That is the destination.",
      ],
      [
        ram(21),
        "Save the suffix",
        "The new value 1111 needs more room than the old 1.",
        store(1),
        "Move the records after R6 to scratch 2. Here that means saving R7, so a longer write won’t overwrite it.",
      ],
      [
        ram(21),
        "Replace the old value",
        "Copy 1111 from the accumulator after ##110#.",
        store(2),
        "Only the value part changes. The record still belongs to R6. The suffix waits safely on scratch 2.",
      ],
      [
        ram(21),
        "Put the suffix back",
        "Append R7 just after the longer record.",
        store(3),
        "R6 now contains 15. R4 and R7 are unchanged. A constant number of passes over M encoded cells costs O(M) moves for one store.",
      ],
    ],
    [
      [
        ram(24),
        "How long is the memory tape?",
        "Write $U$ for unit time, $B$ for log time and $M$ for the largest encoded memory length.",
        formula(
          "$$M \\le (\\text{records}) \\times (\\text{longest record})$$",
          "Under log pricing, every stored bit was paid for: $M = O(B)$.",
        ),
        "There are $O(U)$ records. With fixed program constants and input length $n \\le U$, addition gives $O(U)$ bits per record, hence $M = O(U^2)$. Squaring permits $O(U \\cdot 2^U)$ bits per record instead.",
      ],
      [
        ram(27),
        "Theorem · RAM / MRAM → TM Simulation",
        "Scans and addition take $O(M)$; multiplication and division take $O(M^2)$.",
        table(
          "Model|Cost model|Upper-bound derivation|5-tape TM time",
          "RAM|Unit $T_U$|$T_U \\cdot (T_U \\cdot T_U)$|$O(T_U^3)$",
          "RAM|Log $T_{\\log}$|$T_{\\log} \\cdot T_{\\log}$|$O(T_{\\log}^2)$",
          "MRAM|Log $T_{\\log}$|$T_{\\log} \\cdot T_{\\log}^2$|$O(T_{\\log}^3)$",
          "MRAM|Unit $T_U$|$T_U \\cdot (T_U \\cdot 2^{T_U} \\cdot L)^2$|$O(d^{T_U})$",
        ),
        "Ordinary RAM (unit or log) and log-cost MRAM are polynomially equivalent to Turing machines. Unit-cost MRAM breaks polynomial equivalence because repeated squaring hides exponentially long numbers.",
      ],
    ],
  ),
  lesson(
    "One vs. two tapes",
    ["One tape", "Two tapes", "Block rules"],
    [
      [
        tm(5),
        "Where does the square come from?",
        "Stack k tapes into one. Give each tape a data row and a row of head marks.",
        scan(0),
        "Purple shows the head marks. One real head reads one vertical column at a time. It cannot see b and 7 together. Fixed k makes each column a single symbol in a larger alphabet.",
      ],
      [
        tm(5),
        "Sweep out and back",
        "Read the marked symbols, then apply one transition.",
        scan(1),
        "Remember b and 7 in the finite control. On a return pass, update the marked cells and shift the marks. Even if both heads move only one cell, locating them may cost a full scan.",
      ],
      [
        tm(5),
        "Theorem · $k$-Tape to $1$-Tape ($\\mathrm{TS}_k \\to \\mathrm{TS}_1$)",
        "A $1$-tape TM simulates a $k$-tape TM in the same space and at most quadratic time.",
        scan(2),
        "Space is preserved: $S_1(n) = S_k(n)$ because stacking uses a larger alphabet on the same span. Each step costs $O(S_k)$ sweeps across the tape, giving $T_1(n) = O(S_k(n)\\,T_k(n)) = O(T_k^2(n))$.",
      ],
    ],
    [
      [
        hs(3),
        "Bring every head to home",
        "Hennie and Stearns keep all scanned symbols in one physical column.",
        () =>
          strip("Track A", [..."abcdefg"], 48, 3) +
          strip("Track B", [..."4567890"], 119, 3) +
          text(540, 201, "Home reads (d, 7) together", purple),
        "Tape 1 holds k tracks with two rows each. At each step read the shared home column, choose a rule, write there, then realign each moving track in turn. Tape 2 temporarily holds the symbols being moved.",
      ],
      [
        hs(4),
        "Move only a nearby piece",
        "A simulated head moving left means pulling the stored tape right.",
        () =>
          strip("Before", [..."abcdefg"], 48, 3) +
          strip("After", [..."·abcdef"], 119, 3) +
          text(510, 201, "… a b [c] d e f g …", green),
        "Logically, c replaces d at home and d becomes its right neighbor. Physically shifting everything would still cost O(T²). Spare rows let us leave distant symbols in place. The next slides show the actual layout.",
      ],
    ],
    [
      [
        tm(7),
        "Doubling storage blocks",
        "L and R mean left and right of H. Block widths double outward: 1, 2, 4, 8, …",
        () =>
          hsTape({
            lower: ["abcd", "ef", "g", "h", "i", "jk", "lmno"],
            upper: ["", "", "", "", "", "", ""],
            logical: { left: "abcdefg", head: "h", right: "ijklmno" },
            action: "Initially every pair is balanced (1+1 ✓)",
          }),
        "Every block has two rows (Upper and Lower). Initially all lower rows hold simulated tape symbols (including simulated blanks) and all upper rows are unused (dashed). Notice 1 + 2 = 3, plus home H = 4 = width of block 3!",
        "0 0 880 340",
      ],
      [
        hs(5),
        "Rules 1 & 2 · Mirror-pair balance",
        "Rows are all-or-nothing (Rule 1), and each pair (Lᵢ, Rᵢ) always has 2 full rows total (Rule 2).",
        () =>
          hsTape({
            ...fig2aCfg,
            action: "Every pair sums to 2 rows: 1+1, 2+0, or 0+2",
          }),
        "At any step boundary, each pair (Lᵢ, Rᵢ) is either balanced (1+1), left-full/right-empty (2+0), or left-empty/right-full (0+2). Look at the Pair badges below: Pair 3 is 2+0, Pair 2 is 0+2, Pair 1 is 1+1 ✓.",
        "0 0 880 340",
      ],
      [
        hs(5),
        "Rule 3 · Upper = shelf closer to H",
        "Read blocks left → right. Inside a block, the Upper row is ALWAYS the half closer to H!",
        () =>
          hsTape({
            ...fig2aCfg,
            zOrder: true,
            action: "Left: Lower → Upper   ·   Right: Upper → Lower",
          }),
        "That makes Rule 3 easy to remember: on the LEFT side read Lower then Upper (equi → ckgr → a); on the RIGHT side read Upper then Lower (f → ox → ju). Skip empty blocks. Together with H = y you get '… equickgra [y] foxju …'.",
        "0 0 880 340",
      ],
    ],
  ),
  lesson(
    "Reorganizations",
    ["When & Rules", "Order 1", "Order 3a", "Order 3b"],
    [
      [
        hs(4),
        "When does a cleanup run?",
        "Every step of Mₖ updates H first, then cleans up ONLY the tracks whose head moved.",
        cleanupCycle,
        "At the start of a simulated step, all k heads sit in column H, so M₂ reads all k symbols in O(1) time and overwrites H. If a track's head stays put, do nothing. If it moves left or right, run one cleanup on that track using Tape 2.",
      ],
      [
        hs(6),
        "Head moves LEFT = pull tape RIGHT",
        "Home H is bolted in place — so to scan the symbol left of H, we shift stored symbols right.",
        directionDemo,
        "The paper calls this 'shifting Mₖ's tape to the right' (which is identical to Mₖ's head moving left). When Mₖ's head moves right instead, run the exact same Rules 4–6 with 'left' and 'right' swapped.",
      ],
      [
        hs(6),
        "What triggers Order 1, 2, or 3?",
        "Rule 4 scans left from H to the FIRST nonempty block Lᵢ — that index i is the cleanup order.",
        table(
          "Condition on left|Order i|What Rule 2 guarantees on right|Blocks touched",
          "L₁ nonempty|i = 1|R₁ has a free row|L₁, H, R₁ only",
          "L₁ empty, L₂ nonempty|i = 2|R₁ full (2 rows), R₂ has ≥1 free|L₂…R₂ only",
          "L₁, L₂ empty, L₃ nonempty|i = 3|R₁, R₂ full, R₃ has ≥1 free|L₃…R₃ only",
        ),
        "Big cleanups ONLY happen when all smaller left blocks are completely empty (and therefore all smaller right blocks are completely full). Cleanup order i resets every smaller pair 1…i−1 back to balanced (1+1 ✓) and shifts pair i by 1 row!",
      ],
    ],
    traceOrder1(),
    traceOrder3Upper(),
    traceOrder3Lower(),
  ),
  lesson(
    "Why T log T",
    ["Cost", "Frequency", "Total"],
    [
      [
        tm(8),
        "Why the pieces fit",
        "For a left move, find the nearest occupied left block $L_i$. Its row width is $b = 2^{i-1}$.",
        formula(
          "$$1 + 2 + \\cdots + \\frac{b}{2} = \\sum_{j=1}^{i-1} 2^{j-1} = b - 1$$",
          "For $i = 3$ ($b = 4$): $1 + 2 = 3$ inner slots, plus home $H$ makes exactly $4$.",
        ),
        "One row of $L_i$ fills the smaller left blocks $L_{i-1},\\dots,L_1$ and home $H$. On the right, $2(b-1)$ inner symbols plus the displaced home symbol leave $b$ symbols after refilling $b-1$ lower slots — exactly one row of $R_i$!",
      ],
      [
        hs(8),
        "Price one cleanup",
        "How far does the real head travel to reorganize order $i$ ($b = 2^{i-1}$)?",
        formula(
          "$$1 + 2\\sum_{j=1}^{i} 2^{j-1} = 1 + 2(2^i - 1) = 4b - 1$$",
          "Order $i = 3$ ($b = 4$): at most $15$ storage columns, plus scratch Tape 2.",
        ),
        "The simulator makes a fixed number of passes within that span, copying to and from Tape 2 and returning home. One order-$i$ cleanup therefore costs $O(b) = O(2^i)$ moves.",
      ],
    ],
    [
      [
        hs(9),
        "Watch sixteen left moves",
        "Each number is the order of the cleanup triggered by that move.",
        () => {
          const levels = Array.from(
            { length: 16 },
            (_, i) => 1 + Math.log2((i + 1) & -(i + 1)),
          );
          return draw(levels, (v, i) => {
            const x = 65 + 53 * i;
            return (
              box(
                x,
                194 - v * 16,
                39,
                32 * v,
                v >= 3 ? mint : lilac,
                v >= 3 ? green : purple,
                6,
              ) +
              text(x, 210 - v * 32, v, ink, "tiny") +
              text(x, 222, i + 1, ink, "tiny")
            );
          });
        },
        "From balanced rows, orders $1, 2, 1, 3, 1, 2, 1, 4, \\dots$ appear like carries in binary addition. Order $4$ appears only at move $8$. The bars show orders, not the actual number of head moves.",
      ],
      [
        hs(8),
        "Why reversals cannot break it",
        "After a cleanup of order $i$ or higher, all smaller pairs $1,\\dots,i-1$ are balanced ($1+1$).",
        formula(
          "$$\\text{Inner capacity} = b - 1 = 2^{i-1} - 1$$",
          "For order $i = 3$: $3$ spare cells must empty before the $4$th move triggers order $3$.",
        ),
        "To trigger order $i$ again, one side must empty all $b - 1$ inner symbols. Each smaller step transfers at most one net symbol across $H$, and reversing direction undoes progress — so at least $b = 2^{i-1}$ steps must pass between any two order-$i$ cleanups!",
      ],
      [
        tm(9),
        "Double the cost, halve the count",
        "Over $T$ moves on one track, order $i$ (width $b = 2^{i-1}$) occurs at most $\\lfloor T/b \\rfloor$ times.",
        table(
          "Width $b$|Cost per cleanup|Count $\\le$|Total $\\le$",
          "$1$|$C$|$T$|$CT$",
          "$2$|$2C$|$T/2$|$CT$",
          "$4$|$4C$|$T/4$|$CT$",
          "$8$|$8C$|$T/8$|$CT$",
        ),
        "$C$ covers a fixed number of passes. Every block order contributes the SAME upper bound $CT$! This is amortized analysis: a single large cleanup can be expensive, but large cleanups are exponentially rare.",
      ],
    ],
    [
      [
        tm(6),
        "Hennie–Stearns Theorem ($\\mathrm{TS}_k \\to \\mathrm{TS}_2$)",
        "Every $k$-tape $T_k(n)$-time TM has an equivalent $2$-tape $O(T_k(n)\\log T_k(n))$-time TM.",
        thmCard(
          "Hennie–Stearns Theorem (1966)",
          "$$T_2(n) \\le \\sum_{i=1}^{\\lfloor\\log_2 T_k(n)\\rfloor + 1} m \\cdot 2^i \\cdot \\frac{T_k(n)}{2^{i-1}} = O\\big(T_k(n)\\log T_k(n)\\big)$$",
          "Fixed $k$ tracks $\\times$ $O(\\log T_k)$ active block orders $\\times$ $O(T_k)$ amortized moves per order.",
        ),
        "Widths double outward, so no block order beyond $1 + \\lfloor\\log_2 T_k(n)\\rfloor$ is ever reached from the initial balanced state. This $\\log$ factor is also the exact reason the Time Hierarchy Theorem has a $T_1 \\log T_1$ gap!",
      ],
      [
        hs(1),
        "Explain the speedup aloud",
        "Why does a second tape help if it still has to move one cell at a time?",
        formula(
          "One tape: search for scattered heads",
          "Two tapes: keep heads aligned and batch the repairs",
        ),
        "The copy tape lets us rearrange a nearby block in linear time. Doubling block sizes makes costly repairs proportionally rarer. Each size costs O(T) in total, so we pay logarithmic overhead instead of scanning the entire span every step.",
      ],
    ],
  ),
];

function tree(mode) {
  const node = (d, i) => [
    460 + ((i + 0.5 - 2 ** d / 2) * 820) / 2 ** d,
    30 + 66 * d,
  ];
  let edges = "",
    nodes = "";
  for (let d = 0; d <= 3; d++)
    for (let i = 0; i < 2 ** d; i++) {
      const [x, y] = node(d, i),
        path = mode === 3 && i === 5 >> (3 - d),
        on = path || (mode === 2 && d === 2);
      if (d)
        edges += line(
          `${node(d - 1, i >> 1).join(" ")}L${x} ${y}`,
          path ? purple : gray,
          path ? 4 : 2,
        );
      nodes +=
        box(
          x,
          y,
          69,
          39,
          d === 3 && i === 5 ? mint : on ? lilac : "white",
          on ? purple : gray,
        ) +
        text(x, y, d ? i.toString(2).padStart(d, "0") : "Start", ink, "tiny");
    }
  return edges + nodes;
}
