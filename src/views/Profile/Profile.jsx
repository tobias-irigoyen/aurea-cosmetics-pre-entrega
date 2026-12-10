import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Package, TicketPercent } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import "./Profile.scss";

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const Profile = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);

  // Primero salimos de la página privada y después cerramos la sesión;
  // si no, la ruta protegida redirige al login antes de llegar al inicio.
  const handleLogout = async () => {
    setLeaving(true);
    navigate("/", { replace: true });
    try {
      await logout();
    } catch (err) {
      console.error("Error al cerrar sesión:", err);
    }
  };

  const name = user.displayName || user.email.split("@")[0];

  return (
    <section className="profile">
      <div className="profile__card">
        <span className="profile__eyebrow">Mi cuenta</span>
        <h2 className="profile__name">Hola, {name}</h2>

        <dl className="profile__data">
          <div>
            <dt>Nombre</dt>
            <dd>{user.displayName || "—"}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Cuenta creada</dt>
            <dd>{formatDate(user.metadata?.creationTime)}</dd>
          </div>
        </dl>

        {isAdmin && (
          <div className="profile__links">
            <Link to="/admin/productos" className="profile__link">
              <Package size={18} />
              Administrar productos
            </Link>
            <Link to="/admin/cupones" className="profile__link">
              <TicketPercent size={18} />
              Cupones
            </Link>
          </div>
        )}

        <button
          type="button"
          className="primary-button profile__logout"
          onClick={handleLogout}
          disabled={leaving}
        >
          <LogOut size={14} />
          {leaving ? "Cerrando sesión..." : "Cerrar sesión"}
        </button>
      </div>
    </section>
  );
};

export default Profile;
