import React, { useState } from "react";
import { FaSearch, FaTrash, FaEye } from "react-icons/fa";
import { paymentsData } from "./Data";

const Payment = () => {
  const [payments, setPayments] = useState(paymentsData);
  const [filter, setFilter] = useState("الكل");
  const [searchTerm, setSearchTerm] = useState("");

  // دالة الحذف
  const handleDelete = (id) => {
    if (window.confirm("هل تريد حذف سجل الدفع هذا؟")) {
      setPayments(payments.filter((p) => p.id !== id));
    }
  };

  // منطق الفلترة والبحث
  const filteredPayments = payments.filter((p) => {
    const matchesFilter = filter === "الكل" || p.status === filter;
    const matchesSearch =
      p.client.includes(searchTerm) || p.id.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  return (
    <div
      className="w-full bg-white rounded-2xl shadow-sm p-6 text-right"
      dir="rtl"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">الدفع</h2>

      {/* شريط البحث العلوي - كما في ص6 */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="ابحث عن طلب أو معرف أو عميل أو حالة أو شيء آخر"
          className="w-full bg-gray-50 border border-gray-100 p-3 pr-10 rounded-xl outline-none text-sm focus:border-red-200"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FaSearch className="absolute right-3 top-4 text-gray-400" />
      </div>

      {/* أزرار الفلترة - تطابق ص6 */}
      <div className="flex gap-6 border-b border-gray-50 mb-4 pb-2 text-xs font-bold text-gray-400">
        {["الكل", "مدفوعة", "قيد التنفيذ", "مرفوضة"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`pb-2 transition-all ${filter === tab ? "text-red-600 border-b-2 border-red-600" : "hover:text-gray-600"}`}
          >
            {tab === "الكل" ? "كل الطلبات" : tab}
          </button>
        ))}
      </div>

      {/* الجدول المستوحى من Figma */}
      <div className="overflow-x-auto">
        <table className="w-full text-right border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-400 text-[11px] uppercase">
              <th className="pb-4 pr-4">معرف الطلب</th>
              <th className="pb-4 pr-4">العميل</th>
              <th className="pb-4 pr-4">الباقة</th>
              <th className="pb-4 pr-4">تاريخ الطلب</th>
              <th className="pb-4 pr-4 text-center">المبلغ</th>
              <th className="pb-4 pr-4 text-center">طرق الدفع</th>
              <th className="pb-4 pr-4 text-center">حالة الطلب</th>
              <th className="pb-4 pr-4 text-center">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((item) => (
              <tr
                key={item.id}
                className="bg-white border-b border-gray-50 hover:bg-gray-50 transition"
              >
                <td className="py-4 pr-4 font-bold text-gray-400 text-xs">
                  {item.id}
                </td>
                <td className="py-4 pr-4 font-bold text-gray-800 text-sm">
                  {item.client}
                </td>
                <td className="py-4 pr-4 text-gray-500 text-xs">
                  {item.package}
                </td>
                <td className="py-4 pr-4 text-gray-400 text-[10px]">
                  <div>{item.date}</div>
                  <div className="text-[9px] opacity-70">{item.time}</div>
                </td>
                <td className="py-4 text-center font-black text-gray-800 text-xs">
                  {item.amount}
                </td>
                <td className="py-4 text-center text-gray-400 text-[10px]">
                  {item.method}
                </td>
                <td className="py-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-md text-[10px] font-bold ${
                      item.status === "مدفوعة"
                        ? "bg-green-50 text-green-500"
                        : item.status === "مرفوضة"
                          ? "bg-red-50 text-red-500"
                          : "bg-blue-50 text-blue-500"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-4 text-center">
                  <div className="flex justify-center gap-3 text-gray-300">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="hover:text-red-600 transition"
                    >
                      <FaTrash size={14} />
                    </button>
                    <button className="hover:text-blue-500 transition">
                      <FaEye size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payment;
