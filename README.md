# ⌨️ KeyFlow — Typing Speed Trainer

A dependency-free web app that measures your typing speed (WPM) and accuracy against the clock, with per-character feedback as you type.

![KeyFlow screenshot](screenshot.png)

**Live demo:** https://bgp0.github.io/typing-speed-trainer/

## Features

- Three difficulty levels: easy everyday words, full sentences with punctuation, and code/SQL snippets full of symbols
- 15s / 30s / 60s tests — the clock starts on your first keystroke, not before
- Live stats while you type: WPM, accuracy %, seconds left, and a progress bar
- Per-character colouring (green = correct, red = mistake) with a caret underline on the next character
- Best WPM and your last 8 results saved in `localStorage`, shown in a history list
- Finishing the text early ends the test immediately with a summary line

## How WPM is calculated

Standard typing-test maths: `(correct characters / 5) / minutes elapsed`, where 5 characters count as one "word". Accuracy is `correct / typed` characters. Only correctly typed characters count toward speed, so mashing keys does not help.

## Tech & design decisions

- Plain HTML, CSS and vanilla JavaScript — zero external dependencies, works offline
- State is a handful of variables (`target`, `startedAt`, `duration`, `level`); rendering is a pure function of that state plus the input value
- A 250ms interval drives the countdown and live WPM so the numbers move smoothly without re-rendering on every animation frame
- Dark, keyboard-focused design with a monospace prompt so character widths stay predictable

## Project structure

```
typing-speed-trainer/
├── index.html      # page structure
├── css/style.css   # all styling
├── js/main.js      # texts, timer, scoring, history
└── screenshot.png
```

## Getting started

Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
```

## Roadmap

- [ ] Arabic / RTL typing texts
- [ ] Words-per-minute graph over the test duration
- [ ] Custom text paste-in mode

## Disclaimer

Demo project. Scores are computed locally in your browser and are not comparable to proctored typing certifications.

## License

MIT
