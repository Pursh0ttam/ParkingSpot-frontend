import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

/**
 * Modal - Reusable modal overlay
 * 
 * Props:
 * - isOpen: boolean
 * - onClose: () => void
 * - title: string
 * - children: content
 * - size: 'sm' | 'md' | 'lg' (default: 'md')
 * - showClose: boolean (default: true)
 */
const Modal = ({ isOpen, onClose, title, children, size = 'md', showClose = true }) => {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Modal Content */}
      <div
        className={`relative bg-white rounded-2xl shadow-xl w-full ${sizeClasses[size]} animate-in fade-in zoom-in duration-200`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            {title && (
              <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
                {title}
              </h2>
            )}
            {showClose && (
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
                aria-label="Close modal"
              >
                <FiX className="text-lg" />
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>
  );
};

/**
 * ConfirmModal - Pre-built confirmation dialog
 * 
 * Props:
 * - isOpen, onClose
 * - title: string
 * - message: string
 * - confirmLabel: string (default: 'Confirm')
 * - cancelLabel: string (default: 'Cancel')
 * - onConfirm: () => void
 * - variant: 'danger' | 'primary' (default: 'primary')
 */
export const ConfirmModal = ({
  isOpen,
  onClose,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  variant = 'primary',
}) => {
  const buttonClass =
    variant === 'danger'
      ? 'bg-red-600 hover:bg-red-700 text-white'
      : 'btn-primary';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      {message && <p className="text-sm text-gray-600 mb-5">{message}</p>}
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="btn-outline text-sm">
          {cancelLabel}
        </button>
        <button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${buttonClass}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};

export default Modal;
