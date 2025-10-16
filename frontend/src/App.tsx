import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Home from "./pages/Home";
import CelularesPage from "./pages/celularesPage";
import Navbar from "./components/nabvar";

// 🔒 Componente para proteger rutas
const PrivateRoute = ({ token, children }: { token: string; children: JSX.Element }) => {
  return token ? children : <Navigate to="/login" replace />;
};

// 🚪 Componente para evitar que usuarios logueados vuelvan al login
const PublicRoute = ({ token, children }: { token: string; children: JSX.Element }) => {
  return token ? <Navigate to="/home" replace /> : children;
};

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("token");
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar token={token} logout={handleLogout} />
        <div className="max-w-7xl mx-auto p-4">
          <Routes>
            {/* Rutas públicas */}
            <Route
              path="/login"
              element={
                <PublicRoute token={token}>
                  <LoginPage setToken={setToken} />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute token={token}>
                  <RegisterPage />
                </PublicRoute>
              }
            />

            {/* Rutas protegidas */}
            <Route
              path="/home"
              element={
                <PrivateRoute token={token}>
                  <Home token={token} logout={handleLogout} />
                </PrivateRoute>
              }
            />
            <Route
              path="/celulares"
              element={
                <PrivateRoute token={token}>
                  <CelularesPage />
                </PrivateRoute>
              }
            />

            {/* Redirección por defecto */}
            <Route path="*" element={<Navigate to={token ? "/home" : "/login"} replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
