import { useState } from 'react';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function RegisterPage({
  onNavigateToLogin,
  onRegisterSuccess,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Introduce tu nombre.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Introduce un correo electrónico.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = 'El formato del correo no es válido.';
    }

    if (!password) {
      nextErrors.password = 'Crea una contraseña.';
    } else if (password.length < 6) {
      nextErrors.password = 'La contraseña debe tener al menos 6 caracteres.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirma tu contraseña.';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Las contraseñas no coinciden.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onRegisterSuccess?.({
      name: name.trim(),
      email: email.trim(),
    });
  };

  return (
    <AuthLayout
      title="Crear cuenta"
      subtitle="Regístrate para empezar a organizar proyectos y tareas."
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <button
            type="button"
            className="auth-link"
            onClick={onNavigateToLogin}
          >
            Iniciar sesión
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="auth-card__body">
        <Input
          label="Nombre completo"
          name="name"
          type="text"
          placeholder="Tu nombre"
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
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          helperText="Usa al menos 6 caracteres."
          autoComplete="new-password"
          required
        />

        <Input
          label="Repetir contraseña"
          name="confirmPassword"
          type="password"
          placeholder="Repite la contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Registrarme
        </Button>
      </form>
    </AuthLayout>
  );
}