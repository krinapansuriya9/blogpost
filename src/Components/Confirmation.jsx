import "./Confirmation.css";


const Confirmation = ({
  title,
  description,
  onConfirm,
  onClose,
  confirmBtnText,
}) => {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="modal-actions">
        
          <button className="btn btn-cancle" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-delete" onClick={onConfirm}>
            Delete
            {confirmBtnText}
          </button>
        </div>
      </div>
    </div>
  );
};
export default Confirmation;
