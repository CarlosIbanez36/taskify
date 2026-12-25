import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/layout/AuthLayout";
import Input from "../components/form/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { getSafeRedirect } from "../utils/redirectUtils";

const LOGIN_FEATURES = [
  { icon: "▦", text: "Tableros kanban para ver el avance de un vistazo" },
  { icon: "🔔", text: "Recordatorios antes de cada fecha límite" },
  { icon: "👥", text: "Colabora con tu equipo en tiempo real" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberSession, setRememberSession] = useState(false);
  const [socialNotice, setSocialNotice] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSocialAuth = (provider) => {
    setSocialNotice(
      `El inicio de sesión con ${provider} todavía no está conectado en esta versión.`,
    );
  };

  const validate = () => {
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = "Introduce tu correo electrónico.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = "El formato del correo no es válido.";
    }

    if (!password.trim()) {
      nextErrors.password = "Introduce tu contraseña.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await login(email.trim(), password, rememberSession);
      navigate(getSafeRedirect(location.state?.from), { replace: true });
    } catch (error) {
      setErrors({
        form: error?.message || "No se pudo iniciar sesión. Revisa tus datos.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      headline="Tu trabajo, claro y a tiempo."
      subtitle="Organiza proyectos, asigna responsables y no pierdas ninguna fecha límite con tableros simples y rápidos."
      features={LOGIN_FEATURES}
      statCard={
        <div className="auth-stat">
          <div className="auth-stat__top">
            <span className="auth-stat__label">
              Tareas completadas esta semana
            </span>
            <strong className="auth-stat__value">24 / 28</strong>
          </div>
          <div className="auth-stat__bar" aria-hidden="true">
            <span className="auth-stat__progress" style={{ width: "85%" }} />
          </div>
          <p className="auth-stat__hint">
            Vas por buen camino. Quedan 4 tareas para el viernes.
          </p>
        </div>
      }
    >
      <div className="auth-card">
        <header className="auth-card__header">
          <h2 className="auth-card__title">Inicia sesión</h2>
          <p className="auth-card__subtitle">
            Bienvenido de nuevo. Ingresa a tu cuenta para continuar.
          </p>
        </header>

        <div className="auth-social">
          <button
            type="button"
            className="auth-social__btn"
            onClick={() => handleSocialAuth("Google")}
          >
            Google
          </button>
          <button
            type="button"
            className="auth-social__btn"
            onClick={() => handleSocialAuth("Apple")}
          >
            Apple
          </button>
        </div>

        {socialNotice && (
          <p className="auth-card__subtitle" role="status">
            {socialNotice}
          </p>
        )}

        <div className="auth-divider">
          <span>O CON CORREO</span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="auth-card__body">
          {errors.form && (
            <p className="auth-error" role="alert">
              {errors.form}
            </p>
          )}

          <Input
            label="Correo electrónico"
            name="email"
            type="email"
            placeholder="tu@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
            required
          />

          <div className="auth-password-field">
            <Input
              label="Contraseña"
              name="password"
              type="password"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              autoComplete="current-password"
              required
            />
            <a
              href="#recuperar-contrasena"
              className="auth-link auth-password-field__link"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={rememberSession}
              onChange={(e) => setRememberSession(e.target.checked)}
            />
            <span>Mantener la sesión iniciada</span>
          </label>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión →"}
          </Button>
        </form>

        <p className="auth-card__footer">
          ¿No tienes cuenta?{" "}
          <button
            type="button"
            className="auth-link"
            onClick={() => navigate("/register", { state: location.state })}
          >
            Regístrate gratis
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
