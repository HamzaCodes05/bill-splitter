# User Stories with Acceptance Criteria

Amounts are in USD. "Bill" max is 1,000,000.00; tip 0–100%; people 1–100 (assumptions, see README).

## S-1 Calculate tip and total (serves J-3, J-2) — Implemented
As a Solo Diner, I want to enter a bill and a tip percentage and see the tip and total, so that I know exactly what to pay.
- Given bill 100, tip 15, people 1, when I have typed the values, then I see Tip $15.00, Total $115.00 and Each person pays $115.00, without pressing any button.
- Given bill 19.99 and tip 15, then Tip is $3.00 and Total is $22.99 (tip rounded to nearest cent, exact decimal arithmetic).
- Given tip 0, then Tip is $0.00 and Total equals the bill. Given tip 100, then the Total is double the bill.
- Given bill 1000000 and tip 100, then the result shows Total $2,000,000.00 with no error. Given bill 0.01, tip 0, then Total is $0.01.
- Given a result is showing, when I change any field, then the result updates immediately.

## S-2 Split between people (serves J-1) — Implemented
As a Diner Paying the Bill, I want to enter the number of people, so that I see what each person pays.
- Given bill 100, tip 15, people 4, then Each person pays $28.75.
- Given bill 100, tip 0, people 3, then Each person pays $33.34 and a note says shares are rounded up and together come to $100.02.
- Given the split is exact (people 4 above), then no rounding note is shown. Given people 1, then no rounding note is shown.
- Given people 100, then the result shows normally. Given people 101, then the message "People cannot exceed 100." appears and no result is shown.

## S-3 Quick tip presets (serves J-2) — Implemented
As a Diner Paying the Bill, I want one-click 10%, 15% and 20% tip buttons, so that I can compare tip levels quickly.
- Given a valid bill, when I click 20%, then the tip field shows 20 and the result updates to a 20% tip.
- Given I then type 12.5 in the tip field, then the result uses 12.5% (custom values allowed with up to 2 decimals).
- Given the tip field is 15 on first load, then 15 is the default and no error is shown before I type.

## S-4 Clear messages for invalid input (serves J-4, J-1) — Implemented
As a Diner Paying the Bill, I want a clear message when something I typed is invalid, so that I never rely on a wrong number.
- Given bill is empty after I have started typing, then "Enter the bill amount." appears next to the bill field and no result is shown.
- Given bill "abc", "1e3" or "1.234", then "Bill must be a number with at most 2 decimals, like 48.50." appears and no result is shown.
- Given bill -5, then "Bill cannot be negative."; given bill 0, then "Bill must be greater than 0."; given bill 1000000.01, then "Bill cannot exceed 1,000,000.00."
- Given tip -1, "x", or 100.01, then a tip-specific message appears (negative / number with at most 2 decimals / "Tip cannot exceed 100%.").
- Given people 0, 2.5, -2 or empty, then "People must be a whole number of at least 1." (or "Enter the number of people.") appears. This covers division by zero: no result is ever computed for 0 people.
- Given more than one field is invalid, then each field shows its own message at the same time.
- Given an error is showing and I correct the field, then the message disappears and the result appears without reloading.
- Given an error is showing, then the previous valid result is hidden, not left on screen.

## S-5 Reset (serves J-4) — Implemented
As a Diner Paying the Bill, I want to reset the form, so that I can start a new bill.
- Given any values and results, when I click Reset, then bill is empty, tip is 15, people is 1, no result and no error messages are shown, and the cursor is in the bill field.

## S-6 Works in the browser with no account (serves J-3, J-1) — Implemented
As a Solo Diner, I want to use the app in a normal browser on my phone or laptop with no sign-up, so that I can use it at the table.
- Given the README steps (`npm install`, `npm run dev`), when I open the printed URL in a current browser, then the app loads with no login, network service or API key.
- Given a phone-width screen, then the form fits without horizontal scrolling and a numeric keypad is offered for the fields. (Not yet verified on a physical phone.)

## S-7 Uneven split (serves J-1) — Not implemented
As a Diner Paying the Bill, I want to assign different shares to different people, so that someone who ate less pays less. (Criteria to be written.)

## S-8 Round total up to a whole amount (serves J-3) — Not implemented
As a Solo Diner, I want to round the total to the next whole dollar, so that I can pay in round cash. (Criteria to be written.)

## S-9 Other currencies (serves J-1, J-3) — Not implemented
As a Diner Paying the Bill, I want to choose the currency, so that the symbols and decimals match where I am eating. (Criteria to be written.)
