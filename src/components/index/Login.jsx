import TrustLogo from "./TrustLogo";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();
  const handleNext = () => {
    // هنا ننتقل لصفحة التحقق
    navigate("/Home");
  };
  return (
    <div className=" min-h-screen ">
      <TrustLogo />
      <div className="flex flex-col  justify-center items-center">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px] border mt-10 border-white transition-all duration-500">
          <h2>تسجيل الدخول</h2>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col ">
            <label htmlFor="email">البريد الالكتروني</label>
            <input
              className="input"
              id="email"
              type="email"
              placeholder="ex12@gmail.com"
              name="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            />
            <label htmlFor="password" className="mt-3">
              {" "}
              كلمة السر
            </label>
            <input
              className="input"
              id="password"
              type="password"
              placeholder="**************"
              name="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />
          </form>
          <div className="flex justify-between mt-3">
            <label className="text-xs text-gray-500">
              {" "}
              <input type="checkbox" className=" accent-red-500" /> تذكرني
            </label>
            <Link
              to="/forget-password"
              alt="نسيت كلمة السر"
              className="text-red-500 text-sm underline hover:text-black"
            >
              نسيت كلمة السر ؟
            </Link>
          </div>
          <button onClick={handleNext} className="btn text-white mt-10">
            تسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}
export default Login;
