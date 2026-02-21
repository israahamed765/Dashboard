import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaSearch, FaTimes } from "react-icons/fa";
import { packagesData } from "./Data";

const Packages = () => {
  // استخدام State لإدارة البيانات لضمان التحديث الفوري
  const [packages, setPackages] = useState(packagesData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // 'add' أو 'edit'
  const [formData, setFormData] = useState({
    id: null,
    nameAr: "",
    nameEn: "",
    category: "نظافة",
    type: "يومي",
    price: "",
    status: "نشطة",
  });

  // فتح نافذة الإضافة
  const handleAddClick = () => {
    setFormData({
      id: Date.now(),
      nameAr: "",
      nameEn: "",
      category: "نظافة",
      type: "يومي",
      price: "",
      status: "نشطة",
    });
    setModalMode("add");
    setIsModalOpen(true);
  };

  // فتح نافذة التعديل
  const handleEditClick = (pkg) => {
    setFormData(pkg);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  // تنفيذ الحذف
  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذه الباقة؟")) {
      setPackages(packages.filter((p) => p.id !== id));
    }
  };

  // حفظ البيانات (إضافة أو تعديل)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === "add") {
      setPackages([...packages, formData]);
    } else {
      setPackages(packages.map((p) => (p.id === formData.id ? formData : p)));
    }
    setIsModalOpen(false);
  };

  return (
    <div
      className="w-full bg-white rounded-2xl shadow-sm p-6 text-right"
      dir="rtl"
    >
      {/* رأس الصفحة */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">الباقات</h2>
        <button
          onClick={handleAddClick}
          className="bg-[#B22222] text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-red-800 transition"
        >
          <FaPlus size={14} /> إضافة
        </button>
      </div>

      {/* الجدول */}
      <div className="overflow-x-auto">
        <table className="w-full text-right border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-400 text-xs font-bold border-b border-gray-50">
              <th className="pb-4 pr-4">الباقة بالانجليزي</th>
              <th className="pb-4 pr-4">الباقة بالعربي</th>
              <th className="pb-4 pr-4">القسم</th>
              <th className="pb-4 pr-4 text-center">حالة الطلب</th>
              <th className="pb-4 pr-4 text-center">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((pkg) => (
              <tr
                key={pkg.id}
                className="bg-white border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 pr-4 text-gray-500">{pkg.nameEn}</td>
                <td className="py-4 pr-4 font-bold text-gray-800">
                  {pkg.nameAr}
                </td>
                <td className="py-4 pr-4 text-gray-500">{pkg.category}</td>
                <td className="py-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-md text-[10px] font-bold ${
                      pkg.status === "نشطة"
                        ? "bg-green-50 text-green-500"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {pkg.status}
                  </span>
                </td>
                <td className="py-4 text-center">
                  <div className="flex justify-center gap-3 text-gray-400">
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      className="hover:text-red-600 transition"
                    >
                      <FaTrash size={16} />
                    </button>
                    <button
                      onClick={() => handleEditClick(pkg)}
                      className="hover:text-blue-500 transition"
                    >
                      <FaEdit size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* نافذة الإضافة والتعديل (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000] p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h3 className="text-lg font-bold">
                {modalMode === "add" ? "إضافة باقة جديدة" : "تعديل الباقة"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500">
                    الاسم بالعربي
                  </label>
                  <input
                    required
                    type="text"
                    className="border p-2 rounded-xl outline-none focus:border-[#B22222]"
                    value={formData.nameAr}
                    onChange={(e) =>
                      setFormData({ ...formData, nameAr: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500">
                    الاسم بالانجليزي
                  </label>
                  <input
                    required
                    type="text"
                    className="border p-2 rounded-xl outline-none focus:border-[#B22222]"
                    value={formData.nameEn}
                    onChange={(e) =>
                      setFormData({ ...formData, nameEn: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500">
                    القسم
                  </label>
                  <select
                    className="border p-2 rounded-xl outline-none"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option>نظافة</option>
                    <option>صيانة</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500">
                    الحالة
                  </label>
                  <select
                    className="border p-2 rounded-xl outline-none"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="نشطة">نشطة</option>
                    <option value="ملغاة">ملغاة</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#B22222] text-white py-3 rounded-xl font-bold shadow-md hover:bg-red-800 transition"
              >
                {modalMode === "add" ? "إضافة الباقة" : "حفظ التغييرات"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Packages;
