# Vibe Coding — Just Tell the Computer What You Want

A ~40-minute presentation on **vibe coding** for a **non-technical audience** — Karpathy-centered: where it started (his Feb 2025 tweet), where it is now (2026, "agentic engineering"), best practices, and a live demo.

## What's inside

| File | What it is |
|------|-----------|
| **`Vibe_Coding_For_Everyone.pptx`** | The 17-slide deck, with speaker notes embedded in each slide and scannable QR codes. |
| **`demo_vibe_sandbox.html`** | An offline, interactive live demo. Double-click → open in any browser → press **F** for full screen. Click "Send next prompt" three times and watch a tip-calculator app build itself from plain-English prompts. No wifi or install needed. |
| **`Speaker_Script.md`** | Printable narration, timing map, live-demo runbook, ranked demo ideas, YouTube picks, and Q&A prep. |
| **`Prompt_Pack.md`** | Take-home handout: copy-paste starter prompts, a do/don't table, and a prompt-writing cheat sheet. |
| **`build_deck.js`** | The generator for the deck (Node + [pptxgenjs](https://gitbrent.github.io/PptxGenJS/)). |

## Run the demo

Just open `demo_vibe_sandbox.html` in a browser — it's self-contained. `F` = full screen, `space` / `→` = send the next prompt.

## Rebuild the deck

```bash
npm install -g pptxgenjs react react-dom react-icons sharp qrcode
NODE_PATH=$(npm root -g) node build_deck.js
```

## Learn more (YouTube)

- [Karpathy — Vibe Coding Full Tutorial (Zero Coding)](https://www.youtube.com/watch?v=dan3QfN3CDU)
- [Karpathy's new rule — "agentic engineering"](https://www.youtube.com/watch?v=3eRwONE_8-g)

---

*Built with [Claude Code](https://claude.com/claude-code).*
