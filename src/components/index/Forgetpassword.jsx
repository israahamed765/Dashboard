import TrustLogo from "./TrustLogo";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Forgetpassword() {
  const [email, setemail] = useState("");
  const navigate = useNavigate();

  const handleNext = () => {
    // هنا ننتقل لصفحة التحقق
    navigate("/verify");
  };
  return (
    <div className="min-h-screen">
      <TrustLogo />
      <div className="flex flex-col justify-center items-center ">
        <div className="bg-white p-8 rounded-2xl mt-20 shadow-2xl w-[400px] border border-white transition-all duration-500">
          <h1 className="text-xl font-bold mb-2"> نسيت كلمة المرور</h1>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            ادخل بريدك الاكتروني المسجل مسبقا
          </p>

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
          </form>

          <button onClick={handleNext} className="btn px-10 mt-10 text-white">
            إرسال الرمز
          </button>
        </div>
      </div>
    </div>
  );
}
export default Forgetpassword;
