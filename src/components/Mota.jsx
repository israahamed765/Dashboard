import React, { useState } from "react";
import {
  Pencil,
  Trash2,
  Search,
  Calendar,
  X,
  AlertTriangle,
} from "lucide-react";

const Mota = () => {
  const [activeFilter, setActiveFilter] = useState("كل الطلبات");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filters = [
    "كل الطلبات",
    "قيد التنفيذ",
    "قيد الانتظار",
    "مكتملة",
    "ملغاة",
  ];

  // 1. بيانات موسعة (10 طلبات جديدة)
  const [orders, setOrders] = useState([
    {
      id: "#VZ21",
      client: "نور السيد",
      category: "نظافة",
      date: "20-4-2024",
      price: "120 ر.س",
      status: "ملغاة",
    },
    {
      id: "#VZ22",
      client: "أحمد منصور",
      category: "صيانة",
      date: "21-4-2024",
      price: "250 ر.س",
      status: "قيد التنفيذ",
    },
    {
      id: "#VZ23",
      client: "سارة خالد",
      category: "تعقيم",
      date: "22-4-2024",
      price: "180 ر.س",
      status: "قيد الانتظار",
    },
    {
      id: "#VZ24",
      client: "محمد علي",
      category: "نظافة",
      date: "22-4-2024",
      price: "120 ر.س",
      status: "مكتملة",
    },
    {
      id: "#VZ25",
      client: "ريم عبدالله",
      category: "نظافة واجهات",
      date: "23-4-2024",
      price: "400 ر.س",
      status: "قيد التنفيذ",
    },
    {
      id: "#VZ26",
      client: "فهد العتيبي",
      category: "مكافحة حشرات",
      date: "24-4-2024",
      price: "300 ر.س",
      status: "مكتملة",
    },
    {
      id: "#VZ27",
      client: "ليلى حسن",
      category: "نظافة سجاد",
      date: "24-4-2024",
      price: "150 ر.س",
      status: "ملغاة",
    },
    {
      id: "#VZ28",
      client: "ياسر القحطاني",
      category: "صيانة مكيفات",
      date: "25-4-2024",
      price: "600 ر.س",
      status: "قيد الانتظار",
    },
    {
      id: "#VZ29",
      client: "هند محمد",
      category: "نظافة شاملة",
      date: "25-4-2024",
      price: "900 ر.س",
      status: "مكتملة",
    },
    {
      id: "#VZ30",
      client: "خالد السالم",
      category: "تلميع رخام",
      date: "26-4-2024",
      price: "550 ر.س",
      status: "قيد التنفيذ",
    },
  ]);

  // 2. منطق الفلترة الديناميكي
  const filteredOrders = orders.filter((order) => {
    if (activeFilter === "كل الطلبات") return true;
    return order.status === activeFilter;
  });

  // --- وظائف التحكم ---
  const handleEditClick = (order) => {
    setSelectedOrder({ ...order });
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (order) => {
    setSelectedOrder(order);
    setIsDeleteModalOpen(true);
  };

  const confirmUpdate = () => {
    setOrders(
      orders.map((o) => (o.id === selectedOrder.id ? selectedOrder : o)),
    );
    setIsEditModalOpen(false);
  };

  const confirmDelete = () => {
    setOrders(orders.filter((o) => o.id !== selectedOrder.id));
    setIsDeleteModalOpen(false);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "ملغاة":
        return "bg-red-100 text-red-600";
      case "قيد التنفيذ":
        return "bg-blue-100 text-blue-600";
      case "قيد الانتظار":
        return "bg-orange-100 text-orange-600";
      case "مكتملة":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans" dir="rtl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">
          الطلبات ({filteredOrders.length})
        </h1>
      </div>

      {/* شريط البحث والتبويبات */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <div className="relative flex-1 min-w-[300px]">
            <Search
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="ابحث عن طلب، أو عميل..."
              className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 transition text-sm"
            />
          </div>
          <div className="relative">
            <Calendar
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="اختر التاريخ"
              className="pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex gap-6 border-b border-gray-100">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`pb-3 text-sm font-medium transition-all relative ${
                activeFilter === filter
                  ? "text-red-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {filter}
              {activeFilter === filter && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 rounded-full animate-in slide-in-from-right duration-300"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* الجدول */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden text-right">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold">معرف الطلب</th>
              <th className="p-4 font-semibold">العميل</th>
              <th className="p-4 font-semibold">الفئة</th>
              <th className="p-4 font-semibold">تاريخ الطلب</th>
              <th className="p-4 font-semibold">المبلغ</th>
              <th className="p-4 font-semibold">حالة الطلب</th>
              <th className="p-4 font-semibold text-center">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-700">{order.id}</td>
                  <td className="p-4 text-gray-600">{order.client}</td>
                  <td className="p-4 text-gray-600">{order.category}</td>
                  <td className="p-4 text-gray-500">{order.date}</td>
                  <td className="p-4 font-bold text-gray-800">{order.price}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => handleEditClick(order)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 transition"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(order)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="p-10 text-center text-gray-400 italic"
                >
                  لا توجد طلبات في قسم ({activeFilter})
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- نوافذ التعديل والحذف المنبثقة تظل كما هي في الكود السابق --- */}
      {/* ... (نفس كود Modals السابق) ... */}

      {isEditModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 text-right">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-lg font-bold">
                تعديل طلب {selectedOrder.id}
              </h2>
              <button onClick={() => setIsEditModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <input
                type="text"
                value={selectedOrder.client}
                onChange={(e) =>
                  setSelectedOrder({ ...selectedOrder, client: e.target.value })
                }
                className="w-full p-2 border rounded-lg outline-none"
                placeholder="اسم العميل"
              />
              <select
                value={selectedOrder.status}
                onChange={(e) =>
                  setSelectedOrder({ ...selectedOrder, status: e.target.value })
                }
                className="w-full p-2 border rounded-lg outline-none"
              >
                {filters.slice(1).map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="p-6 bg-gray-50 flex gap-2">
              <button
                onClick={confirmUpdate}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg font-bold"
              >
                تحديث
              </button>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 bg-white border py-2 rounded-lg text-gray-600"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-sm text-center shadow-2xl">
            <AlertTriangle size={48} className="text-red-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">حذف الطلب؟</h2>
            <p className="text-gray-500 mb-6 text-sm">
              هل أنت متأكد من حذف طلب العميل "{selectedOrder.client}"؟
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg font-bold"
              >
                نعم، احذف
              </button>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 bg-gray-100 py-2 rounded-lg text-gray-600"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mota;
