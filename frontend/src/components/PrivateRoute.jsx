import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token || isTokenExpired(token)) {
    localStorage.clear();
    return <Navigate to="/login" />;
  }

  return children;
}
