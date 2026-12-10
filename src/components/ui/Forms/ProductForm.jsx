import "./ProductForm.scss";

const Field = ({ label, name, error, children, hint }) => (
  <div className={`form-group${error ? " form-group--error" : ""}`}>
    <label htmlFor={name}>{label}</label>
    {children}
    {hint && !error && <span className="form-group__hint">{hint}</span>}
    {error && <span className="form-group__error">{error}</span>}
  </div>
);

const ProductForm = ({
  formData,
  errors,
  isEditing,
  saving,
  handleChange,
  handleSend,
  handleCancel,
}) => {
  return (
    <form className="product-form" onSubmit={handleSend} noValidate>
      <h2 className="product-form__title">
        {isEditing ? "Editar producto" : "Agregar nuevo producto"}
      </h2>

      <div className="product-form__grid">
        <Field label="Nombre del producto *" name="name" error={errors.name}>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Ej: Sérum Luminoso C+"
            value={formData.name}
            onChange={handleChange}
          />
        </Field>

        <Field label="Categoría *" name="category" error={errors.category}>
          <input
            id="category"
            type="text"
            name="category"
            placeholder="Ej: Tratamiento"
            value={formData.category}
            onChange={handleChange}
          />
        </Field>

        <Field label="Precio *" name="price" error={errors.price}>
          <div className="input-group">
            <span>$</span>
            <input
              id="price"
              type="number"
              name="price"
              min="0"
              step="any"
              placeholder="Ej: 15000"
              value={formData.price}
              onChange={handleChange}
            />
          </div>
        </Field>

        <Field label="Stock *" name="stock" error={errors.stock}>
          <input
            id="stock"
            type="number"
            name="stock"
            min="0"
            step="1"
            placeholder="Ej: 20"
            value={formData.stock}
            onChange={handleChange}
          />
        </Field>

        <Field
          label="Imagen (URL o ruta local) *"
          name="image"
          error={errors.image}
          hint="Ej: https://sitio.com/imagen.webp o /img/productos/crema.jpg"
        >
          <input
            id="image"
            type="text"
            name="image"
            placeholder="https://..."
            value={formData.image}
            onChange={handleChange}
          />
        </Field>

        <Field label="Etiqueta (opcional)" name="badge">
          <input
            id="badge"
            type="text"
            name="badge"
            placeholder="Ej: Nuevo"
            value={formData.badge}
            onChange={handleChange}
          />
        </Field>

        <div className="product-form__full">
          <Field label="Descripción" name="description" error={errors.description}>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Contá en pocas líneas qué hace el producto."
              value={formData.description}
              onChange={handleChange}
            />
          </Field>
        </div>

        <label className="product-form__checkbox product-form__full">
          <input
            type="checkbox"
            name="oferta"
            checked={formData.oferta}
            onChange={handleChange}
          />
          <span>Producto en oferta (se muestra en Inicio)</span>
        </label>
      </div>

      {formData.image.trim() && (
        <div className="product-form__preview">
          <span>Vista previa</span>
          <img src={formData.image} alt="Vista previa del producto" />
        </div>
      )}

      <div className="product-form__actions">
        <button className="primary-button" type="submit" disabled={saving}>
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Guardar producto"}
        </button>
        <button className="tertiary-button" type="button" onClick={handleCancel} disabled={saving}>
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
