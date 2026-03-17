import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/layout";
import Dashboard from "./pages/Dashboard";
import PatientPanel from "./pages/PatientPanel";
import ReceptionistPanel from "./pages/ReceptionistPanel";

function LoginRoute() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Login />;
  }

  if (user?.role === "patient") {
    return <Navigate to="/patient" replace />;
  }

  if (user?.role === "receptionist") {
    return <Navigate to="/receptionist" replace />;
  }

  return <Navigate to="/" replace />;
}

function AdminRoute() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (token && user?.role === "admin") {
    return <Layout />;
  }

  return <Navigate to="/login" replace />;
}

function PatientRoute() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (token && user?.role === "patient") {
    return <PatientPanel />;
  }

  return <Navigate to="/login" replace />;
}

function ReceptionistRoute() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (token && user?.role === "receptionist") {
    return <ReceptionistPanel />;
  }

  return <Navigate to="/login" replace />;
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginRoute />} />

          <Route path="/" element={<AdminRoute />}>
            <Route index element={<Dashboard />} />
          </Route>

          <Route path="/patient" element={<PatientRoute />} />

          <Route path="/receptionist" element={<ReceptionistRoute />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
