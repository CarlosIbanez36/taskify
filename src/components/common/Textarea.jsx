export const Textarea = ({
  label,
  error,
  id,
  rows = 4,
  className = "",
  ...props
}) => {
  const textareaId = id || props.name;

  return (
    <div
      className={`form-field ${error ? "form-field--error" : ""} ${className}`.trim()}
    >
      {label && (
        <label htmlFor={textareaId} className="form-field__label">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className="form-field__textarea"
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="form-field__error">{error}</span>}
    </div>
  );
};
