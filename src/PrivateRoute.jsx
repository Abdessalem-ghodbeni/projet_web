import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute({ isAuthentificated }) {
  if (!isAuthentificated) {
    return <Navigate to="/isNotAuthentificated" />;
  } else {
    return <Outlet />;
  }
}

export default PrivateRoute;
