import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import CitizenLogin from "./pages/CitizenLogin";
import OfficeLogin from "./pages/OfficeLogin";
import Register from "./pages/Register";
import CitizenPortal from "./pages/CitizenPortal";
import OfficePortal from "./pages/OfficePortal";
import Toast from "./components/Toast";
import ImageLightbox from "./components/ImageLightbox";

function AppRoutes() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [toast, setToast] = useState(null);
  const [lightboxUrl, setLightboxUrl] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const handleNavigate = (target) => {
    if (target === "home") {
      navigate("/");
    } else if (target === "citizen") {
      navigate(token && user ? "/citizen" : "/citizen/login");
    } else if (target === "office") {
      navigate(token && user?.role === "ADMIN" ? "/office" : "/office/login");
    }
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage onNavigate={handleNavigate} />} />
        <Route path="/register" element={<Register showToast={showToast} />} />
        <Route path="/citizen/login" element={<CitizenLogin showToast={showToast} />} />
        <Route path="/office/login" element={<OfficeLogin showToast={showToast} />} />

        <Route
          path="/citizen"
          element={
            <ProtectedRoute role="CITIZEN">
              <CitizenPortal
                onNavigate={handleNavigate}
                showToast={showToast}
                onOpenImage={setLightboxUrl}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/office"
          element={
            <ProtectedRoute role="ADMIN">
              <OfficePortal
                onNavigate={handleNavigate}
                showToast={showToast}
                onOpenImage={setLightboxUrl}
              />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <ImageLightbox imageUrl={lightboxUrl} onClose={() => setLightboxUrl(null)} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}