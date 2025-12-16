import { Navigate } from "react-router-dom";
import { getUserRole } from "../utils/auth";

const ProtectedAdminRoute = ({ children }) => {
  const role = getUserRole();

  if (role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedAdminRoute;
