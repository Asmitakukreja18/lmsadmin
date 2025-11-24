import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/Login";
import DashboardPage from "./Pages/Dashboard";
import Courses from "./Pages/Course";
import EnrollmentsPage from "./Pages/Enrollment";
import Reports from "./Pages/Report";
import Settings from "./Pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/enrollment" element={<EnrollmentsPage />} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
