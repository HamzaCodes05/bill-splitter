import { useState } from 'react';
import { calculate } from './lib/calc.js';
import Field from './components/Field.jsx';
import TipPresets from './components/TipPresets.jsx';
import Result from './components/Result.jsx';

const INITIAL = { bill: '', tip: '15', people: '1' };

export default function App() {
  const [form, setForm] = useState(INITIAL);
  const [touched, setTouched] = useState(false); // no errors on first load

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setTouched(true);
  };
  const result = calculate(form.bill, form.tip, form.people);
  const errors = touched && !result.ok ? result.errors : {};

  return (
    <main className="card">
      <header>
        <h1>Tip &amp; Bill Splitter</h1>
        <p>Split the check, tip included.</p>
      </header>

      <form onSubmit={(e) => e.preventDefault()} noValidate>
        <Field id="bill" label="Bill amount" prefix="$" inputMode="decimal" placeholder="48.50"
          value={form.bill} onChange={(e) => set('bill')(e.target.value)} error={errors.bill} />

        <Field id="tip" label="Tip" suffix="%" inputMode="decimal"
          value={form.tip} onChange={(e) => set('tip')(e.target.value)} error={errors.tip}>
          <TipPresets value={form.tip} onPick={set('tip')} />
        </Field>

        <Field id="people" label="Number of people" inputMode="numeric"
          value={form.people} onChange={(e) => set('people')(e.target.value)} error={errors.people} />

        <button type="button" className="reset" onClick={() => { setForm(INITIAL); setTouched(false); document.getElementById('bill').focus(); }}>
          Reset
        </button>
      </form>

      {touched && result.ok && <Result result={result} />}
    </main>
  );
}
