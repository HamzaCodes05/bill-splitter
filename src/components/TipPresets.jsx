const PRESETS = ['10', '15', '20'];

export default function TipPresets({ value, onPick }) {
  return (
    <div className="presets" role="group" aria-label="Tip presets">
      {PRESETS.map((p) => (
        <button key={p} type="button" className={value === p ? 'active' : ''} aria-pressed={value === p} onClick={() => onPick(p)}>
          {p}%
        </button>
      ))}
    </div>
  );
}
