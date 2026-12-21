import "./AuthLayout.css";

export function AuthLayout({
  headline,
  subtitle,
  features = [],
  statCard,
  children,
}) {
  return (
    <div className="auth-layout">
      <section className="auth-layout__brand">
        <div className="auth-layout__brand-inner">
          {headline && <h1 className="auth-layout__headline">{headline}</h1>}
          {subtitle && <p className="auth-layout__subtitle">{subtitle}</p>}

          {features.length > 0 && (
            <ul className="auth-features">
              {features.map((item, idx) => (
                <li key={idx} className="auth-features__item">
                  <span className="auth-features__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          )}

          {statCard && <div className="auth-layout__stat">{statCard}</div>}
        </div>
      </section>

      <main className="auth-layout__panel">{children}</main>
    </div>
  );
}

export default AuthLayout;
