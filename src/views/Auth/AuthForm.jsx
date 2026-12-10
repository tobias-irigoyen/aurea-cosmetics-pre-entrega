import { useState } from "react";
import { Link } from "react-router-dom";
import Alert from "@/components/ui/Alert/Alert";
import { getAuthErrorMessage } from "./authErrors";
import "@/components/ui/Forms/ProductForm.scss";
import "./AuthForm.scss";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY = { name: "", email: "", password: "", confirmPassword: "" };

function validate(data, isRegister) {
  const errors = {};

  if (isRegister && !data.name.trim()) errors.name = "Ingresá tu nombre.";

  if (!data.email.trim()) errors.email = "Ingresá tu email.";
  else if (!EMAIL_REGEX.test(data.email.trim())) errors.email = "El email no es válido.";

  if (!data.password) errors.password = "Ingresá tu contraseña.";
  else if (data.password.length < 6) errors.password = "La contraseña debe tener al menos 6 caracteres.";

  if (isRegister) {
    if (!data.confirmPassword) errors.confirmPassword = "Repetí la contraseña.";
    else if (data.confirmPassword !== data.password) errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
}

const Field = ({ label, name, type = "text", value, error, onChange, autoComplete, placeholder }) => (
  <div className={`form-group${error ? " form-group--error" : ""}`}>
    <label htmlFor={name}>{label}</label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      placeholder={placeholder}
      aria-invalid={Boolean(error)}
    />
    {error && <span className="form-group__error">{error}</span>}
  </div>
);

// Formulario compartido de login y registro
const AuthForm = ({ mode, onSubmit, redirectState }) => {
  const isRegister = mode === "register";
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    const validation = validate(formData, isRegister);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSending(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error("Error de autenticación:", error.code || error);
      setSubmitError(getAuthErrorMessage(error));
      setSending(false);
    }
  };

  return (
    <form className="product-form auth-form" onSubmit={handleSubmit} noValidate>
      <h2 className="product-form__title">{isRegister ? "Crear cuenta" : "Ingresar"}</h2>
      <p className="auth-form__intro">
        {isRegister
          ? "Registrate para gestionar productos y cupones."
          : "Ingresá con tu email y contraseña."}
      </p>

      {submitError && (
        <Alert type="error" onClose={() => setSubmitError("")}>
          {submitError}
        </Alert>
      )}

      {isRegister && (
        <Field
          label="Nombre *"
          name="name"
          value={formData.name}
          error={errors.name}
          onChange={handleChange}
          autoComplete="name"
          placeholder="Tu nombre"
        />
      )}

      <Field
        label="Email *"
        name="email"
        type="email"
        value={formData.email}
        error={errors.email}
        onChange={handleChange}
        autoComplete="email"
        placeholder="nombre@ejemplo.com"
      />

      <Field
        label="Contraseña *"
        name="password"
        type="password"
        value={formData.password}
        error={errors.password}
        onChange={handleChange}
        autoComplete={isRegister ? "new-password" : "current-password"}
        placeholder="Mínimo 6 caracteres"
      />

      {isRegister && (
        <Field
          label="Repetir contraseña *"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          error={errors.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
        />
      )}

      <div className="product-form__actions">
        <button className="primary-button" type="submit" disabled={sending}>
          {sending
            ? isRegister ? "Creando cuenta..." : "Ingresando..."
            : isRegister ? "Crear cuenta" : "Ingresar"}
        </button>
      </div>

      <p className="auth-form__switch">
        {isRegister ? "¿Ya tenés cuenta? " : "¿No tenés cuenta? "}
        <Link to={isRegister ? "/login" : "/registro"} state={redirectState}>
          {isRegister ? "Ingresá" : "Registrate"}
        </Link>
      </p>
    </form>
  );
};

export default AuthForm;
