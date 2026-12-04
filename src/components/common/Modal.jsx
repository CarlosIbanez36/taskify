import { useEffect, useId } from 'react';
import '../../styles/components/Modal.css';

export default function Modal({
  isOpen,
  onClose,
  title,
  variant = 'center', // 'center' | 'drawer'
  children,
  footer = null,
  closeOnBackdrop = true,
  className = '',
}) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    if (closeOnBackdrop && event.target === event.currentTarget && onClose) {
      onClose();
    }
  };

  return (
    <div
      className={`modal-backdrop modal-backdrop--${variant}`}
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`modal-panel modal-panel--${variant} ${className}`.trim()}
      >
        <header className="modal-panel__header">
          {title ? (
            <h2 id={titleId} className="modal-panel__title">
              {title}
            </h2>
          ) : (
            <span />
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="modal-panel__close"
              aria-label="Cerrar ventana"
            >
              ✕
            </button>
          )}
        </header>

        <div className="modal-panel__body">{children}</div>

        {footer && <footer className="modal-panel__footer">{footer}</footer>}
      </div>
    </div>
  );
}