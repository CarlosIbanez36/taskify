function Icon({ icon, ...props }) {
  return (
    <svg {...props} viewBox={icon.viewBox} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

export default Icon;
