import React, { useState, useEffect } from "react";

const Input = () => {
  // للبيانات التسجيل
  const [forminput, setforminput] = useState({
    nameinput: "",
    emailinput: "",
    passwordinput: "",
  });
  // لتسجيل الاخطاء
  const [error, seterror] = useState("");
  const [login, setlogin] = useState(true);
  const [view, setview] = useState("login");
  const [scssfoliy, setscssfoliy] = useState(""); //تخزين بيانات المستخدم فيها

  // بيانات انشاء حساب كيفية حفظ البيانات
  const hadeloutlogin = (e) => {
    e.preventDefault();
    if (
      !forminput.nameinput ||
      !forminput.emailinput ||
      !forminput.passwordinput
    ) {
      seterror("ارجو منك تعبأ كل البيانات");
      return;
    }
    localStorage.setItem(" datainput ", JSON.stringify(forminput));
    setview("login");
    alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.");
    seterror("");
  };

  // بيانات تسجيل الدخول
  const hadellogin = (e) => {
    e.preventDefault();
    const datasave = JSON.parse(localStorage.getItem("datainput"));
    if (
      datasave &&
      datasave.emailinput === forminput.emailinput &&
      datasave.passwordinput === forminput.passwordinput
    ) {
      localStorage.setItem("scssfoly", JSON.stringify(datasave));
      seterror("");
      setlogin(true);
      setscssfoliy(datasave);
    } else {
      seterror("البيانات غير متطابقة أو الحساب غير موجود");
    }
  };

  //بيانات تسجيل الخروج
  // const hadellogout = () => {
  //   localStorage.removeItem("scssfoly");
  //   setview("login");
  //   setlogin(false);
  //   setscssfoliy(null);
  // };

  //عند تحديث الصفحة
  useEffect(() => {
    const activeSession = JSON.parse(localStorage.getItem("scssfoly"));
    if (activeSession) {
      setscssfoliy(activeSession);
      setlogin(true);
    }
  }, []);

  if (login) {
    <main className="p-10 text-center">
      <div className="bg-slate-800 p-10 rounded-3xl border border-slate-700 shadow-2xl inline-block">
        <h2 className="text-3xl font-bold mb-4 text-blue-400">
          أهلاً بك يا {scssfoliy.name}!
        </h2>
        <p className="text-slate-400">
          لقد سجلت دخولك بنجاح باستخدام بريدك: {scssfoliy.email}
        </p>
        <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500">
          ✅ الحساب مفعل وجاهز
        </div>
      </div>
    </main>;
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen ">
      <div className="w-72 h-auto rounded-xl  shadow-2xl ">
        <h1 className="text-2xl mb-5 p-5">
          {view === "login" ? "تسجيل الدخول " : "تسجيل الاشتراك"}{" "}
        </h1>
        <form
          className="flex flex-col px-5"
          onSubmit={view === "login" ? hadellogin : hadeloutlogin}
        >
          {view === "signup" && (
            <div className="">
              <label className=" pb-3 text-sm" htmlFor="name">
                الاسم الكامل*
              </label>
              <input
                className="px-4 pl-10 py-2 mt-2  mb-5 border border-black border-solid rounded-lg"
                id="name"
                type="text"
                placeholder="ادخل الاسم بالكامل"
                value={forminput.nameinput}
                onChange={(e) =>
                  setforminput({ ...forminput, nameinput: e.target.value })
                }
              />
            </div>
          )}
          <label className=" pb-3 text-sm" htmlFor="email">
            {" "}
            البريد الاكتروني*{" "}
          </label>
          <input
            className="px-4 py-2 w-auto  mb-5 border border-black border-solid rounded-lg"
            id="email"
            type="email"
            placeholder="ادخل الايميل"
            value={forminput.emailinput}
            onChange={(e) =>
              setforminput({ ...forminput, emailinput: e.target.value })
            }
          />{" "}
          <label className=" pb-3 text-sm" htmlFor="password">
            {" "}
            كلمة المرور*
          </label>
          <input
            className="px-4 py-2 w-auto  mb-2 border border-black border-solid rounded-lg"
            id="password"
            type="password"
            placeholder="......."
            value={forminput.passwordinput}
            onChange={(e) =>
              setforminput({ ...forminput, passwordinput: e.target.value })
            }
          />
          {error && (
            <p className="text-red-400 text-sm text-center font-bold">
              {error}
            </p>
          )}
          <div className="flex justify-between mb-10 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 accent-red-600 cursor-pointer"
              />
              <span>تذكرني</span>
            </label>
            <a href="#" className="text-red-600 underline hover:text-red-900">
              {" "}
              نسيت كلمة المرور؟
            </a>
          </div>
          <button
            onClick={() => {
              if (view === "login" && error === "") {
                setview("signup");
              } else if (error === "") {
                setview("login");
              }
            }}
            className="px-4 py-2 w-auto bg-cyan-800 mb-3 border border-black border-solid rounded-lg"
          >
            {view === "login" ? " دخول" : "تسجيل"}
          </button>
          <div className=" flex justify-center items-center  text-sm mb-5">
            {view === "login" ? (
              <p>
                ليس لديك حساب ؟{" "}
                <a
                  onClick={() => setview("signup")}
                  className="underline hover:text-blue-700"
                  href="#"
                >
                  انشئ حساباً الان{" "}
                </a>
              </p>
            ) : (
              <p>
                لديك حساب بالفعل؟{" "}
                <a
                  onClick={() => setview("login")}
                  className="underline hover:text-blue-700"
                  href="#"
                >
                  سجل الدخول{" "}
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
export default Input;
