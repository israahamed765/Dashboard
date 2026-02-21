import React, { useState } from "react";
import { FaEdit, FaTrash, FaTimes, FaCamera } from "react-icons/fa";
import { dataProject } from "./Data";

const Categories = () => {
  //   categories: المصفوفة التي تحتوي على كل البيانات (الأقسام).
  // isModalOpen: متغير "بولين" (true/false) يتحكم في ظهور أو اختفاء نافذة التعديل (Modal).
  // currentCategory: هذا هو "المخزن المؤقت"، حيث نضع فيه بيانات القسم الذي اخترت تعديله حالياً لتظهر في مربعات الإدخال.
  const [categories, setCategories] = useState(dataProject);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null); //ملف بيانات التعديل

  // فتح نافذة التعديل وتعبئة البيانات الحالية
  const openEditModal = (category) => {
    setCurrentCategory(category); // نضع بيانات القسم المختار هنا
    setIsModalOpen(true);
  };

  // فتح النافذة للإضافة (بيانات فارغة)
  const openAddModal = () => {
    setCurrentCategory({
      id: Date.now(), // إنشاء id مؤقت فريد باستخدام الوقت
      nameAr: "",
      nameEn: "",
      img: null,
      status: true,
    });
    setIsModalOpen(true);
  };
  // حفظ التعديلات
  //   هنا نستخدم الدالة الذكية map:
  // تمر الدالة على كل العناصر في المصفوفة.
  // إذا وجدت العنصر الذي تساوى معرفه (id) مع المعرف الذي نعدله حالياً، تستبدله بالبيانات الجديدة (currentCategory).
  // إذا لم يكن هو، تتركه كما هو.
  // تعديل دالة الحفظ لتشمل الإضافة والتعديل
  const handleSave = (e) => {
    e.preventDefault();

    // التأكد إذا كان العنصر موجوداً مسبقاً في القائمة
    const isExisting = categories.find((cat) => cat.id === currentCategory.id);

    if (isExisting) {
      // منطق التعديل (نفس القديم)
      setCategories(
        categories.map((cat) =>
          cat.id === currentCategory.id ? currentCategory : cat,
        ),
      );
    } else {
      // منطق الإضافة (إضافة العنصر الجديد للمصفوفة)
      setCategories([...categories, currentCategory]);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من الحذف؟")) {
      setCategories(categories.filter((cat) => cat.id !== id)); //نستخدم هنا الدالة filter. هي تقول لـ React: "احتفظ بكل العناصر إلا العنصر الذي يحمل هذا الـ id". هكذا يختفي العنصر من القائمة.
    }
  };

  const toggleStatus = (id) => {
    setCategories(
      categories.map((cat) =>
        cat.id === id ? { ...cat, status: !cat.status } : cat,
      ),
    );
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0]; // الحصول على الملف المختار
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // تحديث الصورة في الكائن الحالي (currentCategory)
        setCurrentCategory({
          ...currentCategory,
          img: reader.result, // هذا هو الرابط المؤقت للصورة
        });
      };
      reader.readAsDataURL(file); // البدء في قراءة الملف
    }
  };

  return (
    <div
      className="w-full bg-white rounded-2xl shadow-sm p-6 relative"
      dir="rtl"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-gray-800">الأقسام</h2>
        <button
          onClick={openAddModal} // ربط الدالة هنا
          className="bg-[#B22222] text-white px-8 py-2 rounded-lg font-bold shadow-md hover:bg-red-800 transition"
        >
          إضافة
        </button>
      </div>

      <div className="overflow-x-auto text-base">
        <table className="w-full text-right border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-400 text-sm">
              <th className="pb-4 pr-4">الصورة</th>
              <th className="pb-4 pr-4">الاسم انجليزي</th>
              <th className="pb-4 pr-4">الاسم عربي</th>
              <th className="pb-4 pr-4 text-center">الحالة</th>
              <th className="pb-4 pr-4 text-center">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr
                key={cat.id}
                className="bg-white border-b text-sm border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 pr-4">
                  <div className="w-12 h-12 bg-[#E9ECEF] rounded-xl flex items-center justify-center overflow-hidden">
                    {cat.img ? (
                      <img
                        src={cat.img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200" />
                    )}
                  </div>
                </td>
                <td className="py-4 pr-4 text-gray-500 font-medium">
                  {cat.nameEn}
                </td>
                <td className="py-4 pr-4 font-bold text-gray-800">
                  {cat.nameAr}
                </td>
                <td className="py-4 text-center">
                  <div className="flex justify-center">
                    <button
                      onClick={() => toggleStatus(cat.id)}
                      className={`w-12 h-6 flex items-center rounded-full px-1 transition-colors duration-300 ${cat.status ? "bg-[#B22222]" : "bg-gray-300"}`}
                    >
                      <div
                        className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-300 ${cat.status ? "translate-x-0" : "-translate-x-6"}`}
                      ></div>
                    </button>
                  </div>
                </td>
                <td className="py-4 text-center">
                  <div className="flex justify-center gap-4 text-gray-400">
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="hover:text-red-600 transition"
                    >
                      <FaTrash size={18} />
                    </button>
                    <button
                      onClick={() => openEditModal(cat)}
                      className="hover:text-blue-500 transition"
                    >
                      <FaEdit size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* نافذة التعديل المنبثقة (Modal) */}
      {isModalOpen && currentCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000] p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h3 className="text-lg font-bold text-gray-800">تعديل القسم</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* تعديل الصورة */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex flex-col items-center gap-2">
                  <div className="relative w-24 h-24 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {/* إذا كانت هناك صورة، اعرضها، وإذا لم توجد اعرض أيقونة الكاميرا */}
                    {currentCategory?.img ? (
                      <img
                        src={currentCategory.img}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FaCamera className="text-gray-300 text-2xl" />
                    )}

                    <input
                      type="file"
                      accept="image/*" // قبول الصور فقط
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleImageChange} // استدعاء الدالة عند اختيار ملف
                    />
                  </div>
                  <span className="text-xs text-gray-400 font-bold">
                    تغيير الصورة
                  </span>
                </div>{" "}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">
                  الاسم باللغة العربية
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#B22222]"
                  value={currentCategory.nameAr}
                  onChange={(e) =>
                    setCurrentCategory({
                      ...currentCategory,
                      nameAr: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">
                  الاسم باللغة الإنجليزية
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#B22222]"
                  value={currentCategory.nameEn}
                  onChange={(e) =>
                    setCurrentCategory({
                      ...currentCategory,
                      nameEn: e.target.value,
                    })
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

export default Categories;
