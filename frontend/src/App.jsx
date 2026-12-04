
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Landing from "./Landing";
import ProtectedRoute from "./services/ProtectedRoute";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ContentManager from "./pages/admin/ContentManager";

import "./assets/styles/admin.css";

function AdminPanel() {
  return (
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman utama website */}
        <Route path="/" element={<Landing />} />

        {/* Halaman login admin */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Dashboard admin */}
        <Route path="/admin" element={<AdminPanel />}>
          <Route index element={<AdminDashboard />} />

          {/* Manajemen Products */}
          <Route
            path="products"
            element={<ContentManager resource="products" />}
          />

          {/* Manajemen Services */}
          <Route
            path="services"
            element={<ContentManager resource="services" />}
          />

          {/* Manajemen Partnerships */}
          <Route
            path="partnerships"
            element={<ContentManager resource="partnerships" />}
          />
        </Route>

        {/* Halaman tidak ditemukan */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
