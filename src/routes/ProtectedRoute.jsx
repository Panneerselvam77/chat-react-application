import { Navigate } from "react-router-dom";
import { useAuthSession } from "../hooks/useAuthSession";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthSession();
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  return children;
}
