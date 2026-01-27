import './ConfirmModal.css';

const ConfirmModal = ({
  open,
  title,
  confirmText = 'Confirm',
  danger = false,
  onConfirm,
  onCancel,
  showCancel = true,
  children,
}) => {
  if (!open) return null;

  return (
    <div className="confirm-modal-backdrop">
      <div className="confirm-modal">
        <h3 className="confirm-modal-title">{title}</h3>

        {children && (
          <div className="confirm-modal-body">
            {children}
          </div>
        )}

        <div className="modal-actions">

          {showCancel && (
            <button onClick={onCancel}>Cancel</button>
          )}
          
          <button
            className={danger ? 'danger' : ''}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;