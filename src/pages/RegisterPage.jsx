import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/layout/AuthLayout";
import Input from "../components/form/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { getSafeRedirect } from "../utils/redirectUtils";

const REGISTER_FEATURES = [
  { icon: "✓", text: "Gratis para equipos de hasta 5 personas" },
  { icon: "🛡️", text: "Tus datos cifrados y protegidos" },
  { icon: "↻", text: "Importa tus tareas desde otras herramientas" },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Introduce tu nombre completo.";
    }

    if (!email.trim()) {
      nextErrors.email = "Introduce un correo electrónico.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = "El formato del correo no es válido.";
    }

    if (!password) {
      nextErrors.password = "Crea una contraseña.";
    } else if (password.length < 8) {
      nextErrors.password = "La contraseña debe tener al menos 8 caracteres.";
    }

    if (!acceptTerms) {
      nextErrors.terms =
        "Debes aceptar los términos y la política de privacidad.";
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
      await register(name.trim(), email.trim(), password);
      navigate(getSafeRedirect(location.state?.from), { replace: true });
    } catch (error) {
      setErrors({
        form:
          error?.message || "No se pudo crear la cuenta. Inténtalo de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      headline="Empieza a organizarte en minutos."
      subtitle="Crea tu cuenta gratis, invita a tu equipo y lleva cada proyecto a su siguiente nivel."
      features={REGISTER_FEATURES}
      statCard={
        <>
          <strong>+12 000 equipos</strong>
          <span>ya organizan su trabajo con Taskify</span>
        </>
      }
    >
      <div className="auth-card">
        <header className="auth-card__header">
          <h2 className="auth-card__title">Crea tu cuenta</h2>
          <p className="auth-card__subtitle">
            Gratis, sin tarjeta de crédito. Tarda menos de un minuto.
          </p>
        </header>

        <div className="auth-social">
          <button type="button" className="auth-social__btn">
            Google
          </button>
          <button type="button" className="auth-social__btn">
            Apple
          </button>
        </div>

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
            label="Nombre completo"
            name="name"
            type="text"
            placeholder="Ana García"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            autoComplete="name"
            required
          />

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

          <Input
            label="Contraseña"
            name="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            helperText="Usa al menos 8 caracteres, con números y símbolos."
            autoComplete="new-password"
            required
          />

          <label className="auth-terms">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
            />
            <span>
              Acepto los{" "}
              <a href="#terminos" className="auth-link">
                Términos de servicio
              </a>{" "}
              y la{" "}
              <a href="#privacidad" className="auth-link">
                Política de privacidad
              </a>
              .
            </span>
          </label>
          {errors.terms && <p className="auth-terms__error">{errors.terms}</p>}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta →"}
          </Button>
        </form>

        <p className="auth-card__footer">
          ¿Ya tienes una cuenta?{" "}
          <button
            type="button"
            className="auth-link"
            onClick={() => navigate("/login", { state: location.state })}
          >
            Inicia sesión
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
