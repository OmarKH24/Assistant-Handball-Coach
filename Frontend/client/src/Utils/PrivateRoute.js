import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRoles, userRole }) => {
  return allowedRoles.includes(userRole) ? children : <Navigate to="/" />;
};

export default PrivateRoute;
