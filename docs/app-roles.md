# App Roles

The app has no accounts or saved data, so there is one kind of user at a time, but two roles with different needs.

## R-1 Diner Paying the Bill
A Diner Paying the Bill is a person at a restaurant table who has to settle the check for a group (often the one who put the card down) and wants everyone's share to be fair. They can enter the bill, choose or type a tip percentage, set the number of people, and see the tip, total and per-person amount. They can reset and start again. They must never be shown a number that is wrong or left over from earlier input when the current input is invalid.

## R-2 Solo Diner
A Solo Diner is a person eating alone (or paying only for themselves) who wants to know what to leave as a tip and what the final cost is. They can enter the bill and a tip percentage and see the tip and total, with people left at 1. Unlike the Diner Paying the Bill, they do not care about splitting and must not be forced to enter or understand a group size. They must never be shown a "split" breakdown or rounding note that does not apply to a single payer.
