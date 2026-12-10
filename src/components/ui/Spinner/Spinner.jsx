import "./Spinner.scss";

const Spinner = ({ text = "Cargando..." }) => (
  <div className="spinner" role="status" aria-live="polite">
    <span className="spinner__circle" aria-hidden="true" />
    <span className="spinner__text">{text}</span>
  </div>
);

export default Spinner;
