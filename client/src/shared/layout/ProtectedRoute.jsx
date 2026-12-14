import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const roleDashboard = {
  admin: "/admin/dashboard",
  teacher: "/teacher/dashboard",
  student: "/student/dashboard",
  staff: "/staff/dashboard",
};

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Loader
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        Loading...
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Role not allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <Navigate
        to={roleDashboard[user.role] || "/login"}
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;
