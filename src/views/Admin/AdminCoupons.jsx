import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash, Ticket } from "lucide-react";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import DatePicker from "@/components/ui/DatePicker/DatePicker";
import { format, parse } from "date-fns";
import { createCoupon, deleteCoupon, getCoupons } from "@/services/coupons";
import "@/components/ui/Forms/ProductForm.scss";
import "./Admin.scss";

const EMPTY_COUPON = { code: "", discount: "", expiresAt: "" };

// "2026-12-24" -> "24/12/2026"
const formatExpiry = (value) => format(parse(value, "yyyy-MM-dd", new Date()), "dd/MM/yyyy");

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [formData, setFormData] = useState(EMPTY_COUPON);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getCoupons()
      .then(setCoupons)
      .catch((err) => {
        console.error("Error al obtener cupones:", err);
        setError("No pudimos cargar los cupones. Revisá la conexión con Firebase.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "code" ? value.toUpperCase().replace(/\s/g, "") : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const result = {};
    const code = formData.code.trim();
    const discount = Number(formData.discount);

    if (!code) result.code = "El código es obligatorio.";
    else if (!/^[A-Z0-9_-]{3,20}$/.test(code)) result.code = "Usá de 3 a 20 letras, números, - o _.";
    else if (coupons.some((coupon) => coupon.code === code)) result.code = "Ya existe un cupón con ese código.";

    if (formData.discount === "" || Number.isNaN(discount)) result.discount = "Ingresá el descuento.";
    else if (!Number.isInteger(discount) || discount < 1 || discount > 100) {
      result.discount = "El descuento debe ser un número entero entre 1 y 100.";
    }

    if (formData.expiresAt) {
      // Fecha local (toISOString usa UTC y de noche daría el día siguiente)
      const today = format(new Date(), "yyyy-MM-dd");
      if (formData.expiresAt < today) result.expiresAt = "La fecha de vencimiento no puede ser pasada.";
    }

    return result;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSaving(true);
    try {
      const id = await createCoupon(formData);
      const newCoupon = {
        id,
        code: formData.code.trim().toUpperCase(),
        discount: Number(formData.discount),
        expiresAt: formData.expiresAt || null,
      };
      setCoupons((prev) => [...prev, newCoupon].sort((a, b) => a.code.localeCompare(b.code)));
      setMessage(`Se creó el cupón ${newCoupon.code}.`);
      setFormData(EMPTY_COUPON);
    } catch (err) {
      console.error("Error al crear el cupón:", err);
      setError("No pudimos crear el cupón. Intentá de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (coupon) => {
    if (!window.confirm(`¿Eliminar el cupón ${coupon.code}?`)) return;
    setDeletingId(coupon.id);
    setError(null);
    try {
      await deleteCoupon(coupon.id);
      setCoupons((prev) => prev.filter((item) => item.id !== coupon.id));
      setMessage(`Se eliminó el cupón ${coupon.code}.`);
    } catch (err) {
      console.error("Error al eliminar el cupón:", err);
      setError(`No pudimos eliminar el cupón ${coupon.code}.`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page__header">
        <div>
          <span className="admin-page__eyebrow">Administración</span>
          <h2 className="admin-page__title">Cupones</h2>
        </div>
        <div className="admin-page__header-actions">
          <Link to="/admin/productos" className="tertiary-button">Volver a productos</Link>
        </div>
      </div>

      {message && <Alert type="success" onClose={() => setMessage(null)}>{message}</Alert>}
      {error && <Alert type="error" onClose={() => setError(null)}>{error}</Alert>}

      <div className="admin-coupons">
        <form className="coupon-form" onSubmit={handleSubmit} noValidate>
          <h3 className="coupon-form__title">Nuevo cupón</h3>

          <div className={`form-group${errors.code ? " form-group--error" : ""}`}>
            <label htmlFor="code">Código *</label>
            <input id="code" type="text" name="code" placeholder="Ej: VERANO20" value={formData.code} onChange={handleChange} />
            {errors.code && <span className="form-group__error">{errors.code}</span>}
          </div>

          <div className={`form-group${errors.discount ? " form-group--error" : ""}`}>
            <label htmlFor="discount">Descuento (%) *</label>
            <input id="discount" type="number" name="discount" min="1" max="100" step="1" placeholder="Ej: 20" value={formData.discount} onChange={handleChange} />
            {errors.discount && <span className="form-group__error">{errors.discount}</span>}
          </div>

          <div className={`form-group${errors.expiresAt ? " form-group--error" : ""}`}>
            <label htmlFor="expiresAt">Vence (opcional)</label>
            <DatePicker
              id="expiresAt"
              name="expiresAt"
              value={formData.expiresAt}
              disablePast
              invalid={Boolean(errors.expiresAt)}
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, expiresAt: value }));
                if (errors.expiresAt) setErrors((prev) => ({ ...prev, expiresAt: undefined }));
              }}
              onInvalid={(message) => setErrors((prev) => ({ ...prev, expiresAt: message }))}
            />
            {errors.expiresAt && <span className="form-group__error">{errors.expiresAt}</span>}
          </div>

          <div className="coupon-form__actions">
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? "Creando..." : "Crear cupón"}
            </button>
          </div>
        </form>

        <div className="coupon-panel">
          <div className="coupon-panel__header">
            <span>Cupones activos</span>
            {!loading && <span>{coupons.length}</span>}
          </div>

          {loading ? (
            <div className="coupon-panel__state">
              <Spinner text="Cargando cupones" />
            </div>
          ) : coupons.length === 0 ? (
            <div className="coupon-panel__state coupon-panel__empty">
              <span className="coupon-panel__icon" aria-hidden="true">
                <Ticket size={22} />
              </span>
              <h3 className="coupon-panel__empty-title">Todavía no hay cupones</h3>
              <p className="coupon-panel__empty-text">Creá el primero con el formulario.</p>
            </div>
          ) : (
            <ul className="coupon-list">
              {coupons.map((coupon) => (
                <li key={coupon.id} className="coupon-list__item">
                  <div>
                    <span className="coupon-list__code">{coupon.code}</span>
                    <span className="coupon-list__meta">
                      {coupon.discount}% de descuento
                      {coupon.expiresAt && ` · vence ${formatExpiry(coupon.expiresAt)}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="admin-action admin-action--danger"
                    onClick={() => handleDelete(coupon)}
                    disabled={deletingId === coupon.id}
                  >
                    <Trash size={14} /> {deletingId === coupon.id ? "Eliminando..." : "Eliminar"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminCoupons;
