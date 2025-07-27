import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";
import useUserRole from "../hooks/useUserRole";

const PrivateRoute = ({ children, role }) => {
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const { role: userRole, roleLoading } = useUserRole();

  if (authLoading || roleLoading) {
    return <div className="text-center p-10 font-semibold">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && userRole !== role && userRole !== "admin") {
    // If route requires a role, but user role doesn't match and user is not admin, redirect
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
