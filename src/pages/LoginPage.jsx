import { useState } from 'react';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function LoginPage({
  onNavigateToRegister,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Introduce tu correo electrónico.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = 'El formato del correo no es válido.';
    }

    if (!password.trim()) {
      nextErrors.password = 'Introduce tu contraseña.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onLoginSuccess?.({
      name: email.split('@')[0] || 'Usuario demo',
      email: email.trim(),
    });
  };

  return (
    <AuthLayout
      title="Iniciar sesión"
      subtitle="Accede a tu espacio de trabajo y gestiona tus tableros."
      footer={
        <>
          ¿Aún no tienes cuenta?{' '}
          <button
            type="button"
            className="auth-link"
            onClick={onNavigateToRegister}
          >
            Crear cuenta
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="auth-card__body">
        <Input
          label="Correo electrónico"
          name="email"
          type="email"
          placeholder="nombre@ejemplo.com"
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
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
          required
        />

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Entrar al tablero
        </Button>
      </form>
    </AuthLayout>
  );
}