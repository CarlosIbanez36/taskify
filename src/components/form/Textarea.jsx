import { useId } from "react";
import "../../styles/components/Input.css";

export const Textarea = ({
  label,
  error,
  id,
  rows = 4,
  className = "",
  ...props
}) => {
  const generatedId = useId();
  const textareaId = id || props.name || generatedId;
  const errorId = error ? `${textareaId}-error` : undefined;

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
        {...props}
        id={textareaId}
        rows={rows}
        className="form-field__textarea"
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
      />
      {error && (
        <span id={errorId} className="form-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
