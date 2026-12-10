import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import Spinner from "@/components/ui/Spinner/Spinner";
import NoPermission from "./NoPermission";

// Solo deja pasar a usuarios logueados; si no, manda al login
// recordando a qué página quería entrar.
// Con adminOnly, además exige que sea el administrador.
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Spinner text="Verificando sesión" />;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (adminOnly && !isAdmin) {
    return <NoPermission />;
  }

  return children;
};

export default ProtectedRoute;
