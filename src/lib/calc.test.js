import test from 'node:test';
import assert from 'node:assert';
import { calculate } from './calc.js';

test('normal case', () => {
  const r = calculate('100', '15', '4');
  assert.deepStrictEqual([r.tipCents, r.totalCents, r.perPersonCents], [1500, 11500, 2875]);
});
test('no float drift: 0.10 + 0.20 style amounts', () => {
  const r = calculate('19.99', '15', '1');
  assert.deepStrictEqual([r.tipCents, r.totalCents], [300, 2299]);
});
test('per-person rounds up', () => {
  assert.strictEqual(calculate('100', '0', '3').perPersonCents, 3334);
});
test('zero tip allowed, 100% tip allowed', () => {
  assert.ok(calculate('10', '0', '1').ok);
  assert.strictEqual(calculate('10', '100', '1').totalCents, 2000);
});
test('boundaries', () => {
  assert.ok(calculate('1000000', '100', '100').ok);
  assert.ok(calculate('0.01', '0', '1').ok);
  assert.ok(!calculate('1000000.01', '0', '1').ok);
  assert.ok(!calculate('10', '100.01', '1').ok);
  assert.ok(!calculate('10', '10', '101').ok);
});
test('invalid inputs give messages, never ok', () => {
  for (const [b, t, p, f] of [['', '10', '1', 'bill'], ['abc', '10', '1', 'bill'], ['-5', '10', '1', 'bill'],
    ['0', '10', '1', 'bill'], ['1.234', '10', '1', 'bill'], ['1e3', '10', '1', 'bill'], ['10', '', '1', 'tip'],
    ['10', '-1', '1', 'tip'], ['10', 'x', '1', 'tip'], ['10', '10', '0', 'people'], ['10', '10', '2.5', 'people'],
    ['10', '10', '', 'people'], ['10', '10', '-2', 'people']]) {
    const r = calculate(b, t, p);
    assert.ok(!r.ok && r.errors[f], `${b}|${t}|${p}`);
  }
});
test('several errors reported at once', () => {
  assert.deepStrictEqual(Object.keys(calculate('', '', '').errors), ['bill', 'tip', 'people']);
});
