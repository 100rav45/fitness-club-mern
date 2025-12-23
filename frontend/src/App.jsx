import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= PUBLIC PAGES ================= */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

/* ================= DASHBOARDS ================= */
import Dashboard from "./pages/Dashboard";              // Member
import AdminDashboard from "./pages/AdminDashboard";    // Admin
import TrainerDashboard from "./pages/TrainerDashboard"; // Trainer

/* ================= ADMIN MODULES ================= */
import Members from "./pages/Members";
import Trainers from "./pages/Trainers";
import Plans from "./pages/Plans";

/* ================= AUTH ================= */
import Logout from "./pages/Logout";

/* ================= ROUTE GUARDS ================= */
import PrivateRoute from "./components/PrivateRoute";   // Member
import AdminRoute from "./components/AdminRoute";       // Admin
import TrainerRoute from "./components/TrainerRoute";   // Trainer

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========= PUBLIC ROUTES ========= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* ========= MEMBER ROUTES ========= */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* ========= ADMIN ROUTES ========= */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/members"
          element={
            <AdminRoute>
              <Members />
            </AdminRoute>
          }
        />

        <Route
          path="/trainers"
          element={
            <AdminRoute>
              <Trainers />
            </AdminRoute>
          }
        />

        <Route
          path="/plans"
          element={
            <AdminRoute>
              <Plans />
            </AdminRoute>
          }
        />

        {/* ========= TRAINER ROUTES ========= */}
        <Route
          path="/trainer"
          element={
            <TrainerRoute>
              <TrainerDashboard />
            </TrainerRoute>
          }
        />

        {/* ========= LOGOUT ========= */}
        <Route path="/logout" element={<Logout />} />

        {/* ========= FALLBACK ========= */}
        <Route path="*" element={<Home />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
