const $ = (s) => document.querySelector(s);
const paths = {
  menu: "M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2M9 3v18",
  full: "M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",
  bulb: "M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7z",
  play: "M6 4l13 8-13 8z",
  code: "M6 7l-5 5 5 5m12 0 5-5-5-5m-4-4-4 18",
  right: "M3 12h18m-7-7 7 7-7 7",
  left: "M21 12H3m7-7-7 7 7 7",
  book: "M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15",
  link: "M5 19 19 5M6 5h13v13",
};
const icon = (key) =>
  `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[key]}"/></svg>`;
const purple = "#6840cf",
  ink = "#302e40",
  gray = "#aaa6b8",
  mint = "#cff2e6",
  green = "#14775f",
  lilac = "#e7deff";
const text = (x, y, v, c = ink, cls = "", size = "") =>
  `<text x="${x}" y="${y}" fill="${c}" class="${cls}" style="font-size:${size}">${v}</text>`;
const line = (d, c = ink, w = 3) =>
  `<path d="M${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const box = (x, y, w, h, c = "white", border = "#ccc8d8", r = 12) =>
  `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${border}" stroke-width="2"/>`;
const circle = (x, y, r, c, b) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="2.5"/>`;
const draw = (a, fn) => a.map(fn).join("");
function tile(x, y, v, on = false) {
  return (
    box(
      x,
      y + 5,
      86,
      91,
      on ? "#c7b5fa" : "#e2dfe9",
      on ? purple : "#ccc8d8",
      15,
    ) +
    box(x, y, 86, 91, on ? lilac : "white", on ? purple : "#ccc8d8", 15) +
    text(x, y, v, on ? purple : ink, "", "41px") +
    (on
      ? circle(x + 37, y - 39, 14, purple, "#faf9fd") +
        line(`${x + 31} ${y - 39}l4 4 8-9`, "white", 2.6)
      : "")
  );
}
const arrow = (x, y) => line(`${x} ${y}q52 -4 104 0m-16 -13 16 13-17 12`);
function sums(step, part) {
  if (step < 0 && !part)
    return (
      draw([3, 4, 5, 7], (v, i) =>
        tile(128 + i * 116, 116, v, i === 1 || i === 2),
      ) +
      arrow(558, 116) +
      circle(774, 116, 60, mint, green) +
      circle(774, 116, 52, "none", green) +
      text(774, 116, 9, green, "", "47px") +
      line(
        "201 181q1 10 16 10l66 1q17 0 19 13 1-13 17-13l68-1q13 0 15-10",
        purple,
        2.7,
      ) +
      text(302, 225, "4 + 5 = 9", purple, "hand") +
      text(676, 40, "target", green, "hand") +
      line("718 38q32-2 42 14m-13-3 13 3 1-13", green, 2.4)
    );
  if (part && step < 1)
    return (
      draw([2, 3, 4, 5], (v, i) => tile(130 + i * 114, 122, v)) +
      arrow(552, 122) +
      text(771, 122, step < 0 ? "? = ?" : "7 = 7", purple, "", "42px") +
      text(
        305,
        211,
        step < 0 ? "split into two groups" : "14 ÷ 2 = 7",
        purple,
        "hand",
      )
    );
  if (part && step === 2)
    return (
      tile(205, 120, 3, true) +
      tile(318, 120, 4, true) +
      text(460, 120, "=") +
      tile(602, 120, 2) +
      tile(715, 120, 5) +
      text(263, 211, "3 + 4 = 7", purple, "hand") +
      text(660, 211, "2 + 5 = 7", green, "hand")
    );
  const nums = part ? [2, 3, 4] : [3, 4, 5, 7],
    n = part ? 3 : step,
    target = part ? 7 : 9;
  let seen = new Set([0]),
    old;
  for (const v of nums.slice(0, n)) {
    old = new Set(seen);
    old.forEach((s) => seen.add(s + v));
  }
  return (
    text(
      460,
      52,
      n ? `Using  ${nums.slice(0, n).join(" ,  ")}` : "No numbers yet",
      ink,
    ) +
    draw(
      Array.from({ length: target + 1 }, (_, s) => s),
      (s) => {
        const x = 460 + (s - target / 2) * 82,
          fresh = seen.has(s) && !old?.has(s),
          win = s === target && seen.has(s);
        return (
          box(
            x,
            127,
            67,
            66,
            win ? mint : fresh ? lilac : "white",
            win ? green : seen.has(s) ? purple : "#dad7e3",
          ) +
          text(x, 127, s, win ? green : seen.has(s) ? purple : gray) +
          (seen.has(s) ? text(x, 182, "✓", win ? green : purple) : "")
        );
      },
    ) +
    text(460, 222, "✓  reachable sum", purple, "hand")
  );
}
function bag(k, scaled) {
  const vals = scaled ? [80, 39, 44] : [3, 4, 7],
    weights = scaled ? [5, 2, 3] : [2, 3, 6],
    table = !scaled && k >= 0;
  const cards = draw(vals, (v, i) => {
    const x = 190 + i * 270,
      y = table ? 57 : 108,
      on = scaled ? k === 2 && !i : k === 3 ? i < 2 : k === i;
    return (
      box(
        x,
        y,
        229,
        table ? 69 : 119,
        on ? lilac : "white",
        on ? purple : gray,
      ) +
      text(
        x,
        y - (table ? 14 : 24),
        `${"ABC"[i]}   ·   ${weights[i]} kg`,
        purple,
      ) +
      text(
        x,
        y + (table ? 15 : 19),
        scaled && k >= 1 ? `${v} → ${Math.floor(v / 10)} units` : `Value  ${v}`,
        ink,
        "",
        table ? "20px" : "25px",
      )
    );
  });
  if (!table)
    return (
      cards +
      text(
        460,
        214,
        scaled && k >= 1
          ? "A: 8 units     vs.     B + C: 7 units"
          : "weight limit: 5 kg",
        purple,
        "hand",
      )
    );
  let row = [0, ...Array(14).fill(Infinity)];
  for (let i = 0; i <= Math.min(k, 2); i++)
    row = row.map((w, j) =>
      Math.min(w, (row[j - vals[i]] ?? Infinity) + weights[i]),
    );
  return (
    cards +
    text(85, 137, "Value", ink, "tiny") +
    text(85, 191, "Min kg", ink, "tiny") +
    draw(
      row,
      (v, i) =>
        text(158 + 50 * i, 137, i, ink, "tiny") +
        box(
          158 + 50 * i,
          191,
          44,
          48,
          v <= 5 ? mint : "white",
          v <= 5 ? green : "#ddd9e7",
          7,
        ) +
        text(
          158 + 50 * i,
          191,
          isFinite(v) ? v : "–",
          v <= 5 ? green : gray,
          "tiny",
        ),
    )
  );
}
function graph(k, tsp) {
  const pts = [
      [262, 48],
      [658, 48],
      [658, 209],
      [262, 209],
    ],
    edges = tsp
      ? [
          [0, 1, 2],
          [1, 2, 3],
          [2, 3, 2],
          [3, 0, 4],
          [0, 2, 6],
          [1, 3, 7],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 0],
          [2, 3],
        ];
  return (
    draw(edges, ([i, j, w], a) => {
      const [x, y] = pts[i],
        [u, v] = pts[j],
        on = tsp && a <= k;
      return (
        line(`${x} ${y}L${u} ${v}`, on ? purple : gray, on ? 6 : 3) +
        (tsp
          ? box(
              a === 4 ? 385 : a === 5 ? 535 : (x + u) / 2,
              a > 3 ? 98 : (y + v) / 2,
              39,
              34,
              "#faf9fd",
              "none",
            ) +
            text(
              a === 4 ? 385 : a === 5 ? 535 : (x + u) / 2,
              a > 3 ? 98 : (y + v) / 2,
              w,
              on ? purple : ink,
            )
          : "")
      );
    }) +
    draw(pts, ([x, y], i) => {
      const c = tsp
        ? i <= k + 1
          ? lilac
          : "white"
        : k < 0
          ? "white"
          : [lilac, k ? mint : "white", k ? "#ffe2a8" : "white", lilac][i];
      return (
        circle(x, y, 31, c, c === lilac ? purple : ink) + text(x, y, "ABCD"[i])
      );
    })
  );
}
function jobs(k) {
  const bar = (order, y, cost) => {
    let x = 167;
    return (
      draw([...order], (j) => {
        let w = j === "A" ? 260 : 130;
        x += w;
        return (
          box(
            x - w / 2,
            y,
            w - 6,
            59,
            { A: lilac, B: mint, C: "#ffe6b6" }[j],
            "none",
          ) +
          text(x - w / 2, y, j) +
          text(x, y + 47, (x - 167) / 130, ink, "tiny")
        );
      }) + text(765, y, `cost ${cost}`, purple)
    );
  };
  if (k === 3) return bar("ACB", 62, 20) + bar("BAC", 178, 14);
  return (
    text(460, 42, "A before C", purple, "hand") +
    (k < 1
      ? draw(
          ["A", "B", "C"],
          (j, i) =>
            box(190 + i * 270, 145, 230, 100) +
            text(190 + i * 270, 125, j, purple) +
            text(
              190 + i * 270,
              165,
              `${i ? 1 : 2} h  ·  weight ${[1, 3, 2][i]}`,
              ink,
              "tiny",
            ),
        )
      : bar(k === 1 ? "ACB" : "BAC", 125, k === 1 ? 20 : 14))
  );
}
function walks(k) {
  const edge = (x) => line(`${x} 130h124m-14-10 14 10-14 10`, purple);
  return (
    edge(192) +
    edge(392) +
    edge(592) +
    line("377 98c90-94 250-87 303-5m-18-5 18 5 1-17", gray) +
    line("320 109c-76-87 76-87 29-17m-1-17 1 17 16-7", gray) +
    draw(
      [..."SABT"],
      (v, i) =>
        circle(
          155 + i * 200,
          130,
          33,
          i === 2 && k === 2 ? "#eee" : lilac,
          purple,
        ) + text(155 + i * 200, 130, v),
    ) +
    text(
      460,
      218,
      [
        "3 steps from S to T",
        "S → A",
        "S → A → A → T     or     S → A → B → T",
        "Without B:   S → A → A → T",
        "S → A → B → T",
      ][k + 1],
      purple,
      "hand",
    )
  );
}
function bins(k) {
  if (k === 0)
    return (
      draw(
        ["Empty", "A · 2", "B · 3"],
        (s, i) =>
          box(190 + i * 270, 120, 200, 105, i ? lilac : "white", purple) +
          text(190 + i * 270, 120, s),
      ) + text(460, 215, "3 choices for one bin", purple, "hand")
    );
  if (k > 0)
    return draw(["–", "A", "B"], (a, i) =>
      draw(["–", "A", "B"], (b, j) => {
        const ok = i * j === 2,
          c = k === 1 ? purple : ok ? green : gray;
        return (
          box(
            260 + j * 200,
            50 + i * 78,
            166,
            60,
            ok && k > 1 ? mint : "white",
            c,
          ) +
          text(260 + j * 200, 50 + i * 78, `${a}  |  ${b}`, c) +
          (!ok && k > 1
            ? line(`${210 + j * 200} ${50 + i * 78}h100`, gray)
            : "")
        );
      }),
    );
  return (
    tile(143, 125, 2) +
    tile(263, 125, 3) +
    arrow(378, 125) +
    draw(
      [608, 776],
      (x) =>
        line(`${x - 65} 63v128h130V63`, purple, 5) + text(x, 125, "?", purple),
    ) +
    text(687, 225, "capacity 3 each", purple, "hand")
  );
}
const diagrams = [
  (k) => sums(k, false),
  (k) => sums(k, true),
  (k) => bag(k, false),
  (k) => bag(k, true),
  (k) => graph(k, true),
  jobs,
  (k) => graph(k, false),
  walks,
  bins,
];
const pad = (n) => String(n).padStart(2, "0");
const skriptaMap = {
  machines: [
    [3, 3, 4, 4, 6],
    [7, 7, 8, 8, 12],
    [10, 10, 10, 10, 11],
    [11, 11, 11, 11, 11, 13, 13],
    [5, 5, 5, 6, 6, 6, 6, 6],
    [6],
    [6],
  ],
  theorems: [
    [24, 24, 15, 26, 26, 24, 27],
    [24, 24, 25, 25, 25, 25, 25, 25],
    [32, 32, 33, 33, 33],
    [16, 16, 16, 16, 18],
    [27, 27, 28, 28],
    [19, 19, 22, 22],
    [30, 30, 30, 30, 31, 31],
  ],
  np: [
    [55, 14, 36, 36, 36],
    [37, 37, 38, 41],
    [44, 45, 45],
    [46, 48, 48],
    [49, 49, 51],
    [55, 58, 58, 58, 60],
    [94, 94, 97, 98],
    [101, 103],
  ],
  approx: [
    [63, 64, 64],
    [66, 66, 75, 76],
    [69, 71, 73],
    [79, 80, 82, 84],
    [85, 85],
    [86, 87, 88],
    [105, 111, 114],
  ],
};
const dpSlides = [
  ["slidy_6_tlac.pdf", "Slides 06", 8],
  ["slidy_6_tlac.pdf", "Slides 06", 8],
  ["slidy_7_tlac.pdf", "Slides 07", 11],
  ["slidy_7_tlac.pdf", "Slides 07", 14],
  ["slidy_6_tlac.pdf", "Slides 06", 15],
  ["slidy_6_tlac.pdf", "Slides 06", 2],
  ["slidy_6_tlac.pdf", "Slides 06", 3],
  ["slidy_6_tlac.pdf", "Slides 06", 6],
  ["slidy_7_tlac.pdf", "Slides 07", 9],
];
const shortDeck = {
  "1_MRAM_TS_ slidy.pdf": "Slides 01",
  "slidy_2_tlac.pdf": "Slides 02",
  "slidy_3_tlac.pdf": "Slides 03",
  "04slidy.pdf": "Slides 04",
  "slidy_5_tlac.pdf": "Slides 05",
  "slidy_6_tlac.pdf": "Slides 06",
  "slidy_7_tlac.pdf": "Slides 07",
  "08_tlac.pdf": "Slides 08",
  "slidy_09.pdf": "Slides 09",
  "10_spolu_tlac.pdf": "Slides 10",
  "HennieStearns66.pdf": "HS66 Paper",
};
function resolveSources(i, n, l, slide) {
  if (!slide) {
    const [sf, sl, sp] = dpSlides[i];
    return [
      [
        "VZaV_skripta_dec2025.pdf",
        "Skripta",
        l.page + 5,
        `${l.ref} · p. ${l.page}`,
      ],
      [sf, sl, sp, `PDF · p. ${sp}`],
    ];
  }
  const mapRow = skriptaMap[currentDeck]?.[i] || [1];
  const bookPage = mapRow[Math.min(n, mapRow.length - 1)];
  let [pf, , pp] = slide.source;
  if (pf === "VZaV_skripta_dec2025.pdf") {
    [pf, pp] =
      currentDeck === "np" && i === 4
        ? ["slidy_6_tlac.pdf", 2]
        : ["10_spolu_tlac.pdf", 3];
  }
  return [
    ["VZaV_skripta_dec2025.pdf", "Skripta", bookPage + 5, `p. ${bookPage}`],
    [pf, shortDeck[pf] || "Slides", pp, `p. ${pp}`],
  ];
}
const compact = matchMedia("(max-width:950px)");
function closeMenu() {
  document.body.classList.toggle("closed", compact.matches);
}
closeMenu();
compact.onchange = closeMenu;
let chapter = 0,
  step = 0;
let topics = lessons;
const length = (i) =>
  topics[i].slides?.length ?? 1 + topics[i].run.length + topics[i].code.length;
const syntax = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replace(
      /\b(def|if|for|return|in|not|import|from|@?cache)\b|\b(True|False|\d+)\b/g,
      (v, key) => (key ? `<b>${v}</b>` : `<em>${v}</em>`),
    );
function renderAlgorithm(i, n) {
  const l = lessons[i],
    j = n - l.run.length - 1,
    phase = n === 0 ? 0 : j < 0 ? 1 : 2;
  const part = phase === 2 ? l.code[j] : phase === 1 ? l.run[n - 1] : null;
  const title = `<div class="eyebrow">Algorithm ${pad(i + 1)}</div><h1>${l.name}</h1>`;
  const art =
    phase === 2
      ? ""
      : `<figure><svg viewBox="0 0 920 260" role="img" aria-label="${part?.[0] ?? l.question}">${diagrams[i](n - 1)}</svg></figure>`;
  let html;
  if (phase === 2) {
    const compactLine = (v) =>
      i >= 5 ? v.replace(/^ +/, (space) => " ".repeat(space.length / 2)) : v;
    const width = Math.max(
      ...l.code.flatMap(([s]) =>
        s.split("\n").map((v) => compactLine(v).length),
      ),
    );
    document.documentElement.style.setProperty("--cols", width + 7);
    const lines = draw(l.code.slice(0, j + 1), ([s], a) =>
      draw(
        s.split("\n"),
        (v) =>
          `<code class="${a === j ? "live" : ""}">${syntax(compactLine(v))}</code>`,
      ),
    );
    html = `<div class="split"><pre>${lines}</pre><div><div class="eyebrow">Step ${j + 1} of ${l.code.length}</div><h2>${part[1]}</h2><p>${part[2]}</p></div></div>`;
  } else
    html = `<p>${part ? `${n} / ${l.run.length} &nbsp; · &nbsp; ${part[0]}` : l.question}</p>${art}<div class="note"><div class="bulb">${icon(part ? "play" : "bulb")}</div><div><h3>${part ? "What happens" : "Key idea"}</h3><p>${part ? part[1] : l.idea}</p></div></div>`;
  $("section").innerHTML =
    `<article class="${["idea", "run", "code"][phase]}">${title}${html}</article>`;
  if ($("pre")) $("pre").scrollTop = $("pre").scrollHeight;
  return phase;
}
function show(i, n) {
  chapter = i;
  step = n;
  const l = topics[i],
    total = length(i),
    slide = l.slides?.[n];
  const starts = slide ? l.starts : [0, 1, l.run.length + 1];
  const phase = slide
    ? starts.filter((x) => x <= n).length - 1
    : renderAlgorithm(i, n);
  if (slide) renderMachine(l, slide, i);
  if (window.renderMathInElement) {
    renderMathInElement($("section"), {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      ignoredTags: [
        "script",
        "noscript",
        "style",
        "textarea",
        "pre",
        "code",
        "svg",
      ],
      throwOnError: false,
    });
  }
  $("section").scrollTop = 0;
  $("nav").innerHTML = draw(
    topics,
    (v, a) =>
      `<button class="${a === i ? "on" : ""}" ${a === i ? 'aria-current="step"' : ""}><span>${pad(a + 1)}</span>${v.name}</button>`,
  );
  $("nav")
    .querySelectorAll("button")
    .forEach(
      (b, a) =>
        (b.onclick = () => {
          closeMenu();
          show(a, 0);
        }),
    );
  const srcs = resolveSources(i, n, l, slide);
  $("#sources").innerHTML = srcs
    .map(
      ([file, label, page, sub]) =>
        `<a href="material/${encodeURI(file)}#page=${page}" target="_blank" rel="noopener" title="${label} (${sub})"><span>${label}<small>${sub}</small></span>${icon("link")}</a>`,
    )
    .join("");
  $("#phases").innerHTML = (l.tabs ?? ["The idea", "Example run", "Python"])
    .map(
      (v, a) =>
        `<button class="${phase === a ? "on" : ""}">${icon((l.icons ?? ["bulb", "play", slide ? "book" : "code"])[a] ?? "play")}${v}</button>`,
    )
    .join("<i></i>");
  $("#phases")
    .querySelectorAll("button")
    .forEach((b, a) => (b.onclick = () => show(i, starts[a])));
  $("#count").innerHTML = `<b>${pad(n + 1)}</b> &nbsp;/&nbsp; ${pad(total)}`;
  $("#progress").innerHTML = draw(
    Array(total).fill(0),
    (_, a) => `<i class="${a <= n ? "done" : ""}"></i>`,
  );
  $("#back").disabled = !i && !n;
  $("#next").innerHTML =
    (i === topics.length - 1 && n === total - 1 ? "Restart" : "Next") +
    icon("right");
  document.title = `${l.name} · ${deckMeta[currentDeck].title}`;
}
function move(delta) {
  if (compact.matches) closeMenu();
  if (step + delta < 0) {
    if (chapter) show(chapter - 1, length(chapter - 1) - 1);
  } else if (step + delta >= length(chapter))
    show((chapter + 1) % topics.length, 0);
  else show(chapter, step + delta);
}
$("#menu").innerHTML = icon("menu");
$("#menu").onclick = () => document.body.classList.toggle("closed");
$("#full").innerHTML = icon("full");
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
if (!document.fullscreenEnabled) $("#full").style.visibility = "hidden";
$("#back").innerHTML = icon("left");
$("#back").onclick = () => move(-1);
$("#next").onclick = () => move(1);
document.addEventListener("keydown", (e) => {
  if (
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    !["ArrowLeft", "ArrowRight", " "].includes(e.key)
  )
    return;
  e.preventDefault();
  move(e.key === "ArrowLeft" ? -1 : 1);
});
$("main").addEventListener("click", (e) => {
  if (compact.matches && !e.target.closest("#menu")) closeMenu();
});
const deckMeta = {
  dp: {
    title: "Dynamic Programming",
    brand: "Dynamic<br>Programming",
    list: lessons,
  },
  machines: {
    title: "Machine Models",
    brand: "Machine<br>Models",
    list: machineLessons,
  },
  theorems: {
    title: "Complexity Theorems",
    brand: "Complexity<br>Theorems",
    list: theoremLessons,
  },
  np: {
    title: "P, NP & Reductions",
    brand: "P, NP &amp;<br>Reductions",
    list: npLessons,
  },
  approx: {
    title: "Approx & Probability",
    brand: "Approx &amp;<br>Probability",
    list: approxLessons,
  },
};
let currentDeck = "dp";
function openTopic() {
  const parts = location.hash.slice(1).split(":");
  currentDeck = deckMeta[parts[0]] ? parts[0] : "dp";
  const meta = deckMeta[currentDeck];
  topics = meta.list;
  $(".brand span").innerHTML = meta.brand;
  document.querySelectorAll("#decks a").forEach((a) => {
    const on = a.dataset.deck === currentDeck;
    a.classList.toggle("on", on);
    a.setAttribute("aria-selected", on ? "true" : "false");
  });
  closeMenu();
  const c = Math.min(topics.length - 1, Math.max(0, +parts[1] || 0));
  const s = Math.min(length(c) - 1, Math.max(0, +parts[2] || 0));
  show(c, s);
}
window.addEventListener("hashchange", openTopic);
openTopic();
