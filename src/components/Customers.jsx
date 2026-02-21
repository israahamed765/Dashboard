import React, { useState } from "react";
import {
  FaSearch,
  FaTrash,
  FaEdit,
  FaChevronRight,
  FaChevronLeft,
} from "react-icons/fa";
import { customersData } from "./Data";

const Customers = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const customersPerPage = 5; // عدد العملاء في كل صفحة

  // منطق البحث
  const filteredCustomers = customers.filter(
    (c) => c.name.includes(searchTerm) || c.email.includes(searchTerm),
  );

  // منطق التنقل بين الصفحات (Pagination)
  const indexOfLastCustomer = currentPage * customersPerPage;
  const indexOfFirstCustomer = indexOfLastCustomer - customersPerPage;
  const currentCustomers = filteredCustomers.slice(
    indexOfFirstCustomer,
    indexOfLastCustomer,
  );
  const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا العميل؟")) {
      setCustomers(customers.filter((c) => c.id !== id));
    }
  };

  return (
    <div
      className="w-full bg-white rounded-2xl shadow-sm p-6 text-right"
      dir="rtl"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">العملاء</h2>

      {/* شريط البحث - ص6 */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="ابحث عن طلب أو معرف أو عميل أو حالة أو شيء آخر"
          className="w-full bg-gray-50 border border-gray-100 p-3 pr-10 rounded-xl outline-none text-sm"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FaSearch className="absolute right-3 top-4 text-gray-400" />
      </div>

      {/* الجدول المستوحى من صورة محمد.png */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-right border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-400 text-xs font-bold border-b">
              <th className="pb-4 pr-4">العميل</th>
              <th className="pb-4 pr-4">البريد الإلكتروني</th>
              <th className="pb-4 pr-4">الهاتف</th>
              <th className="pb-4 pr-4 text-center">حالة الطلب</th>
              <th className="pb-4 pr-4 text-center">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {currentCustomers.map((customer) => (
              <tr
                key={customer.id}
                className="bg-white border-b border-gray-50 hover:bg-gray-50 transition"
              >
                <td className="py-4 pr-4 font-bold text-gray-800 text-sm">
                  {customer.name}
                </td>
                <td className="py-4 pr-4 text-gray-500 text-xs">
                  {customer.email}
                </td>
                <td className="py-4 pr-4 text-gray-500 text-xs font-sans">
                  {customer.phone}
                </td>
                <td className="py-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-md text-[10px] font-bold ${
                      customer.status === "نشطة"
                        ? "bg-green-50 text-green-500"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {customer.status === "نشطة" ? "مفعلة" : "معطلة"}
                  </span>
                </td>
                <td className="py-4 text-center">
                  <div className="flex justify-center gap-3 text-gray-300">
                    <button
                      onClick={() => handleDelete(customer.id)}
                      className="hover:text-red-600 transition"
                    >
                      <FaTrash size={14} />
                    </button>
                    <button className="hover:text-blue-500 transition">
                      <FaEdit size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* شريط الأرقام (Pagination) - ص6 ومحمد.png */}
      <div className="flex justify-start items-center gap-2 mt-4" dir="ltr">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className="p-2 text-gray-400 hover:text-red-600 transition"
        >
          <FaChevronLeft size={12} />
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
              currentPage === i + 1
                ? "bg-[#B22222] text-white shadow-md"
                : "text-gray-400 hover:bg-gray-100"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          className="p-2 text-gray-400 hover:text-red-600 transition"
        >
          <FaChevronRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default Customers;
