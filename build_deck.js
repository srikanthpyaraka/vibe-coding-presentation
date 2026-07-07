const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const QRCode = require("qrcode");
const fa = require("react-icons/fa");
const fa6 = require("react-icons/fa6");

// ---------- Palette (energetic "vibe" neon on deep indigo) ----------
const C = {
  ink: "12142E", ink2: "1C1F45", paper: "F6F7FB", card: "FFFFFF",
  text: "1E2138", muted: "6B7089",
  coral: "FF5A6E", cyan: "17C3B2", amber: "FBBF24", violet: "7C6BFF",
};
const W = 13.333, H = 7.5, MX = 0.7;
const mkShadow = (o = {}) => ({ type: "outer", color: "000000", blur: 9, offset: 3, angle: 90, opacity: 0.14, ...o });

function svg(Icon, color, size = 256) { return ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { color, size: String(size) })); }
async function png(Icon, color) { const buf = await sharp(Buffer.from(svg(Icon, color, 256))).png().toBuffer(); return "image/png;base64," + buf.toString("base64"); }
async function qr(text, dark = "#12142E") { const u = await QRCode.toDataURL(text, { margin: 1, width: 400, color: { dark, light: "#FFFFFF" } }); return u.replace(/^data:/, ""); }

async function main() {
  const ICON = {
    chat: await png(fa.FaCommentDots, "#FFFFFF"), bolt: await png(fa.FaBolt, "#FFFFFF"),
    x: await png(fa6.FaXTwitter, "#FFFFFF"), quote: await png(fa.FaQuoteLeft, "#FF5A6E"),
    users: await png(fa.FaUsers, "#FFFFFF"), wrench: await png(fa.FaWrench, "#FFFFFF"),
    rocket: await png(fa.FaRocket, "#FFFFFF"), shield: await png(fa.FaShieldAlt, "#FFFFFF"),
    clip: await png(fa.FaClipboardList, "#FFFFFF"), vial: await png(fa.FaVial, "#FFFFFF"),
    userchk: await png(fa.FaUserCheck, "#FFFFFF"), bulb: await png(fa.FaLightbulb, "#FFFFFF"),
    play: await png(fa.FaPlay, "#FFFFFF"), check: await png(fa.FaCheckCircle, "#17C3B2"),
    warn: await png(fa.FaExclamationTriangle, "#FFFFFF"), robot: await png(fa.FaRobot, "#FFFFFF"),
    sitemap: await png(fa.FaSitemap, "#FFFFFF"), micro: await png(fa.FaMicrophone, "#FFFFFF"),
    star: await png(fa.FaStar, "#FFFFFF"), eye: await png(fa.FaEye, "#FFFFFF"),
    seed: await png(fa.FaSeedling, "#FFFFFF"), key: await png(fa.FaKey, "#FFFFFF"),
    hand: await png(fa.FaHandPointer, "#FFFFFF"), gift: await png(fa.FaGift, "#FFFFFF"),
    youtube: await png(fa.FaYoutube, "#FFFFFF"), flag: await png(fa.FaFlagCheckered, "#FFFFFF"),
    stopwatch: await png(fa.FaStopwatch, "#FFFFFF"),
  };
  const QR_LOVABLE = await qr("https://lovable.dev");
  const QR_KARPATHY = await qr("https://www.youtube.com/watch?v=dan3QfN3CDU");

  const pres = new pptxgen();
  pres.defineLayout({ name: "W", width: W, height: H });
  pres.layout = "W";
  pres.author = "Srikanth Pyaraka";
  pres.title = "Vibe Coding: Just Tell the Computer What You Want";

  const NOTES = {
    1: "Warm open: 'Raise your hand if you've had an idea for an app or a tool — and hit a wall because you can't code, or the dev team was slammed.' That wall is what today dissolves. Set expectations: story, where it stands in 2026, how to do it well, a LIVE demo, and — most importantly — you'll leave ready to try it yourself today. ~40 min.",
    2: "The whole shift in one slide. Old way: learn to code for years, or hire and wait. New way: describe what you want in plain English and the AI writes it. Bottom line is a near-direct Karpathy quote — 'you say stuff, run stuff, and it mostly works.'",
    3: "Clean definition: building software by describing what you want in everyday language and letting AI write the code. Three traits: lead with intent, AI does the typing, you steer by feel. Analogy: ordering at a restaurant vs. cooking.",
    4: "Origin + credibility in one. Feb 2, 2025, Andrej Karpathy posts this almost offhand — read the quote aloud. Why it mattered: he's a founding member of OpenAI, ran AI for Tesla's self-driving, and taught millions. Not hype — when he says something changed, people listen. 4.5M+ views; Collins Word of the Year 2025.",
    5: "What he actually described — a conversation, not typing. Walk the four steps: say (even by voice) → run → see → nudge and repeat. The reframe at the bottom is the heart of the talk: you stop being the typist and become the director. Optional analogy: film-and-darkroom cameras gave way to the smartphone — everyone could suddenly take photos. This is that moment for software.",
    6: "Prove it's mainstream with 2026 data. ~41% of new code is AI-generated. ~$4.7B market, ~38%/yr. 92% of US devs use AI tools daily. Crucially for this room: 63% of users are NOT professional developers. And it went from slang to Collins Word of the Year 2025 in a year.",
    7: "Two things at once: the tools (no need to understand how they work) and what people actually build. Tools: Cursor, Lovable, Claude Code, ChatGPT — same promise, 'describe it and it gets built.' Right side: relatable outputs — a small-business site, an internal form, a pitch prototype, a personal app, a dashboard, an automation. Ask: 'which of these would help you this week?'",
    8: "Keep it current and honest. Even Karpathy moved on — in early 2026 he called vibe coding 'passé' and now favors 'agentic engineering.' They're not rivals, they're two modes: vibe coding 'raises the floor' (anyone can build; great for prototypes, low stakes); agentic engineering 'preserves the ceiling' (plan first, human reviews, built for production). Skill = picking the right mode.",
    9: "The honest caveat — don't oversell. Speed is easy; trust is hard. Only 29% of devs trust AI's code; ~1.7x more major issues; 45% of samples had a common security flaw. Not a reason to avoid it — the reason a human still makes it correct, safe, and trustworthy. Sets up best practices.",
    10: "The core checklist — straight from how Karpathy and pros actually work. 1) Start with a plan, not just vibes. 2) Work in small steps — one feature per prompt beats one giant prompt. 3) Always test it. 4) Stay the boss — read what changed, ask it to explain in plain words. 5) Guard sensitive stuff (passwords, customer data, payments) with a real expert before going live.",
    11: "The one line to remember: AI is the fastest intern you'll ever have — you're still the manager. Let it do the fast work; keep the judgment, taste, and accountability. Pause; let it land.",
    12: "DEMO — this is the moment. Open the offline sandbox (demo_vibe_sandbox.html) full screen, or show the tool live if wifi's solid. Send three small, specific prompts — exactly the Karpathy habits: build a basic tip calculator → add split-by-people → make it premium with tip presets and a purple theme. Narrate: 'I never told it HOW, only WHAT — and I never touched code.' The sandbox is your safe backup: it always works, no wifi, no login.",
    13: "The call to action — get them moving. Challenge: build something tiny before lunch. Three steps: pick a tiny thing, open one free tool, type ONE plain sentence — then iterate. Emphasize: you cannot break anything, the only failure is not starting. If you can, have them open a tool on their phone/laptop right now and type one sentence. Make it feel doable in 5 minutes — like the calculator they just watched.",
    14: "The giveaway — send them off with resources. Left: four copy-ready starter prompts that follow best practice (specific, one feature each, ask-for-explanation). Right: where to go — the tools, and the best YouTube to learn from (Karpathy's zero-coding tutorial, his 'agentic engineering' talk). Point out the two QR codes: one opens Lovable to start now, one opens Karpathy's tutorial. Mention the take-home prompt pack file if you're sharing it.",
    15: "Bring it home for THIS team. Four implications: ideas move faster (test in a day), more people can build (not everything waits in the eng queue), judgment matters more (knowing what to build is the edge), and a new valuable skill is reviewing AI's work, not fearing it. Tie to a real team example if you can.",
    16: "The closing thought. Software went from something you hire out to something you can have a conversation with. The winners won't be the fastest typists — they'll be the clearest thinkers who know what to ask for and can tell when it's right. Deliver slowly.",
    17: "Thank the room and open for questions — invite the skeptical 'can it really do X?' ones. Sources and the YouTube picks are on screen.",
  };

  function footer(s, n) {
    if (NOTES[n]) s.addNotes(NOTES[n]);
    s.addText("Vibe Coding  ·  From Karpathy's tweet to your team", { x: MX, y: H - 0.42, w: 8, h: 0.3, fontSize: 9, color: C.muted, fontFace: "Calibri", align: "left", margin: 0 });
    s.addText(String(n), { x: W - 1.2, y: H - 0.42, w: 0.5, h: 0.3, fontSize: 9, color: C.muted, fontFace: "Calibri", align: "right", margin: 0 });
  }
  function header(s, eyebrow, title, accent = C.coral) {
    s.addText(eyebrow.toUpperCase(), { x: MX, y: 0.5, w: 11, h: 0.35, fontSize: 13, bold: true, color: accent, charSpacing: 2, fontFace: "Calibri", margin: 0 });
    s.addText(title, { x: MX, y: 0.85, w: W - 2 * MX, h: 0.95, fontSize: 31, bold: true, color: C.text, fontFace: "Cambria", margin: 0 });
  }
  function iconCircle(s, x, y, d, icon, fill) {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, shadow: mkShadow({ blur: 6, offset: 2, opacity: 0.18 }) });
    const p = d * 0.28; s.addImage({ data: icon, x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p });
  }
  function card(s, x, y, w, h, fill = C.card) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: fill }, line: { color: "E7E9F2", width: 1 }, shadow: mkShadow() });
  }

  let s;

  // 1. TITLE
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addShape(pres.shapes.OVAL, { x: 10.4, y: -1.6, w: 4.4, h: 4.4, fill: { color: C.coral, transparency: 78 }, line: { type: "none" } });
  s.addShape(pres.shapes.OVAL, { x: -1.3, y: 4.7, w: 4.2, h: 4.2, fill: { color: C.cyan, transparency: 82 }, line: { type: "none" } });
  s.addText("A PLAIN-ENGLISH GUIDE FOR EVERYONE", { x: MX, y: 1.55, w: 11, h: 0.4, fontSize: 14, bold: true, color: C.cyan, charSpacing: 3, fontFace: "Calibri", margin: 0 });
  s.addText("Vibe Coding", { x: MX, y: 2.05, w: 12, h: 1.35, fontSize: 72, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  s.addText([{ text: "Just tell the computer ", options: { color: "FFFFFF" } }, { text: "what you want.", options: { color: C.amber, bold: true } }], { x: MX, y: 3.35, w: 12, h: 0.8, fontSize: 30, fontFace: "Cambria", italic: true, margin: 0 });
  s.addText("How plain-English conversation became the world's fastest way to build software — where it started, where it is now, and how you can start today.", { x: MX, y: 4.35, w: 9.6, h: 1.0, fontSize: 16, color: "C9CCE6", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.15 });
  s.addShape(pres.shapes.LINE, { x: MX, y: 5.95, w: 2.4, h: 0, line: { color: C.coral, width: 2.5 } });
  s.addText("Presented by Srikanth Pyaraka", { x: MX, y: 6.15, w: 8, h: 0.4, fontSize: 14, bold: true, color: "FFFFFF", fontFace: "Calibri", margin: 0 });
  s.addNotes(NOTES[1]);

  // 2. OLD vs NEW
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "The big idea", "Building software used to require a specialist. Now it requires a sentence.");
  const colW = (W - 2 * MX - 0.5) / 2;
  card(s, MX, 2.15, colW, 3.9);
  s.addText("THE OLD WAY", { x: MX + 0.4, y: 2.45, w: colW - 0.8, h: 0.4, fontSize: 15, bold: true, color: C.muted, charSpacing: 1.5, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Learn a programming language for years", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Write code line by line, exactly right", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Hire developers and wait weeks", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "One typo can break everything", options: { bullet: true } },
  ], { x: MX + 0.4, y: 3.0, w: colW - 0.8, h: 2.8, fontSize: 16, color: C.text, fontFace: "Calibri" });
  const x2 = MX + colW + 0.5;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x2, y: 2.15, w: colW, h: 3.9, rectRadius: 0.1, fill: { color: C.ink }, shadow: mkShadow({ opacity: 0.22 }) });
  s.addText("THE VIBE-CODING WAY", { x: x2 + 0.4, y: 2.45, w: colW - 0.8, h: 0.4, fontSize: 15, bold: true, color: C.cyan, charSpacing: 1.5, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Describe what you want in plain English", options: { bullet: true, breakLine: true, paraSpaceAfter: 10, color: "FFFFFF" } },
    { text: "The AI writes the code for you", options: { bullet: true, breakLine: true, paraSpaceAfter: 10, color: "FFFFFF" } },
    { text: "See a working result in minutes", options: { bullet: true, breakLine: true, paraSpaceAfter: 10, color: "FFFFFF" } },
    { text: "Not happy? Just ask for a change", options: { bullet: true, color: "FFFFFF" } },
  ], { x: x2 + 0.4, y: 3.0, w: colW - 0.8, h: 2.8, fontSize: 16, fontFace: "Calibri" });
  s.addText("“You say stuff, run stuff, and it mostly works.”  — the whole idea in one line.", { x: MX, y: 6.35, w: W - 2 * MX, h: 0.5, fontSize: 15, italic: true, color: C.muted, align: "center", fontFace: "Cambria", margin: 0 });
  footer(s, 2);

  // 3. WHAT IT IS
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "Definition", "So what exactly is “vibe coding”?");
  card(s, MX, 2.1, W - 2 * MX, 2.15);
  iconCircle(s, MX + 0.45, 2.5, 1.0, ICON.chat, C.coral);
  s.addText([
    { text: "Vibe coding", options: { bold: true, color: C.text } },
    { text: " is building software by ", options: { color: C.text } },
    { text: "describing what you want in everyday language", options: { bold: true, color: C.coral } },
    { text: " and letting an AI write the actual code — while you focus on the ", options: { color: C.text } },
    { text: "idea, not the syntax.", options: { bold: true, color: C.text } },
  ], { x: MX + 1.75, y: 2.4, w: W - 2 * MX - 2.2, h: 1.55, fontSize: 21, fontFace: "Cambria", valign: "middle", margin: 0, lineSpacingMultiple: 1.15 });
  const traits = [
    ["You lead with intent", "You say the goal (“make a booking form”), not the instructions.", C.cyan],
    ["The AI does the typing", "It writes, and rewrites, the code behind the scenes.", C.violet],
    ["You steer by feel", "See the result, react, ask for tweaks — repeat until it's right.", C.amber],
  ];
  const tw = (W - 2 * MX - 1.0) / 3;
  traits.forEach((t, i) => {
    const tx = MX + i * (tw + 0.5); card(s, tx, 4.55, tw, 2.15);
    s.addShape(pres.shapes.OVAL, { x: tx + 0.35, y: 4.85, w: 0.28, h: 0.28, fill: { color: t[2] } });
    s.addText(t[0], { x: tx + 0.8, y: 4.8, w: tw - 1.1, h: 0.45, fontSize: 16, bold: true, color: C.text, fontFace: "Calibri", margin: 0, valign: "middle" });
    s.addText(t[1], { x: tx + 0.35, y: 5.35, w: tw - 0.7, h: 1.2, fontSize: 13.5, color: C.muted, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.1 });
  });
  footer(s, 3);

  // 4. WHERE IT STARTED (tweet + credibility)
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addText("WHERE IT STARTED", { x: MX, y: 0.5, w: 11, h: 0.4, fontSize: 13, bold: true, color: C.cyan, charSpacing: 2.5, fontFace: "Calibri", margin: 0 });
  s.addText("February 2, 2025 — one tweet names a movement", { x: MX, y: 0.87, w: W - 2 * MX, h: 0.7, fontSize: 28, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 1.85, w: W - 2 * MX, h: 3.55, rectRadius: 0.08, fill: { color: C.ink2 }, line: { color: "34386E", width: 1 }, shadow: mkShadow({ opacity: 0.3 }) });
  iconCircle(s, MX + 0.5, 2.2, 0.85, ICON.x, "000000");
  s.addText("Andrej Karpathy", { x: MX + 1.55, y: 2.18, w: 9, h: 0.4, fontSize: 17, bold: true, color: "FFFFFF", fontFace: "Calibri", margin: 0 });
  s.addText("@karpathy   ·   OpenAI founding member · ex-Director of AI, Tesla · taught millions", { x: MX + 1.55, y: 2.56, w: 10, h: 0.35, fontSize: 12.5, color: "8A8FC4", fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "“There's a new kind of coding I call ", options: {} },
    { text: "vibe coding", options: { bold: true, color: C.amber } },
    { text: ", where you fully give in to the vibes, embrace exponentials, and forget that the code even exists.”", options: {} },
  ], { x: MX + 0.55, y: 3.2, w: W - 2 * MX - 1.1, h: 1.95, fontSize: 24, color: "FFFFFF", italic: true, fontFace: "Cambria", margin: 0, lineSpacingMultiple: 1.18 });
  s.addText([
    { text: "4.5M+ ", options: { bold: true, color: C.coral } },
    { text: "views    •    Sparked an entire industry    •    Collins Dictionary ", options: { color: "C9CCE6" } },
    { text: "Word of the Year 2025", options: { bold: true, color: C.cyan } },
  ], { x: MX, y: 5.7, w: W - 2 * MX, h: 0.6, fontSize: 16, align: "center", fontFace: "Calibri", margin: 0 });
  footer(s, 4);

  // 5. WHAT HE MEANT (workflow)
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "The original workflow", "What he actually described: a conversation, not a keyboard grind");
  const steps = [
    [ICON.micro, "Say stuff", "Talk or type what you want — even by voice.", C.coral],
    [ICON.play, "Run stuff", "The AI writes it; you run it and watch it work.", C.cyan],
    [ICON.eye, "See stuff", "Look at the result. Something off? Copy the error back.", C.violet],
    [ICON.chat, "Nudge & repeat", "“Make the button blue.” Reality catches up to your vision.", C.amber],
  ];
  const sw = (W - 2 * MX - 3 * 0.4) / 4;
  steps.forEach((st, i) => {
    const sx = MX + i * (sw + 0.4); card(s, sx, 2.25, sw, 3.15);
    iconCircle(s, sx + sw / 2 - 0.5, 2.55, 1.0, st[0], st[3]);
    s.addText(`0${i + 1}`, { x: sx, y: 3.65, w: sw, h: 0.35, fontSize: 12, bold: true, color: st[3], align: "center", charSpacing: 1, fontFace: "Calibri", margin: 0 });
    s.addText(st[1], { x: sx + 0.15, y: 3.95, w: sw - 0.3, h: 0.5, fontSize: 17, bold: true, color: C.text, align: "center", fontFace: "Calibri", margin: 0 });
    s.addText(st[2], { x: sx + 0.2, y: 4.45, w: sw - 0.4, h: 0.9, fontSize: 12.5, color: C.muted, align: "center", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.1 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 5.75, w: W - 2 * MX, h: 0.95, rectRadius: 0.1, fill: { color: "FFF1E9" }, line: { color: C.coral, width: 1 } });
  s.addText([
    { text: "The key shift:  ", options: { bold: true, color: C.coral } },
    { text: "you stop being the typist and become the ", options: { color: C.text } },
    { text: "director", options: { bold: true, color: C.text } }, { text: ".", options: { color: C.text } },
  ], { x: MX + 0.4, y: 5.75, w: W - 2 * MX - 0.8, h: 0.95, fontSize: 18, fontFace: "Cambria", valign: "middle", margin: 0 });
  footer(s, 5);

  // 6. WHERE WE SEE IT NOW (stats + doughnut)
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "Where we see it now", "It's not a fad — it's now how a lot of software gets made", C.cyan);
  s.addChart(pres.charts.DOUGHNUT, [{ name: "Code", labels: ["Written by AI", "Written by humans"], values: [41, 59] }], {
    x: MX, y: 2.2, w: 4.6, h: 3.7, holeSize: 62, chartColors: [C.coral, "D8DBEA"],
    showLegend: true, legendPos: "b", legendColor: C.text, legendFontSize: 12, showValue: false, showPercent: false, chartArea: { fill: { color: C.paper } },
  });
  s.addText([{ text: "~41%", options: { bold: true, color: C.coral } }], { x: MX + 1.35, y: 3.35, w: 1.9, h: 0.6, fontSize: 30, align: "center", fontFace: "Cambria", margin: 0 });
  s.addText("of new code is\nAI-generated", { x: MX + 1.15, y: 3.9, w: 2.3, h: 0.6, fontSize: 11, color: C.muted, align: "center", fontFace: "Calibri", margin: 0 });
  const rstats = [
    ["$4.7B", "estimated vibe-coding market in 2026, growing ~38% a year", C.cyan],
    ["92%", "of U.S. developers use AI coding tools every day", C.violet],
    ["63%", "of vibe-coding users are NOT professional developers", C.amber],
  ];
  const rx = MX + 5.1, rW = W - MX - rx;
  rstats.forEach((r, i) => {
    const ry = 2.2 + i * 1.32; card(s, rx, ry, rW, 1.15);
    s.addText(r[0], { x: rx + 0.35, y: ry, w: 2.3, h: 1.15, fontSize: 38, bold: true, color: r[2], align: "center", valign: "middle", fontFace: "Cambria", margin: 0 });
    s.addShape(pres.shapes.LINE, { x: rx + 2.7, y: ry + 0.28, w: 0, h: 0.6, line: { color: "E0E2EE", width: 1.5 } });
    s.addText(r[1], { x: rx + 2.95, y: ry, w: rW - 3.2, h: 1.15, fontSize: 14, color: C.text, valign: "middle", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.05 });
  });
  s.addText([
    { text: "From slang to Collins Dictionary Word of the Year 2025 in about twelve months.", options: { italic: true, color: C.muted } },
  ], { x: MX, y: 6.25, w: W - 2 * MX, h: 0.5, fontSize: 14, align: "center", fontFace: "Cambria", margin: 0 });
  footer(s, 6);

  // 7. TOOLS + WHAT PEOPLE BUILD
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "The toolbox & the payoff", "The tools that made it real — and what people build with them");
  const leftW = 5.9;
  card(s, MX, 2.15, leftW, 4.3);
  s.addText("THE TOOLS  (you don't need to know how they work)", { x: MX + 0.4, y: 2.4, w: leftW - 0.8, h: 0.35, fontSize: 12, bold: true, color: C.coral, charSpacing: 0.5, fontFace: "Calibri", margin: 0 });
  const tools = [
    [ICON.wrench, "Cursor", "AI code editor — hit ~$2B/yr revenue.", C.coral],
    [ICON.rocket, "Lovable", "Describe an app, get a website. ~$400M/yr.", C.cyan],
    [ICON.robot, "Claude Code", "Builds & edits whole projects by chat.", C.violet],
    [ICON.chat, "ChatGPT & co.", "General assistants to generate & fix code.", C.amber],
  ];
  tools.forEach((t, i) => {
    const ty = 2.9 + i * 0.85;
    iconCircle(s, MX + 0.4, ty, 0.6, t[0], t[3]);
    s.addText(t[1], { x: MX + 1.15, y: ty - 0.02, w: leftW - 1.4, h: 0.35, fontSize: 15.5, bold: true, color: C.text, fontFace: "Calibri", margin: 0 });
    s.addText(t[2], { x: MX + 1.15, y: ty + 0.31, w: leftW - 1.4, h: 0.35, fontSize: 12.5, color: C.muted, fontFace: "Calibri", margin: 0 });
  });
  const rgt = MX + leftW + 0.5, rgtW = W - MX - rgt;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rgt, y: 2.15, w: rgtW, h: 4.3, rectRadius: 0.1, fill: { color: C.ink }, shadow: mkShadow() });
  s.addText("WHAT PEOPLE ACTUALLY BUILD", { x: rgt + 0.4, y: 2.4, w: rgtW - 0.8, h: 0.35, fontSize: 12, bold: true, color: C.cyan, charSpacing: 0.5, fontFace: "Calibri", margin: 0 });
  const builds = [
    ["A small-business website", C.coral], ["Internal tools & forms", C.cyan],
    ["Clickable pitch prototypes", C.violet], ["Personal apps, made your way", C.amber],
    ["Dashboards from messy data", C.coral], ["Everyday automations", C.cyan],
  ];
  builds.forEach((b, i) => {
    const by = 2.95 + i * 0.56;
    s.addShape(pres.shapes.OVAL, { x: rgt + 0.45, y: by + 0.05, w: 0.22, h: 0.22, fill: { color: b[1] } });
    s.addText(b[0], { x: rgt + 0.85, y: by - 0.05, w: rgtW - 1.2, h: 0.4, fontSize: 15.5, color: "FFFFFF", fontFace: "Calibri", valign: "middle", margin: 0 });
  });
  footer(s, 7);

  // 8. VIBE vs AGENTIC
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "The plot twist", "Even Karpathy moved on — “vibe coding” vs. “agentic engineering”");
  const cw2 = (W - 2 * MX - 0.5) / 2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 2.2, w: cw2, h: 4.1, rectRadius: 0.1, fill: { color: "FFF1F3" }, line: { color: C.coral, width: 1.2 }, shadow: mkShadow({ opacity: 0.1 }) });
  iconCircle(s, MX + 0.4, 2.55, 0.85, ICON.bolt, C.coral);
  s.addText("Vibe coding", { x: MX + 1.4, y: 2.65, w: cw2 - 1.6, h: 0.6, fontSize: 22, bold: true, color: C.text, fontFace: "Cambria", valign: "middle", margin: 0 });
  s.addText("“Raises the floor”", { x: MX + 1.4, y: 3.15, w: cw2 - 1.6, h: 0.4, fontSize: 14, italic: true, color: C.coral, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Anyone can build something that works", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Fast, playful, great for exploring ideas", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Perfect for prototypes, demos, personal apps", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Best when the stakes are low", options: { bullet: true } },
  ], { x: MX + 0.45, y: 3.75, w: cw2 - 0.9, h: 2.4, fontSize: 14.5, color: C.text, fontFace: "Calibri" });
  const gx = MX + cw2 + 0.5;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: gx, y: 2.2, w: cw2, h: 4.1, rectRadius: 0.1, fill: { color: "EAFBF8" }, line: { color: C.cyan, width: 1.2 }, shadow: mkShadow({ opacity: 0.1 }) });
  iconCircle(s, gx + 0.4, 2.55, 0.85, ICON.sitemap, C.cyan);
  s.addText("Agentic engineering", { x: gx + 1.4, y: 2.65, w: cw2 - 1.6, h: 0.6, fontSize: 22, bold: true, color: C.text, fontFace: "Cambria", valign: "middle", margin: 0 });
  s.addText("“Preserves the ceiling”  (2026)", { x: gx + 1.4, y: 3.15, w: cw2 - 1.6, h: 0.4, fontSize: 14, italic: true, color: "0E8C7F", fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Plan first, then let AI agents build and test", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Human reviews architecture and correctness", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Built for production and real customers", options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } },
    { text: "Expertise becomes a bigger multiplier, not smaller", options: { bullet: true } },
  ], { x: gx + 0.45, y: 3.75, w: cw2 - 0.9, h: 2.4, fontSize: 14.5, color: C.text, fontFace: "Calibri" });
  footer(s, 8);

  // 9. THE HONEST CAVEAT
  s = pres.addSlide(); s.background = { color: C.ink };
  iconCircle(s, MX, 0.75, 0.9, ICON.warn, C.coral);
  s.addText("THE HONEST CAVEAT", { x: MX + 1.2, y: 0.8, w: 10, h: 0.4, fontSize: 13, bold: true, color: C.coral, charSpacing: 2.5, fontFace: "Calibri", valign: "middle", margin: 0 });
  s.addText("Speed is easy. Trust is the hard part.", { x: MX + 1.2, y: 1.15, w: 10.5, h: 0.6, fontSize: 30, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  const risks = [
    ["Only 29%", "of developers trust the code AI produces — even as almost everyone uses it", C.amber],
    ["1.7×", "more major issues found in AI-assisted code vs. human-written code", C.coral],
    ["45%", "of AI-generated samples contained a common security vulnerability", C.violet],
  ];
  const rw2 = (W - 2 * MX - 2 * 0.5) / 3;
  risks.forEach((r, i) => {
    const x = MX + i * (rw2 + 0.5);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.35, w: rw2, h: 2.75, rectRadius: 0.1, fill: { color: C.ink2 }, line: { color: "34386E", width: 1 }, shadow: mkShadow({ opacity: 0.28 }) });
    s.addText(r[0], { x: x + 0.2, y: 2.7, w: rw2 - 0.4, h: 1.0, fontSize: 46, bold: true, color: r[2], align: "center", fontFace: "Cambria", margin: 0 });
    s.addText(r[1], { x: x + 0.35, y: 3.75, w: rw2 - 0.7, h: 1.2, fontSize: 14, color: "C9CCE6", align: "center", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.12 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 5.45, w: W - 2 * MX, h: 1.1, rectRadius: 0.1, fill: { color: "2A1E3A" }, line: { color: C.amber, width: 1 } });
  s.addText([
    { text: "The takeaway:  ", options: { bold: true, color: C.amber } },
    { text: "AI makes it fast to produce code — but a human still has to make it ", options: { color: "FFFFFF" } },
    { text: "correct, safe, and trustworthy.", options: { bold: true, color: "FFFFFF" } },
  ], { x: MX + 0.4, y: 5.45, w: W - 2 * MX - 0.8, h: 1.1, fontSize: 16.5, fontFace: "Cambria", valign: "middle", margin: 0, lineSpacingMultiple: 1.1 });
  footer(s, 9);

  // 10. BEST PRACTICES (5 habits)
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "Best practices — the Karpathy way", "Five habits for vibe coding you can actually trust", C.cyan);
  const bp = [
    [ICON.clip, "Start with a plan", "Say what you're building and why before you build. A short spec beats pure vibes.", C.coral],
    [ICON.seed, "Work in small steps", "One feature per prompt beats one giant prompt. Easy to check, easy to undo.", C.cyan],
    [ICON.vial, "Always test it", "Click it, try to break it, ask “what if?” Don't assume it works because it looks done.", C.violet],
    [ICON.userchk, "Stay the boss", "Read what changed; ask it to explain in plain words. You own the result.", C.amber],
    [ICON.key, "Guard the sensitive stuff", "Passwords, customer data, payments: get a real expert to review before going live.", "0E8C7F"],
  ];
  const g1w = (W - 2 * MX - 2 * 0.45) / 3;
  bp.slice(0, 3).forEach((b, i) => {
    const x = MX + i * (g1w + 0.45), y = 2.15; card(s, x, y, g1w, 2.0);
    iconCircle(s, x + 0.35, y + 0.35, 0.75, b[0], b[3]);
    s.addText(`${i + 1}. ${b[1]}`, { x: x + 1.25, y: y + 0.35, w: g1w - 1.5, h: 0.75, fontSize: 15.5, bold: true, color: C.text, fontFace: "Calibri", valign: "middle", margin: 0 });
    s.addText(b[2], { x: x + 0.35, y: y + 1.15, w: g1w - 0.7, h: 0.75, fontSize: 12.5, color: C.muted, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.08 });
  });
  const g2off = (W - 2 * MX - (2 * g1w + 0.45)) / 2;
  bp.slice(3, 5).forEach((b, i) => {
    const x = MX + g2off + i * (g1w + 0.45), y = 4.35; card(s, x, y, g1w, 2.0);
    iconCircle(s, x + 0.35, y + 0.35, 0.75, b[0], b[3]);
    s.addText(`${i + 4}. ${b[1]}`, { x: x + 1.25, y: y + 0.35, w: g1w - 1.5, h: 0.75, fontSize: 15.5, bold: true, color: C.text, fontFace: "Calibri", valign: "middle", margin: 0 });
    s.addText(b[2], { x: x + 0.35, y: y + 1.15, w: g1w - 0.7, h: 0.75, fontSize: 12.5, color: C.muted, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.08 });
  });
  footer(s, 10);

  // 11. GOLDEN RULE
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addShape(pres.shapes.OVAL, { x: -1.5, y: 4.4, w: 4.6, h: 4.6, fill: { color: C.cyan, transparency: 84 }, line: { type: "none" } });
  iconCircle(s, W / 2 - 0.65, 1.2, 1.3, ICON.userchk, C.coral);
  s.addText("THE ONE RULE THAT COVERS ALL THE OTHERS", { x: MX, y: 2.75, w: W - 2 * MX, h: 0.4, fontSize: 14, bold: true, color: C.cyan, charSpacing: 2, align: "center", fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "AI is the fastest intern you'll ever have.\n", options: { color: "FFFFFF" } },
    { text: "You are still the manager.", options: { color: C.amber } },
  ], { x: MX, y: 3.25, w: W - 2 * MX, h: 1.7, fontSize: 40, bold: true, align: "center", fontFace: "Cambria", margin: 0, lineSpacingMultiple: 1.05 });
  s.addText("Let it do the fast work. Keep the judgment, the taste, and the accountability for yourself.", { x: MX + 1.5, y: 5.35, w: W - 2 * MX - 3, h: 0.9, fontSize: 17, color: "C9CCE6", align: "center", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.15 });
  footer(s, 11);

  // 12. DEMO (live sandbox)
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addShape(pres.shapes.OVAL, { x: 10.2, y: -1.4, w: 4.6, h: 4.6, fill: { color: C.coral, transparency: 80 }, line: { type: "none" } });
  iconCircle(s, MX, 0.9, 1.0, ICON.play, C.coral);
  s.addText("LIVE DEMO", { x: MX + 1.3, y: 0.95, w: 8, h: 0.4, fontSize: 14, bold: true, color: C.coral, charSpacing: 3, fontFace: "Calibri", valign: "middle", margin: 0 });
  s.addText("Watch plain English become an app", { x: MX + 1.3, y: 1.32, w: 10, h: 0.6, fontSize: 30, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  s.addText("Three small prompts — exactly the habits from the last slide. I never type code; I just describe and steer.", { x: MX, y: 2.5, w: 11, h: 0.6, fontSize: 16, color: "C9CCE6", fontFace: "Calibri", margin: 0 });
  const demo = [
    ["1", "Describe it", "“A tip calculator: bill, tip %, show the total. Clean and simple.”"],
    ["2", "Add a feature", "“Add a split-between-people option.” One small step."],
    ["3", "Make it nicer", "“Quick 15/18/20% buttons and a purple theme.”"],
    ["✓", "It just works", "A working app appears — no code touched by hand."],
  ];
  const ddw = (W - 2 * MX - 3 * 0.4) / 4;
  demo.forEach((d, i) => {
    const x = MX + i * (ddw + 0.4);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.35, w: ddw, h: 2.1, rectRadius: 0.1, fill: { color: C.ink2 }, line: { color: "34386E", width: 1 } });
    s.addText(d[0], { x: x + 0.3, y: 3.5, w: 0.9, h: 0.6, fontSize: 26, bold: true, color: C.cyan, fontFace: "Cambria", margin: 0 });
    s.addText(d[1], { x: x + 0.3, y: 4.12, w: ddw - 0.6, h: 0.4, fontSize: 15, bold: true, color: "FFFFFF", fontFace: "Calibri", margin: 0 });
    s.addText(d[2], { x: x + 0.3, y: 4.52, w: ddw - 0.6, h: 0.85, fontSize: 12, italic: true, color: "9DA2D0", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.08 });
  });
  s.addText([
    { text: "Running from  ", options: { color: "C9CCE6" } },
    { text: "demo_vibe_sandbox.html", options: { bold: true, color: C.amber } },
    { text: "  — 100% offline, no wifi or login needed. The perfect safety net.", options: { color: "C9CCE6" } },
  ], { x: MX, y: 5.75, w: W - 2 * MX, h: 0.7, fontSize: 14, italic: true, align: "center", fontFace: "Calibri", margin: 0 });
  footer(s, 12);

  // 13. YOUR TURN — start now (CTA)
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addShape(pres.shapes.OVAL, { x: 10.0, y: 3.6, w: 5.2, h: 5.2, fill: { color: C.cyan, transparency: 82 }, line: { type: "none" } });
  s.addShape(pres.shapes.OVAL, { x: -1.6, y: -1.7, w: 4.5, h: 4.5, fill: { color: C.coral, transparency: 82 }, line: { type: "none" } });
  s.addText("YOUR TURN", { x: MX, y: 0.7, w: 11, h: 0.4, fontSize: 14, bold: true, color: C.amber, charSpacing: 3, fontFace: "Calibri", margin: 0 });
  s.addText("Build something before lunch.", { x: MX, y: 1.1, w: W - 2 * MX, h: 0.9, fontSize: 38, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  const cta = [
    [ICON.bulb, "Pick a tiny thing", "A calculator, a one-page site, a checklist. Small enough to finish today.", C.coral],
    [ICON.rocket, "Open one free tool", "Lovable, Claude, or ChatGPT. No install, no setup — just open it.", C.cyan],
    [ICON.chat, "Type one sentence", "Describe what you want in plain English. Then look, react, and ask for a tweak.", C.violet],
  ];
  const ctw = (W - 2 * MX - 2 * 0.5) / 3;
  cta.forEach((c, i) => {
    const x = MX + i * (ctw + 0.5);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.35, w: ctw, h: 2.85, rectRadius: 0.1, fill: { color: C.ink2 }, line: { color: "34386E", width: 1 }, shadow: mkShadow({ opacity: 0.28 }) });
    iconCircle(s, x + 0.4, 2.7, 0.9, c[0], c[3]);
    s.addText(`${i + 1}`, { x: x + ctw - 0.85, y: 2.6, w: 0.6, h: 0.6, fontSize: 30, bold: true, color: "3A3F72", align: "right", fontFace: "Cambria", margin: 0 });
    s.addText(c[1], { x: x + 0.4, y: 3.7, w: ctw - 0.8, h: 0.45, fontSize: 18, bold: true, color: "FFFFFF", fontFace: "Calibri", margin: 0 });
    s.addText(c[2], { x: x + 0.4, y: 4.15, w: ctw - 0.8, h: 0.95, fontSize: 13, color: "C9CCE6", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.12 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MX, y: 5.55, w: W - 2 * MX, h: 1.0, rectRadius: 0.1, fill: { color: "2A1E3A" }, line: { color: C.amber, width: 1 } });
  s.addText([
    { text: "You can't break anything.  ", options: { bold: true, color: C.amber } },
    { text: "The only way to fail is to not start. Try it on your phone right now.", options: { color: "FFFFFF" } },
  ], { x: MX + 0.4, y: 5.55, w: W - 2 * MX - 0.8, h: 1.0, fontSize: 17, fontFace: "Cambria", valign: "middle", margin: 0 });
  footer(s, 13);

  // 14. PROMPT PACK + RESOURCES + QR
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "Take this with you", "A starter prompt pack — and where to learn more");
  const lpW = 6.6;
  card(s, MX, 2.15, lpW, 4.35);
  iconCircle(s, MX + 0.4, 2.45, 0.7, ICON.gift, C.coral);
  s.addText("COPY-READY STARTER PROMPTS", { x: MX + 1.25, y: 2.5, w: lpW - 1.5, h: 0.5, fontSize: 13, bold: true, color: C.coral, charSpacing: 0.5, fontFace: "Calibri", valign: "middle", margin: 0 });
  const prompts = [
    "“Build a one-page website for my [business] with a menu, hours, and a contact button. Keep it clean and modern.”",
    "“Make a form that collects a name, email, and message, and saves each entry to a list I can see.”",
    "“Now add [one small feature]. Change only that — keep everything else the same.”",
    "“Explain in plain English what this does, and what I should test before I trust it.”",
  ];
  prompts.forEach((p, i) => {
    const py = 3.15 + i * 0.85;
    s.addText(`${i + 1}`, { x: MX + 0.4, y: py, w: 0.4, h: 0.7, fontSize: 20, bold: true, color: [C.coral, C.cyan, C.violet, C.amber][i], fontFace: "Cambria", margin: 0, valign: "top" });
    s.addText(p, { x: MX + 0.9, y: py, w: lpW - 1.3, h: 0.8, fontSize: 12.5, color: C.text, italic: true, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.05 });
  });
  const rpX = MX + lpW + 0.5, rpW = W - MX - rpX;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rpX, y: 2.15, w: rpW, h: 4.35, rectRadius: 0.1, fill: { color: C.ink }, shadow: mkShadow() });
  s.addText("WHERE TO GO NEXT", { x: rpX + 0.4, y: 2.4, w: rpW - 0.8, h: 0.35, fontSize: 13, bold: true, color: C.cyan, charSpacing: 0.5, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Start now:  ", options: { bold: true, color: "FFFFFF" } },
    { text: "lovable.dev  ·  claude.com/claude-code", options: { color: "C9CCE6" } },
    { text: "\nWatch (YouTube):", options: { bold: true, color: "FFFFFF" } },
    { text: "\n• Karpathy — Vibe Coding Full Tutorial (Zero Coding)", options: { color: "C9CCE6" } },
    { text: "\n• Karpathy — his new rule: “agentic engineering”", options: { color: "C9CCE6" } },
    { text: "\nTake home:  ", options: { bold: true, color: "FFFFFF" } },
    { text: "Prompt_Pack.md", options: { color: C.amber } },
  ], { x: rpX + 0.4, y: 2.85, w: rpW - 0.8, h: 2.1, fontSize: 13, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.18 });
  // QR codes (two, centered in the panel)
  const qd = 1.1, qgap = 0.7, qtot = 2 * qd + qgap, q0 = rpX + (rpW - qtot) / 2, qy = 5.05;
  s.addShape(pres.shapes.RECTANGLE, { x: q0, y: qy, w: qd, h: qd, fill: { color: "FFFFFF" } });
  s.addImage({ data: QR_LOVABLE, x: q0 + 0.05, y: qy + 0.05, w: qd - 0.1, h: qd - 0.1 });
  s.addText("Start on Lovable", { x: q0 - 0.15, y: qy + qd + 0.04, w: qd + 0.3, h: 0.3, fontSize: 10, color: "C9CCE6", align: "center", fontFace: "Calibri", margin: 0 });
  const q1 = q0 + qd + qgap;
  s.addShape(pres.shapes.RECTANGLE, { x: q1, y: qy, w: qd, h: qd, fill: { color: "FFFFFF" } });
  s.addImage({ data: QR_KARPATHY, x: q1 + 0.05, y: qy + 0.05, w: qd - 0.1, h: qd - 0.1 });
  s.addText("Karpathy tutorial", { x: q1 - 0.15, y: qy + qd + 0.04, w: qd + 0.3, h: 0.3, fontSize: 10, color: "C9CCE6", align: "center", fontFace: "Calibri", margin: 0 });
  footer(s, 14);

  // 15. WHAT IT MEANS FOR US
  s = pres.addSlide(); s.background = { color: C.paper };
  header(s, "So what?", "What this means for a team like ours");
  const means = [
    [ICON.rocket, "Ideas move faster", "Test a concept in a day, not a quarter. Show, don't just describe.", C.coral],
    [ICON.users, "More people can build", "Not everything needs to wait in the engineering queue.", C.cyan],
    [ICON.shield, "Judgment matters more", "Knowing what to build — and what “good” means — is the real edge.", C.violet],
    [ICON.eye, "New skill: reviewing", "The valuable habit is checking AI's work, not fearing it.", C.amber],
  ];
  const mw = (W - 2 * MX - 0.5) / 2;
  means.forEach((m, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = MX + col * (mw + 0.5), y = 2.2 + row * 2.15; card(s, x, y, mw, 1.95);
    iconCircle(s, x + 0.4, y + 0.5, 0.95, m[0], m[3]);
    s.addText(m[1], { x: x + 1.6, y: y + 0.3, w: mw - 1.9, h: 0.5, fontSize: 18, bold: true, color: C.text, fontFace: "Calibri", margin: 0 });
    s.addText(m[2], { x: x + 1.6, y: y + 0.8, w: mw - 1.9, h: 1.0, fontSize: 14, color: C.muted, fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.12 });
  });
  footer(s, 15);

  // 16. REMEMBER ONE THING
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addShape(pres.shapes.OVAL, { x: 10.3, y: 3.6, w: 5.0, h: 5.0, fill: { color: C.coral, transparency: 82 }, line: { type: "none" } });
  s.addShape(pres.shapes.OVAL, { x: -1.5, y: -1.6, w: 4.3, h: 4.3, fill: { color: C.cyan, transparency: 84 }, line: { type: "none" } });
  s.addText("IF YOU REMEMBER ONE THING", { x: MX, y: 2.15, w: 11, h: 0.4, fontSize: 14, bold: true, color: C.cyan, charSpacing: 2.5, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Software went from something you ", options: { color: "FFFFFF" } },
    { text: "hire out", options: { color: C.muted } },
    { text: "\nto something you can ", options: { color: "FFFFFF" } },
    { text: "have a conversation with.", options: { color: C.amber } },
  ], { x: MX, y: 2.65, w: 11.8, h: 2.1, fontSize: 38, bold: true, fontFace: "Cambria", margin: 0, lineSpacingMultiple: 1.08 });
  s.addText("The winners won't be the fastest typists. They'll be the clearest thinkers — the people who know what to ask for and how to tell when it's right.", { x: MX, y: 4.95, w: 10.5, h: 1.1, fontSize: 17, color: "C9CCE6", fontFace: "Calibri", margin: 0, lineSpacingMultiple: 1.2 });
  footer(s, 16);

  // 17. THANK YOU + SOURCES
  s = pres.addSlide(); s.background = { color: C.ink };
  s.addText("Thank you", { x: MX, y: 1.5, w: 11, h: 1.1, fontSize: 54, bold: true, color: "FFFFFF", fontFace: "Cambria", margin: 0 });
  s.addText("Questions, reactions, and “can it really do X?” — all welcome.", { x: MX, y: 2.75, w: 11, h: 0.5, fontSize: 18, color: C.cyan, fontFace: "Calibri", margin: 0 });
  s.addShape(pres.shapes.LINE, { x: MX, y: 3.65, w: W - 2 * MX, h: 0, line: { color: "34386E", width: 1 } });
  s.addText("SOURCES & FURTHER READING", { x: MX, y: 3.9, w: 11, h: 0.35, fontSize: 12, bold: true, color: "8A8FC4", charSpacing: 2, fontFace: "Calibri", margin: 0 });
  s.addText([
    { text: "Andrej Karpathy — original “vibe coding” post (Feb 2, 2025), x.com/karpathy", options: { bullet: true, breakLine: true, paraSpaceAfter: 5 } },
    { text: "YouTube — “Karpathy Vibe Coding Full Tutorial (Zero Coding)” · “Vibe Coding Is Dead — Karpathy's New Rule”", options: { bullet: true, breakLine: true, paraSpaceAfter: 5 } },
    { text: "“Vibe coding is passé” & agentic engineering — The New Stack; Forbes (2026)", options: { bullet: true, breakLine: true, paraSpaceAfter: 5 } },
    { text: "State of Vibe Coding 2026 — Keyhole Software; Taskade; Hostinger; 13Labs", options: { bullet: true, breakLine: true, paraSpaceAfter: 5 } },
    { text: "Vibe vs. spec-driven development — InfoWorld; Towards Data Science  ·  Collins WotY 2025", options: { bullet: true } },
  ], { x: MX, y: 4.3, w: W - 2 * MX, h: 2.2, fontSize: 13, color: "C9CCE6", fontFace: "Calibri" });
  footer(s, 17);

  await pres.writeFile({ fileName: "/Users/srikanthpyaraka/Desktop/Presentation/VibeCoding/Vibe_Coding_For_Everyone.pptx" });
  console.log("DECK WRITTEN: 17 slides");
}
main().catch((e) => { console.error(e); process.exit(1); });
