
function InputField({
  id,
  label,
  value,
  onChange,
  onBlur,
  type = 'number',
  min,
  max,
  step,
  prefix,
  suffix,
  placeholder = '',
  hint,
  error,
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <div className={`input-wrap ${error ? 'has-error' : ''}`}>
        {prefix && (
          <span className="input-affix">{prefix}</span>
        )}

        <input
          id={id}
          name={id}
          type={type}
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-hint ${id}-error`}
        />

        {suffix && (
          <span className="input-affix">{suffix}</span>
        )}
      </div>

      <div className="field-meta">
        <span id={`${id}-hint`}>{hint}</span>

        {error && (
          <span className="error" id={`${id}-error`}>
            {error}
          </span>
        )}
      </div>
    </div>
  );
}

export default InputField;
