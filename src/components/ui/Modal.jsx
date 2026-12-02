import { useEffect, useId } from 'react';
import './Modal.css';

export default function Modal({
  isOpen = false,
  onClose,
  title,
  size = 'md',
  closeOnBackdrop = true,
  footer,
  children,
}) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = () => {
    if (closeOnBackdrop) {
      onClose?.();
    }
  };

  return (
    <div className="ui-modal-backdrop" onClick={handleBackdropClick}>
      <div
        className={`ui-modal-dialog ui-modal-${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="ui-modal-header">
          {title && (
            <h2 id={titleId} className="ui-modal-title">
              {title}
            </h2>
          )}
          <button
            type="button"
            className="ui-modal-close"
            onClick={() => onClose?.()}
            aria-label="Close modal"
          >
            &times;
          </button>
        </header>

        <div className="ui-modal-body">{children}</div>

        {footer && <footer className="ui-modal-footer">{footer}</footer>}
      </div>
    </div>
  );
}
