import TrustLogo from "./index/TrustLogo";
import Customers from "./Customers";
import Mota from "./Mota";
import Payment from "./Payment";
import { useTranslation } from "react-i18next";
import "../i18n";
import React, { useState } from "react";
import { SideItem, StatCard, OrderRow as initialOrderData } from "./Data";
import {
  FaGlobe,
  FaUserCircle,
  FaEdit,
  FaTrash,
  FaTimes, // تم تغيير FaCheck بـ FaTimes للنافذة
} from "react-icons/fa";

// استيراد المكونات الأخرى
import Profile from "./Profile";
import Categories from "./Categories";
import Packages from "./Packages";

const Home = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [orders, setOrders] = useState(initialOrderData); //طلبات

  // --- إضافات نافذة التعديل ---
  const [isModalOpen, setIsModalOpen] = useState(false); // التحكم في ظهور النافذة
  const [currentOrder, setCurrentOrder] = useState(null); // تخزين بيانات الطلب المختار للتعديل

  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
    // لتغيير اتجاه الصفحة من اليمين لليسار والعكس
    document.body.dir = newLang === "ar" ? "rtl" : "ltr";
  };
  // 1. وظيفة الحذف
  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الطلب؟")) {
      setOrders(orders.filter((order) => order.id !== id));
    }
  };

  // 2. وظيفة فتح نافذة التعديل
  const openEditModal = (order) => {
    setCurrentOrder({ ...order }); // نأخذ نسخة من بيانات الطلب
    setIsModalOpen(true); // نفتح النافذة
  };

  // 3. حفظ التعديلات من النافذة
  const handleSaveEdit = (e) => {
    e.preventDefault(); //لمنع عملية تحديث
    const updatedOrders = orders.map((order) =>
      order.id === currentOrder.id ? currentOrder : order,
    );
    setOrders(updatedOrders);
    setIsModalOpen(false); // إغلاق النافذة
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]" dir="rtl">
      <main className="flex-1" dir="ltr">
        <header className="sticky top-0 z-50 flex justify-between items-center px-3 bg-white rounded-lg shadow-sm mb-6 border border-gray-100">
          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-2 cursor-pointer border-l pl-4 border-gray-200 text-gray-500 hover:text-red-600 transition"
              onClick={toggleLanguage}
            >
              <FaGlobe />
              <span
                className="text-gray-600 font-medium text-sm"
                onClick={() => setActiveTab("profile")}
              >
                Admin
              </span>
              <FaUserCircle className="text-2xl text-gray-400" />
            </div>
          </div>
          <TrustLogo />
        </header>

        {/* عمليات التبديل بين الصفحات  */}
        <div className="relative duration-500 ml-10 mr-[270px]">
          {activeTab === "dashboard" && (
            <DashboardContent
              orders={orders}
              onDelete={handleDelete}
              onEditClick={openEditModal} // نمرر دالة فتح النافذة
            />
          )}
          {activeTab === "profile" && (
            <Profile onCancel={() => setActiveTab("dashboard")} />
          )}
          {activeTab === "categories" && <Categories />}
          {activeTab === "Mota" && <Mota />}
          {activeTab === "packages" && <Packages />}
          {activeTab === "payment" && <Payment />}
          {activeTab === "customers" && <Customers />}
        </div>
      </main>

      <aside
        className="fixed w-64 bg-white rounded-lg mt-16 top-0 right-0 min-h-screen pt-10 shadow-sm border-l border-gray-100 flex flex-col gap-5"
        dir="ltr"
      >
        <nav className="flex flex-col gap-5 px-4 ">
          {SideItem.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveTab(item.active)}
              className={`flex items-center justify-end gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                activeTab === item.active
                  ? "bg-[#B22222] text-white shadow-md"
                  : "bg-white text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span className="font-medium text-sm">{item.label}</span>
              <span className="text-lg">{item.icon}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* --- نافذة التعديل المنبثقة (Modal) --- */}
      {isModalOpen && currentOrder && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000] p-4"
          dir="rtl"
        >
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h3 className="text-lg font-bold text-gray-800">
                تعديل بيانات الطلب
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">
                  اسم العميل
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#B22222]"
                  value={currentOrder.name}
                  onChange={(e) =>
                    setCurrentOrder({ ...currentOrder, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">
                  الباقة
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#B22222]"
                  value={currentOrder.pkg}
                  onChange={(e) =>
                    setCurrentOrder({ ...currentOrder, pkg: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">
                  المبلغ
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#B22222]"
                  value={currentOrder.price}
                  onChange={(e) =>
                    setCurrentOrder({ ...currentOrder, price: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#B22222] text-white py-3 rounded-xl font-bold hover:bg-red-800 transition"
                >
                  حفظ التعديلات
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 border border-gray-200 text-gray-500 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const DashboardContent = ({ orders, onDelete, onEditClick }) => (
  <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {StatCard.map((card, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between"
        >
          <div className="text-right">
            <p className="text-gray-400 text-[10px] mb-1 font-bold">
              {card.title}
            </p>
            <p className="text-sm font-black text-gray-800">{card.value}</p>
          </div>
          <div
            className={`${card.className} bg-gray-50 p-2 rounded-lg text-xl`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>

    <div
      dir="rtl"
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden text-right"
    >
      <div className="p-5 bg-white border-b border-gray-50">
        <h2 className="text-lg font-bold text-gray-800">أحدث الطلبات</h2>
      </div>
      <table className="w-full text-center">
        <thead className="bg-[#fcfafa] text-gray-400 text-[13px] border-b border-gray-50">
          <tr>
            <th className="p-4">#</th>
            <th className="p-4">العميل</th>
            <th className="p-4">الباقة</th>
            <th className="p-4">المبلغ</th>
            <th className="p-4">الحالة</th>
            <th className="p-4">إجراء</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr
              key={order.id}
              className="border-b border-gray-50 hover:bg-gray-50"
            >
              <td className="p-4 font-bold text-gray-400 text-xs">
                {index + 1}
              </td>
              <td className="p-4 font-bold text-gray-700">{order.name}</td>
              <td className="p-4 text-xs">{order.pkg}</td>
              <td className="p-4 font-black text-gray-700 text-xs">
                {order.price}
              </td>
              <td className="p-4 text-[10px] font-bold">
                <span className={`px-3 py-1 rounded-md ${order.statusColor}`}>
                  {order.status}
                </span>
              </td>
              <td className="p-4">
                <div className="flex justify-center gap-2">
                  <FaEdit
                    className="text-gray-400 hover:text-blue-500 cursor-pointer"
                    onClick={() => onEditClick(order)} // استدعاء فتح النافذة
                  />
                  <FaTrash
                    className="text-gray-400 hover:text-red-500 cursor-pointer"
                    onClick={() => onDelete(order.id)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
);

export default Home;
