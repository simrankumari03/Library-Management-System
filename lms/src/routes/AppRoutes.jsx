import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "../src/components/Admin/AdminDashboard";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
