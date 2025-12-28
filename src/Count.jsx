import { useState } from "react";

function Count() {
  const [Acount, setAcount] = useState(0);

  const plus = () => {
    return setAcount(Acount + 1);
  };
  const minus = () => {
    return setAcount(Acount - 1);
  };
  const zero = () => {
    return setAcount(0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4 bg-gray-50 rounded-xl shadow-md h-screen">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Simple counter {Acount}
      </h2>

      <div className="flex gap-4">
        {/* زر الزيادة - لون أخضر */}
        <button
          className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          onClick={plus}
        >
          Plus One
        </button>

        {/* زر التصفير - لون رمادي */}
        <button
          className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          onClick={zero}
        >
          Reset
        </button>

        {/* زر النقصان - لون أحمر */}
        <button
          className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          onClick={minus}
        >
          Minus One
        </button>
      </div>
    </div>
  );
}
export default Count;
