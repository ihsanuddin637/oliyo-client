import React from "react";
import { Navigate } from "react-router";
import useRole from "../Hooks/useRole";
import Loading from "../Page/Loading/Loading";


const ClientRoute = ({ children }) => {
  const [role, isRoleLoading] = useRole();

  if (isRoleLoading) {
    return <Loading></Loading>;
  }
  if (role === "Client") return children;
  return <Navigate to="/"></Navigate>;
};

export default ClientRoute;
