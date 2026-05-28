import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import Navbar from "./components/Navbar";
import LoginSelection from "./pages/LoginSelection"; // ✅ Import LoginSelection page

function App() {
  return (
    <div>
      <header className="header">Medicare Hub</header>
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login-selection" element={<LoginSelection />} /> {/* ✅ Add Login Selection Page */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/navbar" element={<Navbar />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
