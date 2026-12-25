import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getSafeRedirect } from "../utils/redirectUtils";

export default function PublicOnlyRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>Cargando...</p>;

  if (user) {
    return <Navigate to={getSafeRedirect(location.state?.from)} replace />;
  }

  return <Outlet />;
}
