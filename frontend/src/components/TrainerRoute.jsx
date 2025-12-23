import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth";

export default function TrainerRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || isTokenExpired(token) || role !== "trainer") {
    localStorage.clear();
    return <Navigate to="/login" />;
  }

  return children;
}
