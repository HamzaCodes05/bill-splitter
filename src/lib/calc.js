// Pure logic: integer cents / basis points, so no floating-point drift.
const NUM = /^\d+(\.\d{1,2})?$/;
const MAX_BILL_CENTS = 100000000; // 1,000,000.00
const MAX_PEOPLE = 100;

// "12.34" -> 1234 (exact), or null when not a plain number with <=2 decimals
function toHundredths(s) {
  if (!NUM.test(s)) return null;
  const [w, f = ''] = s.split('.');
  return Number(w) * 100 + Number((f + '00').slice(0, 2));
}

function calculate(billStr, tipStr, peopleStr) {
  const errors = {};
  const bill = String(billStr ?? '').trim();
  const tip = String(tipStr ?? '').trim();
  const ppl = String(peopleStr ?? '').trim();

  let billCents = null, tipBp = null, people = null;

  if (bill === '') errors.bill = 'Enter the bill amount.';
  else if (/^-/.test(bill)) errors.bill = 'Bill cannot be negative.';
  else if ((billCents = toHundredths(bill)) === null) errors.bill = 'Bill must be a number with at most 2 decimals, like 48.50.';
  else if (billCents === 0) errors.bill = 'Bill must be greater than 0.';
  else if (billCents > MAX_BILL_CENTS) errors.bill = 'Bill cannot exceed 1,000,000.00.';

  if (tip === '') errors.tip = 'Enter a tip percentage (0 for no tip).';
  else if (/^-/.test(tip)) errors.tip = 'Tip cannot be negative.';
  else if ((tipBp = toHundredths(tip)) === null) errors.tip = 'Tip must be a number with at most 2 decimals, like 15 or 12.5.';
  else if (tipBp > 10000) errors.tip = 'Tip cannot exceed 100%.';

  if (ppl === '') errors.people = 'Enter the number of people.';
  else if (!/^\d+$/.test(ppl) || Number(ppl) < 1) errors.people = 'People must be a whole number of at least 1.';
  else if (Number(ppl) > MAX_PEOPLE) errors.people = 'People cannot exceed ' + MAX_PEOPLE + '.';
  else people = Number(ppl);

  if (Object.keys(errors).length) return { ok: false, errors };

  const tipCents = Math.round(billCents * tipBp / 10000);
  const totalCents = billCents + tipCents;
  // Round each share UP so the group never underpays; sum may exceed total by < people cents.
  const perPersonCents = Math.ceil(totalCents / people);
  return { ok: true, tipCents, totalCents, perPersonCents, people };
}

export { calculate, toHundredths, MAX_BILL_CENTS, MAX_PEOPLE };
