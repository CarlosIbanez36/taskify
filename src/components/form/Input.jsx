import { useId } from 'react';
import '../../styles/components/Input.css';

export default function Input({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  helperText = '',
  required = false,
  disabled = false,
  autoComplete,
  className = '',
  ...rest
}) {
  const { className: inputClassName = '', ...inputRest } = rest;
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const describedBy =
    [error ? errorId : null, helperText ? helperId : null]
      .filter(Boolean)
      .join(' ') || undefined;

  const controlClassName = [
    'form-field__control',
    error ? 'form-field__control--error' : '',
    inputClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="form-field__label">
          {label}
          {required && (
            <span className="form-field__required" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={controlClassName}
        {...inputRest}
      />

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