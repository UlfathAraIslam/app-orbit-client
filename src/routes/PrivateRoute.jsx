import { Navigate, useLocation } from "react-router";

import { useEffect, useState } from "react";
import useAxios from "../hooks/useAxios";
import useAuth from "../hooks/useAuth";


const PrivateRoute = ({ children, role }) => {
  const location = useLocation();
  const { user, loading } = useAuth();
  const axios = useAxios();

  const [allowed, setAllowed] = useState(null);

  console.log(role);
  useEffect(() => {
    if (!role) {
      setAllowed(true); // no role required, just must be logged in
      return;
    }

    if (user?.email) {
      axios.get(`/users/${user.email}/role`).then(res => {
        const userRole = res.data?.role;
        setAllowed(userRole === role || userRole === "admin");
      });
    }
  }, [user, role, axios]);

  if (loading || allowed === null) {
    return <div className="text-center p-10 font-semibold">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && !allowed) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
