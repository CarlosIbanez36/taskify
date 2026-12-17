import React from "react";
import "./Button.css";

export function Button({
  children,
  type = "button",
  variant = "primary", // "primary" | "secondary" | "danger"
  size = "md", // "sm" | "md" | "lg"
  fullWidth = false,
  disabled = false,
  onClick,
  className = "",
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? "btn--full-width" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}

export default Button;
