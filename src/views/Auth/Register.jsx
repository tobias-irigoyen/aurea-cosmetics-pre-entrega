import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import AuthForm from "./AuthForm";

const getRedirect = (location) => {
  const from = location.state?.from;
  return from?.pathname ? `${from.pathname}${from.search || ""}` : "/perfil";
};

const Register = () => {
  const { user, register } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = getRedirect(location);

  if (user) return <Navigate to={redirectTo} replace />;

  const handleRegister = async ({ name, email, password }) => {
    await register(name, email, password);
    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="auth-page">
      <AuthForm mode="register" onSubmit={handleRegister} redirectState={location.state} />
    </section>
  );
};

export default Register;
