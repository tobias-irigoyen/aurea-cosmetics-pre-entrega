import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import "./NoPermission.scss";

// Se muestra cuando un usuario logueado entra a una sección de administrador
const NoPermission = () => (
  <section className="no-permission">
    <span className="no-permission__icon" aria-hidden="true">
      <ShieldAlert size={24} />
    </span>
    <h2 className="no-permission__title">No tenés permisos para acceder a esta sección</h2>
    <p className="no-permission__text">
      El panel de administración es solo para el administrador de la tienda.
    </p>
    <div className="no-permission__actions">
      <Link to="/" className="primary-button">Ir al inicio</Link>
      <Link to="/perfil" className="tertiary-button">Ver mi cuenta</Link>
    </div>
  </section>
);

export default NoPermission;
