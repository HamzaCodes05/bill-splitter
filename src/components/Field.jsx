export default function Field({ id, label, prefix, suffix, error, children, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={'input-wrap' + (error ? ' invalid' : '')}>
        {prefix && <span className="affix">{prefix}</span>}
        <input id={id} autoComplete="off" aria-invalid={!!error} aria-describedby={`${id}-err`} {...inputProps} />
        {suffix && <span className="affix">{suffix}</span>}
      </div>
      {children}
      <p className="err" id={`${id}-err`} role="alert">{error}</p>
    </div>
  );
}
