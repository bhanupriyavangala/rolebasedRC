import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import AdminDashboard from "./pages/AdminDashboard";
import ConsumerDashboard from "./pages/ConsumerDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/consumer" element={<ConsumerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}