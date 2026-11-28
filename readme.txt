# Maharashtra District Court Clerk — Marathi Typing Test (Kruti Dev 055 / 010)

A standalone, browser-based Marathi legal typing test simulator built for **Maharashtra District Court Clerk** exam preparation. It uses **HTML5**, **CSS3**, **Vanilla JavaScript**, and **jsdiff** to replicate official 30 WPM qualifying rules, Numpad Alt-code input, strict exam safeguards, and word-level error evaluation.

---

## 1. Project Folder Structure

Place all files in a single folder with a `fonts/` subfolder:

```text
maharashtra-court-typing-test/
├── index.html          # Main UI, exam controls, modals, and scorecard layout
├── style.css           # @font-face rules, Top-Bottom/Side-by-Side grids, and diff colors
├── script.js           # Typing engine, safeguards, jsdiff scoring, and localStorage state
├── passages.json       # Built-in 300+ word Maharashtra District Court legal passages
├── README.md           # Setup, customization, and scoring reference
└── fonts/              # Place your Kruti Dev font files here (not bundled)
    ├── KrutiDev055.woff2
    ├── KrutiDev055.ttf
    ├── KrutiDev010.woff2
    └── KrutiDev010.ttf
```

---

## 2. Quick Setup (What You Must Do First)

1. **Add the Font Files:**
   - Copy `KrutiDev055.ttf` (and/or `.woff2`) into the `fonts/` folder.
   - Optionally add `KrutiDev010.ttf` / `.woff2` if you want to switch between both fonts in the header.
   - *If the font files are missing or misnamed, Marathi passages will display as raw English ASCII characters.*

2. **Run the Application:**
   - **Option A (No Server Needed):** Double-click `index.html` to open it directly in Chrome, Edge, or Brave. If `fetch('./passages.json')` is blocked by browser `file://` security rules, `script.js` automatically loads `FALLBACK_PASSAGES`.
   - **Option B (Local HTTP Server — Recommended):** Run `npx serve .` or VS Code **Live Server** so `passages.json` loads dynamically without relying on the fallback array.

3. **Keyboard Setup:**
   - Keep your OS keyboard layout set to **English (US / India)**—do **not** switch Windows to Marathi Phonetic/InScript, because Kruti Dev maps English QWERTY keystrokes directly to Devanagari glyphs.
   - Turn **NumLock ON** to use right-hand Numpad `Alt + 0xxx` codes.

---

## 3. How Everything Works Under the Hood

### A. How Kruti Dev 055 & Alt-Codes Are Recognized
- Kruti Dev is an **ASCII-mapped legacy font**, not Unicode Devanagari. For example, typing `egkjk"Vª` renders visually as **महाराष्ट्र**, while the browser stores the exact ASCII string `"egkjk\"Vª"`.
- When you hold `Alt` and enter a 4-digit code on the numeric keypad (e.g., `Alt + 0170` for `्र` or `Alt + 0216` for `क्र`), Windows inserts the corresponding extended ASCII character (`ª`, `Ø`) directly into `<textarea>`.
- `script.js` compares the candidate's raw ASCII string against the reference passage's ASCII string word-by-word.

### B. Typing Safeguards & Controls
- **Auto-Start:** The countdown starts on your first printable keystroke (ignoring `Shift`, `Alt`, `Control`, and `NumLock`).
- **Auto-Scroll:** As you advance word by word, the active word stays centered vertically inside the passage pane in both **Top-Bottom** and **Side-by-Side** layouts.
- **Exam Restrictions:** Copy (`Ctrl+C`), Paste (`Ctrl+V`), Cut (`Ctrl+X`), Undo (`Ctrl+Z`), `Tab`, `Enter`, arrow keys, right-click menus, and mouse cursor jumping inside the typing box are blocked.
- **Backspace Modes:**
  - *Unrestricted:* Edit any typed text freely.
  - *Current Word Only:* Blocks `Backspace` once you press `Spacebar` to finish a word.
  - *Disabled:* Blocks `Backspace` completely.

### C. Error Counting & Official Scoring (`script.js`)
1. **Sanitization:** Curly quotes, em/en dashes, and extra spaces are normalized before evaluation.
2. **Untyped-Tail Cutoff:** When the timer ends, the reference passage is sliced at the last word you typed so remaining untyped lines at the bottom are **not** counted as omission errors.
3. **Mistake Classification (`Diff.diffWords`):**
   - **Full Mistake (`1.0` penalty):** Misspelled word, omitted word, or extra inserted word.
   - **Half Mistake (`0.5` penalty):** Punctuation-only mismatch (`,`, `-`, `'`, `"`, `(`, `)`) or missing/extra space.
4. **Formulas & Passing Rule:**
   - **Gross WPM** = `(Total Keystrokes ÷ 5) ÷ Elapsed Minutes`
   - **Net WPM** = `Math.max(0, Gross WPM − (Total Penalty Mistakes ÷ Elapsed Minutes))`
   - **Accuracy %** = `((Typed Words − Total Penalty Mistakes) ÷ Typed Words) × 100`
   - **PASS Criteria:** `Net WPM >= 30` **AND** `Error % <= 5%` (`Accuracy >= 95%`).

---

## 4. Where to Make Changes (Customization Guide)

| What You Want to Change | File | Where to Edit |
| :--- | :--- | :--- |
| **Add/edit built-in passages** | `passages.json` **and** `script.js` | Update `passages.json` AND copy the same array into `FALLBACK_PASSAGES` at the top of `script.js` so `file://` mode stays in sync. |
| **Add custom passages via UI** | Browser (`localStorage`) | Click **+ Add Custom Passage** in the app header (stored under key `mh_court_custom_passages_v1`). |
| **Change font size or line height** | `style.css` | Edit `.kruti-text` (`font-size: 24px; line-height: 1.8;`)—keep identical values so matras never clip. |
| **Change box height** | `style.css` | Edit `.passage-box, .typing-box` (`height: 290px` for Top-Bottom, `440px` for Side-by-Side). |
| **Change passing WPM or error %** | `script.js` | Inside `finishTest()`, edit `const isPass = netWpm >= 30 && errorPct <= 5 && typedWords.length > 0;`. |
| **Add more Alt-codes to cheat sheet** | `index.html` | Add a `<tr>` row inside `<table class="alt-table">` in `#cheatSheetModal`. |
| **Work completely offline (no CDN)** | `index.html` | Download `diff.min.js` (jsdiff v5.2.0) locally and replace the `<script src="https://cdn.jsdelivr.net/...">` tag with `./diff.min.js`. |
