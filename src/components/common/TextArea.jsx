import "./TextArea.css";

export function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  error = "",
  rows = 4,
  required = false,
}) {
  return (
    <div className="textarea-group">
      {label && (
        <label className="textarea-group__label" htmlFor={name}>
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`textarea-group__field ${error ? "textarea-group__field--error" : ""}`}
      />
      {error && <span className="textarea-group__error">{error}</span>}
    </div>
  );
}

export default Textarea;
