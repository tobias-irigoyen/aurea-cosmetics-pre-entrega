import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Pencil, Trash, Plus } from "lucide-react";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import { deleteProduct, getProducts } from "@/services/products";
import { seedDatabase } from "@/firebase/seed";
import "./Admin.scss";

const formatPrice = (value) => `$${Number(value).toLocaleString("es-AR")}`;

const AdminProducts = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(location.state?.message || null);
  const [deletingId, setDeletingId] = useState(null);
  const [seeding, setSeeding] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setProducts(await getProducts());
    } catch (err) {
      console.error("Error al obtener productos:", err);
      setError("No pudimos cargar el listado de productos. Revisá la conexión con Firebase.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Carga inicial
  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err) => {
        console.error("Error al obtener productos:", err);
        if (active) setError("No pudimos cargar el listado de productos. Revisá la conexión con Firebase.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Limpia el mensaje del historial para que no reaparezca al refrescar
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const handleDelete = async (product) => {
    const ok = window.confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`);
    if (!ok) return;

    setDeletingId(product.id);
    setError(null);
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((item) => item.id !== product.id));
      setMessage(`Se eliminó "${product.name}".`);
    } catch (err) {
      console.error("Error al eliminar el producto:", err);
      setError(`No pudimos eliminar "${product.name}". Intentá de nuevo.`);
    } finally {
      setDeletingId(null);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setError(null);
    try {
      await seedDatabase();
      setMessage("Se cargaron los productos y el equipo iniciales.");
      await loadProducts();
    } catch (err) {
      console.error("Error al cargar los datos iniciales:", err);
      setError("No pudimos cargar los datos iniciales. Revisá las reglas de Firestore.");
    } finally {
      setSeeding(false);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page__header">
        <div>
          <span className="admin-page__eyebrow">Administración</span>
          <h2 className="admin-page__title">Lista de productos</h2>
        </div>
        <div className="admin-page__header-actions">
          <Link to="/admin/cupones" className="tertiary-button">Cupones</Link>
          <Link to="/admin/productos/nuevo" className="primary-button admin-page__new">
            <Plus size={16} /> Agregar producto
          </Link>
        </div>
      </div>

      {message && (
        <Alert type="success" onClose={() => setMessage(null)}>{message}</Alert>
      )}
      {error && (
        <Alert type="error" onClose={() => setError(null)}>{error}</Alert>
      )}

      {loading ? (
        <Spinner text="Cargando productos" />
      ) : products.length === 0 && !error ? (
        <div className="admin-empty">
          <p>Todavía no hay productos en Firestore.</p>
          <button type="button" className="primary-button" onClick={handleSeed} disabled={seeding}>
            {seeding ? "Cargando..." : "Cargar datos iniciales"}
          </button>
        </div>
      ) : (
        <div className="admin-table">
          <div className="admin-table__head" aria-hidden="true">
            <span>Producto</span>
            <span>Precio</span>
            <span>Stock</span>
            <span>Oferta</span>
            <span>Acciones</span>
          </div>

          {products.map((product) => (
            <article key={product.id} className="admin-row">
              <div className="admin-row__product">
                <img src={product.image} alt="" />
                <div>
                  <span className="admin-row__category">{product.category}</span>
                  <h3 className="admin-row__name">{product.name}</h3>
                </div>
              </div>
              <span className="admin-row__cell" data-label="Precio">{formatPrice(product.price)}</span>
              <span className="admin-row__cell" data-label="Stock">{product.stock}</span>
              <span className="admin-row__cell" data-label="Oferta">
                {product.oferta ? <span className="admin-tag">En oferta</span> : "—"}
              </span>
              <div className="admin-row__actions">
                <Link to={`/admin/productos/editar/${product.id}`} className="admin-action">
                  <Pencil size={14} /> Editar
                </Link>
                <button
                  type="button"
                  className="admin-action admin-action--danger"
                  onClick={() => handleDelete(product)}
                  disabled={deletingId === product.id}
                >
                  <Trash size={14} /> {deletingId === product.id ? "Eliminando..." : "Eliminar"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminProducts;
