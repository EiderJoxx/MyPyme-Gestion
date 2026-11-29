import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import Landing from "./pages/public/Landing";
import Login from "./pages/public/Login";
import Cabanas from "./pages/public/Cabanas";
import Planes from "./pages/public/Planes";
import Eventos from "./pages/public/Eventos.tsx";
import Contacto from "./pages/public/Contacto.tsx";
import Terminos from "./pages/public/Terminos";
import Privacidad from "./pages/public/Privacidad";
import NoEncontrada from "./pages/public/NoEncontrada";
import Inicio from "./pages/admin/Inicio";
import RestauranteBar from "./pages/admin/RestauranteBar";
import Hospedaje from "./pages/admin/Hospedaje";
import Administracion from "./pages/admin/Administracion";
import Usuarios from "./pages/admin/Usuarios";
import Ventas from "./pages/admin/Ventas";
import AuthProvider from "./auth/AuthProvider";

const redirecciones = [
  { desde: "habitaciones", hacia: "/admin/hospedaje" },
  { desde: "reservaciones", hacia: "/admin/hospedaje" },
  { desde: "restaurantebar", hacia: "/admin/restaurante" },
  { desde: "bar", hacia: "/admin/restaurante" },
  { desde: "inventario", hacia: "/admin/administracion" },
  { desde: "gastos", hacia: "/admin/administracion" },
  { desde: "reportes", hacia: "/admin/administracion" },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cabanas-frente-al-mar" element={<Cabanas />} />
            <Route path="/planes-y-experiencias" element={<Planes />} />
            <Route path="/eventos-y-celebraciones" element={<Eventos />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/terminos" element={<Terminos />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="*" element={<NoEncontrada />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Inicio />} />
            <Route path="ventas" element={<Ventas />} />
            <Route path="hospedaje" element={<Hospedaje />} />
            <Route path="restaurante" element={<RestauranteBar />} />
            <Route path="administracion" element={<Administracion />} />
            <Route path="usuarios" element={<Usuarios />} />
            {redirecciones.map((r) => (
              <Route
                key={r.desde}
                path={r.desde}
                element={<Navigate to={r.hacia} replace />}
              />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}