import { useEffect, useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BoardPage from './pages/BoardPage';

const VALID_ROUTES = ['login', 'register', 'board'];

function getRouteFromHash() {
  const cleanHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_ROUTES.includes(cleanHash) ? cleanHash : 'login';
}

export default function App() {
  const [route, setRoute] = useState(() => getRouteFromHash());
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (nextRoute) => {
    if (!VALID_ROUTES.includes(nextRoute)) return;
    window.location.hash = `#/${nextRoute}`;
    setRoute(nextRoute);
  };

  const handleLoginSuccess = (sessionData) => {
    setUser(sessionData ?? { name: 'Usuario demo' });
    navigateTo('board');
  };

  const handleRegisterSuccess = (sessionData) => {
    setUser(sessionData ?? { name: 'Nuevo usuario' });
    navigateTo('board');
  };

  const handleLogout = () => {
    setUser(null);
    navigateTo('login');
  };

  if (route === 'register') {
    return (
      <RegisterPage
        onNavigateToLogin={() => navigateTo('login')}
        onRegisterSuccess={handleRegisterSuccess}
      />
    );
  }

  if (route === 'board') {
    return (
      <BoardPage
        user={user}
        onLogout={handleLogout}
        onNavigate={navigateTo}
      />
    );
  }

  return (
    <LoginPage
      onNavigateToRegister={() => navigateTo('register')}
      onLoginSuccess={handleLoginSuccess}
    />
  );
}