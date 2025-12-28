import { useState } from "react";

function Calculator() {
  const [num1, setInum1] = useState(0);
  const [num2, setInum2] = useState(0);
  const [Result, setResult] = useState(null);

  const Calcula = (operator) => {
    // القيم التي تأتي من حقول الإدخال (input) تكون دائماً من نوع "نص" (String) حتى لو كانت أرقاماً.
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    switch (operator) {
      case "+":
        setResult(n1 + n2);
        break;
      case "-":
        setResult(n1 - n2);
        break;
      case "*":
        setResult(n1 * n2);
        break;
      case "/":
        setResult(n2 !== 0 ? n1 / n2 : "لا يمكن القسمة على صفر");
        break;
      default:
        break;
    }
  };
  const clearInput = () => {
    setInum1("");
    setInum2("");
    setResult("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          آلة حاسبة بسيطة
        </h1>

        {/* حقول الإدخال */}
        <div className="space-y-4 mb-6">
          <input
            type="number"
            placeholder="الرقم الأول"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            value={num1}
            onChange={(e) => setInum1(e.target.value)}
          />
          <input
            type="number"
            placeholder="الرقم الثاني"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            value={num2}
            onChange={(e) => setInum2(e.target.value)}
          />
        </div>
        {/* هنا نحن نقول لريأكت: "يا ريأكت، لا تنفذي هذه الدالة الآن، بل انتظري حتى يتم النقر فعلياً على الزر، ثم قومي بتنفيذها". */}
        {/* أزرار العمليات */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <button
            onClick={() => Calcula("+")}
            className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600 transform active:scale-95 transition-all"
          >
            +
          </button>
          <button
            onClick={() => Calcula("-")}
            className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600 transform active:scale-95 transition-all"
          >
            -
          </button>
          <button
            onClick={() => Calcula("*")}
            className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600 transform active:scale-95 transition-all"
          >
            ×
          </button>
          <button
            onClick={() => Calcula("/")}
            className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600 transform active:scale-95 transition-all"
          >
            ÷
          </button>
        </div>

        {/* زر المسح والنتيجة */}
        <button
          onClick={clearInput}
          className="w-full bg-red-100 text-red-600 p-2 rounded-lg font-semibold hover:bg-red-200 transition-colors mb-6"
        >
          تفريغ الحقول
        </button>

        {Result !== null && (
          <div className="p-4 bg-blue-50 rounded-lg text-center border border-blue-200">
            <span className="text-gray-600 block text-sm mb-1">
              النتيجة هي:
            </span>
            <span className="text-3xl font-bold text-blue-700">{Result}</span>
          </div>
        )}
      </div>
    </div>
  );
}
export default Calculator;
