import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import AuthForm from "./AuthForm";

// Página a la que volver después de ingresar
const getRedirect = (location) => {
  const from = location.state?.from;
  return from?.pathname ? `${from.pathname}${from.search || ""}` : "/perfil";
};

const Login = () => {
  const { user, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = getRedirect(location);

  if (user) return <Navigate to={redirectTo} replace />;

  const handleLogin = async ({ email, password }) => {
    await login(email, password);
    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="auth-page">
      <AuthForm mode="login" onSubmit={handleLogin} redirectState={location.state} />
    </section>
  );
};

export default Login;
