import { useEffect } from "react";
import React, { useState } from "react";
import TrustLogo from "./TrustLogo";
const TrustAppFlow = () => {
  // الحالة (State) لإدارة أي صفحة تظهر للمستخدم
  const [step, setStep] = useState("verification"); // البداية بصفحة التحقق
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(38); // العداد يبدأ من 38 ثانية
  const [error, seterror] = useState("");
  // --- منطق العداد (Timer Logic) ---
  useEffect(() => {
    // إذا وصل العداد للصفر لا نفعل شيئاً
    if (timeLeft == 0)
      return seterror("لقد انتهى الوقت المسموح اعد ارسال الرمز");

    // إعداد المؤقت لينقص كل ثانية واحدة l: هي دالة في JavaScript تقوم بتنفيذ "أمر معين" بشكل متكرر كل فترة زمنية محددة. هنا حددنا 1000 مللي ثانية (أي ثانية واحدة).
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
      if (timeLeft < 0) return stop;
    }, 1000);
    return () => clearInterval(timer); //إذا انتقل المستخدم لصفحة أخرى أو أُغلق المكون، قم بإيقاف العداد فوراً".
    //بدون هذا السطر، سيستمر العداد في العمل في ذاكرة المتصفح ويسبب ثقلاً (Memory Leak).
  }, [timeLeft]);

  // دالة تحويل الثواني إلى تنسيق 00:00
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`; //يجب أن يكون النص المكون من حرفين (رقمين) دائماً".
  };
  // دالة التعامل مع إدخال الرمز
  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // الانتقال للمربع التالي
    if (element.value !== "" && element.nextSibling) {
      element.nextSibling.focus();
    }
  };
  const handleResend = () => {
    // تصفير العداد ليعود للقيمة الأصلية
    setTimeLeft(38);

    // تصفير مربعات الإدخال
    setOtp(["", "", "", "", ""]);

    // إعادة التركيز للمربع الأول تلقائياً بعد تصفير البيانات
    setTimeout(() => {
      const firstInput = document.getElementById("otp-0");
      if (firstInput) firstInput.focus();
    }, 10);

    // هنا يمكنك إضافة كود استدعاء الـ API الخاص بك لإرسال الرمز فعلياً
    console.log("تم إعادة إرسال الرمز بنجاح");
  };

  // المكون الخاص بالشعار (لإعادة استخدامه)

  return (
    <div>
      <TrustLogo />
      <div
        className="min-h-screen flex flex-col items-center py-10 font-sans"
        dir="rtl"
      >
        {/* --- المرحلة الأولى: التحقق --- */}
        {step === "verification" && (
          <div
            id="TrustAppFlow"
            className="bg-white p-8 rounded-2xl shadow-2xl  max-w-[400px] text-center border border-white transition-all duration-500"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">التحقق</h2>
            <p className="text-gray-500 text-sm mb-8">
              تم إرسال رمز التحقق إلى example@gmail.com
            </p>
            <div className="flex justify-center gap-2 mb-8" dir="ltr">
              {otp.map((data, index) => (
                <input
                  id={`otp-${index}`}
                  key={index}
                  type="text"
                  maxLength="1"
                  className=" border w-16 py-2 border-gray-200 rounded-lg text-black text-center text-xl focus:border-red-400 outline-none"
                  value={data}
                  onChange={(e) => handleOtpChange(e.target, index)}
                />
              ))}
            </div>
            {error !== "" && (
              <div className="text-sm text-gray-500 py-3">{error}</div>
            )}
            <button className="btn" onClick={() => setStep("newPassword")}>
              تأكيد
            </button>
            <div className="mt-6 text-sm text-gray-400">
              <p
                className={`mb-1 font-mono ${
                  timeLeft === 0 ? "text-red-500" : "text-gray-400"
                }`}
              >
                {formatTime(timeLeft)}
              </p>
              <p>
                إذا لم تتلق الرمز، يرجى{" "}
                <span
                  onClick={handleResend}
                  disabled={timeLeft > 0} // الزر معطل طالما العداد يعمل
                  className={`${
                    timeLeft === 0
                      ? "text-blue-600 font-bold cursor-pointer hover:underline"
                      : "text-gray-300 cursor-not-allowed"
                  } transition-colors`}
                >
                  إعادة الإرسال
                </span>
              </p>
            </div>
          </div>
        )}

        {/* --- المرحلة الثانية: كلمة السر الجديدة --- */}
        {step === "newPassword" && (
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-[400px] text-right border border-white transition-all duration-500 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              كلمة السر الجديدة
            </h2>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              لسلامة حسابك، يرجى استخدام كلمة مرور قوية!
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 block mb-1">
                  كلمة السر الجديدة
                </label>
                <input
                  className="input"
                  type="password"
                  placeholder="************"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">
                  تأكيد كلمة السر الجديدة
                </label>
                <input
                  className="input"
                  type="password"
                  placeholder="************"
                />
              </div>
            </div>

            <button
              className="btn mt-8"
              onClick={() => alert("تم تغيير كلمة السر بنجاح!")}
            >
              Confirm
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrustAppFlow;
