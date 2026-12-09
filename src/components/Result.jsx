import { formatMoney } from '../lib/format.js';

export default function Result({ result }) {
  const shares = result.perPersonCents * result.people;
  const rounded = result.people > 1 && shares !== result.totalCents;
  return (
    <section className="result" aria-live="polite">
      <p className="label">Each person pays</p>
      <p className="big">{formatMoney(result.perPersonCents)}</p>
      <dl>
        <dt>Tip</dt><dd>{formatMoney(result.tipCents)}</dd>
        <dt>Total</dt><dd>{formatMoney(result.totalCents)}</dd>
      </dl>
      {rounded && (
        <p className="note">Shares are rounded up to the next cent, so together they come to {formatMoney(shares)}.</p>
      )}
    </section>
  );
}
