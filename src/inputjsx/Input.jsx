import React, { useState, useEffect } from "react";

const Input = () => {
  // حالات التنقل بين الصفحات (login, signup, dashboard)
  const [view, setView] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // حالات المدخلات
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  // 1. منطق إنشاء الحساب (Sign Up)
  const handleSignUp = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError("يرجى ملء جميع الحقول");
      return;
    }
    // حفظ بيانات المستخدم الجديد في المتصفح
    localStorage.setItem("registered_user", JSON.stringify(formData));
    alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.");
    setView("login");
    setError("");
  };

  // 2. منطق تسجيل الدخول (Login)
  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("registered_user"));

    if (
      savedUser &&
      savedUser.email === formData.email &&
      savedUser.password === formData.password
    ) {
      localStorage.setItem("session_active", JSON.stringify(savedUser));
      setCurrentUser(savedUser);
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("البيانات غير متطابقة أو الحساب غير موجود");
    }
  };

  // 3. تسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem("session_active");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setView("login");
  };

  // 4. التحقق من وجود جلسة نشطة عند فتح الصفحة
  useEffect(() => {
    const activeSession = JSON.parse(localStorage.getItem("session_active"));
    if (activeSession) {
      setCurrentUser(activeSession);
      setIsLoggedIn(true);
    }
  }, []);

  // --- واجهة لوحة التحكم بعد الدخول ---
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 text-white font-sans" dir="rtl">
        <nav className="bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎫</span>
            <span className="font-bold text-xl">نظام حجز التذاكر الموزع</span>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-all"
          >
            🚪 خروج
          </button>
        </nav>
        <main className="p-10 text-center">
          <div className="bg-slate-800 p-10 rounded-3xl border border-slate-700 shadow-2xl inline-block">
            <h2 className="text-3xl font-bold mb-4 text-blue-400">
              أهلاً بك يا {currentUser.name}!
            </h2>
            <p className="text-slate-400">
              لقد سجلت دخولك بنجاح باستخدام بريدك: {currentUser.email}
            </p>
            <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500">
              ✅ الحساب مفعل وجاهز لحجز التذاكر
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- واجهات تسجيل الدخول وإنشاء الحساب ---
  return (
    <div
      className="min-h-screen bg-slate-900 flex items-center justify-center p-4"
      dir="rtl"
    >
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700">
        <div className="text-center mb-8">
          <span className="text-4xl bg-blue-500/20 p-4 rounded-full inline-block mb-4">
            🎫
          </span>
          <h2 className="text-2xl font-bold text-white">
            {view === "login" ? "تسجيل الدخول" : "إنشاء حساب جديد"}
          </h2>
        </div>

        <form
          onSubmit={view === "login" ? handleLogin : handleSignUp}
          className="space-y-5"
        >
          {view === "signup" && (
            <div>
              <label className="text-slate-300 block mb-1 text-sm mr-1">
                الاسم الكامل
              </label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="أدخل اسمك"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          )}

          <div>
            <label className="text-slate-300 block mb-1 text-sm mr-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="name@company.com"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div>
            <label className="text-slate-300 block mb-1 text-sm mr-1">
              كلمة المرور
            </label>
            <input
              type="password"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="••••••••"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center font-bold">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg"
          >
            {view === "login" ? "دخول" : "تسجيل"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setView(view === "login" ? "signup" : "login");
              setError("");
            }}
            className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-all"
          >
            {view === "login"
              ? "ليس لديك حساب؟ أنشئ حساباً الآن"
              : "لديك حساب بالفعل؟ سجل دخولك"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Input;
