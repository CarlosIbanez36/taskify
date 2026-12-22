import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicOnlyRoute() {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;
  if (user) return <Navigate to="/" replace />;

  return <Outlet />;
}
