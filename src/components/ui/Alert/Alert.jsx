import "./Alert.scss";

// type: "error" | "success" | "info"
const Alert = ({ type = "info", children, onClose }) => (
  <div className={`alert alert--${type}`} role={type === "error" ? "alert" : "status"}>
    <span>{children}</span>
    {onClose && (
      <button type="button" className="alert__close" onClick={onClose} aria-label="Cerrar mensaje">
        ×
      </button>
    )}
  </div>
);

export default Alert;
