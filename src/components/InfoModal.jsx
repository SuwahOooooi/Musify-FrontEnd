import './ConfirmModal.css';

const InfoModal = ({ open, title, buttonText = 'OK', onClose, children }) => {
  if (!open) return null;

  return (
    <div className="confirm-modal-backdrop">
      <div className="confirm-modal">
        <h3 className="confirm-modal-title">{title}</h3>

        <div className="confirm-modal-body">
          {children}
        </div>

        <div className="modal-actions">
          <button onClick={onClose}>{buttonText}</button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
