import { useId } from "react";
// ✅ Línea corregida:
import "../../styles/components/Input.css";

export default function Select({
  label,
  id,
  name,
  value,
  onChange,
  options = [], // [{ value: 'high', label: 'Alta' }] o ['Alta', 'Media']
  placeholder = "Selecciona una opción",
  error = "",
  helperText = "",
  required = false,
  disabled = false,
  className = "",
  children,
  ...rest
}) {
  const { className: selectClassName = "", ...selectRest } = rest;
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  const describedBy =
    [error ? errorId : null, helperText ? helperId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const controlClassName = [
    "form-field__control",
    error ? "form-field__control--error" : "",
    selectClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label htmlFor={selectId} className="form-field__label">
          {label}
          {required && (
            <span className="form-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}

      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={controlClassName}
        {...selectRest}
      >
        {placeholder && (
          <option value="" disabled={required}>
            {placeholder}
          </option>
        )}

        {options.map((opt, index) => {
          const optionValue = typeof opt === "object" ? opt.value : opt;
          const optionLabel = typeof opt === "object" ? opt.label : opt;
          return (
            <option key={optionValue ?? index} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}

        {children}
      </select>

      {error ? (
        <p id={errorId} className="form-field__error" role="alert">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="form-field__helper">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
