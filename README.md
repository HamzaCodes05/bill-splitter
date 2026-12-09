# Tip & Bill Splitter

A small browser app: enter a restaurant bill, a tip percentage and a number of people; it shows the tip, the total and what each person pays.

**Who it is for:** diners at a restaurant – a group member who has to settle the check, or a solo diner who just wants the tip and total. **Why this choice:** it is a small, universal problem with real edge cases (rounding cents, zero people, bad input) that can be specified and tested precisely. Product documents: [docs/app-roles.md](docs/app-roles.md), [docs/jobs-to-be-done.md](docs/jobs-to-be-done.md), [docs/user-stories.md](docs/user-stories.md).

## Prerequisites
- Node.js 20+ and npm (installing packages from the public npm registry; no accounts or keys).
- A current Chrome, Edge, Firefox or Safari.

## Install and run
```
npm install
npm run dev
```
Open http://localhost:3000 (the port is set in `vite.config.js`). Production build: `npm run build && npm run preview`.

## Run the tests
```
npm test
```
Covers the calculation and validation logic in `src/lib/calc.js`. The UI was checked by hand and with a headless Chrome screenshot (not included).

## Structure
```
index.html            Vite entry
src/main.jsx          React bootstrap
src/App.jsx           form state and layout
src/components/       Field, TipPresets, Result
src/lib/calc.js       pure calculation + validation (tested)
src/lib/format.js     currency formatting
src/styles.css        styles
```
Stack: React 18 + Vite 5.

## AI tool
Claude Code with Claude Sonnet 5.5 (`claude-sonnet-5-5`). Transcript: `transcripts/`.

## Code changed by hand
None.

## Assumptions
- USD, `$` formatting. Limits: bill > 0 and ≤ 1,000,000.00; tip 0–100% (up to 2 decimals); people 1–100 whole.
- Money is computed in integer cents (no floating-point drift). Tip is rounded to the nearest cent.
- Each person's share is rounded **up** to the next cent so the group never underpays; the app tells the user when the shares then add up to slightly more than the total.
- Inputs use `.` as the decimal separator and no thousands separators.
- Not implemented (see user stories): uneven splits, round-to-whole-dollar, other currencies.
