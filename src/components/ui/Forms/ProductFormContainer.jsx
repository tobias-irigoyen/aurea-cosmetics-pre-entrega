import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "./ProductForm";
import Spinner from "@/components/ui/Spinner/Spinner";
import Alert from "@/components/ui/Alert/Alert";
import { createProduct, getProductById, updateProduct } from "@/services/products";

const EMPTY_PRODUCT = {
  name: "",
  category: "",
  description: "",
  price: "",
  stock: "",
  image: "",
  badge: "",
  oferta: false,
};

const validateProduct = (data) => {
  const errors = {};

  if (!data.name.trim()) errors.name = "El nombre es obligatorio.";
  else if (data.name.trim().length < 3) errors.name = "El nombre debe tener al menos 3 caracteres.";

  if (!data.category.trim()) errors.category = "La categoría es obligatoria.";

  const price = Number(data.price);
  if (data.price === "" || Number.isNaN(price)) errors.price = "Ingresá un precio.";
  else if (price <= 0) errors.price = "El precio debe ser mayor a 0.";

  const stock = Number(data.stock);
  if (data.stock === "" || Number.isNaN(stock)) errors.stock = "Ingresá el stock.";
  else if (!Number.isInteger(stock) || stock < 0) errors.stock = "El stock debe ser un número entero mayor o igual a 0.";

  if (!data.image.trim()) errors.image = "La imagen es obligatoria.";
  else if (!/^(https?:\/\/|\/|\.{1,2}\/)/.test(data.image.trim())) {
    errors.image = "Usá una URL (http://...) o una ruta local (/img/... o ../images/...).";
  }

  if (data.description.length > 500) errors.description = "La descripción no puede superar los 500 caracteres.";

  return errors;
};

const ProductFormContainer = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState(EMPTY_PRODUCT);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (!isEditing) return;
    let active = true;

    getProductById(id)
      .then((product) => {
        if (!active) return;
        if (!product) {
          setSubmitError("El producto que querés editar no existe.");
          return;
        }
        setFormData({
          ...EMPTY_PRODUCT,
          ...product,
          price: String(product.price ?? ""),
          stock: String(product.stock ?? ""),
          badge: product.badge || "",
          description: product.description || "",
          oferta: Boolean(product.oferta),
        });
      })
      .catch((err) => {
        console.error("Error al obtener el producto:", err);
        if (active) setSubmitError("No pudimos cargar el producto. Intentá de nuevo.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, isEditing]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSend = async (event) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateProduct(formData);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSaving(true);
    try {
      if (isEditing) {
        await updateProduct(id, formData);
      } else {
        await createProduct(formData);
      }
      navigate("/admin/productos", {
        state: {
          message: isEditing
            ? `Se guardaron los cambios de "${formData.name}".`
            : `Se agregó "${formData.name}" al catálogo.`,
        },
      });
    } catch (err) {
      console.error("Error al guardar el producto:", err);
      setSubmitError("No pudimos guardar el producto. Revisá tu conexión e intentá de nuevo.");
      setSaving(false);
    }
  };

  if (loading) return <Spinner text="Cargando producto" />;

  return (
    <section className="admin-page">
      {submitError && (
        <Alert type="error" onClose={() => setSubmitError(null)}>
          {submitError}
        </Alert>
      )}
      <ProductForm
        formData={formData}
        errors={errors}
        isEditing={isEditing}
        saving={saving}
        handleChange={handleChange}
        handleSend={handleSend}
        handleCancel={() => navigate("/admin/productos")}
      />
    </section>
  );
};

export default ProductFormContainer;
