import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/index/Login";
import Forgetpassword from "./components/index/Forgetpassword";
import VerificationPage from "./components/index/VerificationPage";
import Home from "./components/Home";
function App() {
  return (
    <Router>
      <Routes>
        {/* الصفحة الافتراضية: تسجيل الدخول */}
        <Route path="/" element={<Login />} />

        {/* صفحة نسيت كلمة السر */}
        <Route path="/forget-password" element={<Forgetpassword />} />

        {/* صفحة التحقق (التي تحتوي على العداد ومربعات OTP) */}
        <Route path="/verify" element={<VerificationPage />} />
        <Route path="/Home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
