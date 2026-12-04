import Button from '../components/common/Button';
import '../styles/pages/BoardPage.css';

export default function BoardPage({
  user,
  onLogout,
  onNavigate,
}) {
  const displayName = user?.name || 'Usuario';
  const displayEmail = user?.email || '';

  return (
    <div className="board-page">
      <header className="board-page__header">
        <div className="board-page__brand-group">
          <span className="board-page__brand">Taskify</span>
          <h1 className="board-page__title">Tablero principal</h1>
        </div>

        <div className="board-page__session">
          <div className="board-page__user-info">
            <span className="board-page__user-name">{displayName}</span>
            {displayEmail && (
              <span className="board-page__user-email">{displayEmail}</span>
            )}
          </div>

          {onNavigate && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('login')}
            >
              Cambiar vista
            </Button>
          )}

          {onLogout && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onLogout}
            >
              Cerrar sesión
            </Button>
          )}
        </div>
      </header>

      <main className="board-page__main">
        <section className="board-page__placeholder" aria-labelledby="board-empty-title">
          <h2 id="board-empty-title" className="board-page__placeholder-title">
            Base lista para el tablero
          </h2>
          <p className="board-page__placeholder-text">
            Esta vista conecta el flujo de autenticación con el espacio de trabajo. Aquí se integrarán la barra lateral, los filtros y las columnas de tareas.
          </p>
        </section>
      </main>
    </div>
  );
}