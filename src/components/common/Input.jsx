import React from "react";
import "./Input.css";

export function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  error = "",
  required = false,
  autoComplete,
}) {
  return (
    <div className="input-group">
      {label && (
        <label className="input-group__label" htmlFor={name}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={`input-group__field ${error ? "input-group__field--error" : ""}`}
      />
      {error && <span className="input-group__error">{error}</span>}
    </div>
  );
}

export default Input;
