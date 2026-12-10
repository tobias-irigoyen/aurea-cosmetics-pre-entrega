import { useState, useEffect } from "react";
import "./NavBar.css";
import { Search, UserRound, ShoppingBag, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCarrito } from "@/context/useCarrito";
import { useAuth } from "@/context/useAuth";

const NavBar = () => {
  const { items } = useCarrito();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const cartQuantity = items.reduce((total, item) => total + item.quantity, 0);

  // Perfil si hay sesión; si no, al login
  const profilePath = user ? "/perfil" : "/login";
  const firstName = user ? (user.displayName || user.email || "").split(/[\s@]/)[0] : "";
  const profileLabel = user ? `Mi cuenta (${firstName})` : "Ingresar";
  
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Áurea
      </Link>

      <ul className={`navbar-links${menuOpen ? " is-open" : ""}`}>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        <li className="mobile-extra">
          <a href="#"><Search size={20} /> Buscar</a>
        </li>
        <li className="mobile-extra">
          <Link to={profilePath}><UserRound size={20} /> {user ? "Mi cuenta" : "Ingresar"}</Link>
        </li>
      </ul>

      <div className="navbar-actions">
        <a href="#" className="desktop-action" aria-label="Buscar">
          <Search />
        </a>
        <Link to={profilePath} className="desktop-action profile-link" aria-label={profileLabel}>
          <UserRound />
          {user && <span className="profile-link__name">{firstName}</span>}
        </Link>
        <Link to="/carrito-de-compras" className="shopping-bag">
          <ShoppingBag />
          Carrito
          <span>({cartQuantity})</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default NavBar;