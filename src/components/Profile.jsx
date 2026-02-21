import React, { useState } from "react";

const Profile = ({ onCancel }) => {
  const [profileTab, setProfileTab] = useState("info");

  // دالة الفحص
  const handleTabChange = (tabName) => {
    console.log("تم الضغط على تبويب:", tabName);
    setProfileTab(tabName);
  };

  return (
    <div className="max-w-4xl mx-auto text-right relative z-10" dir="rtl">
      {/* الأزرار العلوية - أضفنا cursor-pointer و z-50 */}
      <div className="flex gap-4 mb-1 py-1 rounded-lg bg-white w-[500px] justify-start">
        <button
          type="button"
          onClick={() => handleTabChange("info")}
          className={`relative z-50 px-8 py-2 rounded-lg font-bold text-sm cursor-pointer shadow-sm border ${
            profileTab === "info"
              ? "bg-[#B22222] text-white border-[#B22222]"
              : "bg-white text-[#B22222] border-[#B22222]"
          }`}
        >
          الملف الشخصي
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("security")}
          className={`relative z-50 px-8 py-2 rounded-lg font-bold text-sm cursor-pointer shadow-sm border ${
            profileTab === "security"
              ? "bg-[#B22222] text-white border-[#B22222]"
              : "bg-white text-[#B22222] border-[#B22222]"
          }`}
        >
          الأمان
        </button>
      </div>

      {/* المحتوى الأبيض */}
      <div className="bg-white rounded-2xl p-5 pr-10 shadow-sm border border-gray-100 h-auto w-[500px]">
        {profileTab === "info" ? (
          <div className="w-full max-w-md flex flex-col ">
            <h2 className="text-xl font-bold mb-1">الملف الشخصي</h2>
            <p className="text-gray-400 text-sm mb-5">
              قم بتحرير معلوماتك أدناه
            </p>
            <div className="w-full text-right">
              <label className="block text-gray-500 text-sm font-bold">
                الإسم
              </label>
              <input
                type="text"
                defaultValue="نور السيد"
                className="w-full bg-[#F8F9FA] border p-3 rounded-xl outline-none"
              />
              <label className="block text-gray-500 text-sm font-bold mt-4">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                defaultValue="nourskhail@gmail.com"
                className="w-full bg-[#F8F9FA] border p-3 rounded-xl outline-none"
              />
              <div className="flex gap-4 pt-6">
                <button className="flex-1 bg-[#B22222] text-white py-3 rounded-xl font-bold">
                  تحديث
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 border border-[#B22222] text-[#B22222] py-3 rounded-xl font-bold"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md mx-auto flex flex-col">
            <h2 className="text-xl font-bold mb-2">تغيير كلمة السر</h2>
            <p className="text-gray-400 text-sm mb-8">
              يجب أن تكون كلمة السر 8 أحرف
            </p>
            <div className="w-full text-right">
              <label className="block text-gray-500 text-sm font-bold">
                كلمة السر الحالية
              </label>
              <input
                type="password"
                placeholder="********"
                className="w-full bg-[#F8F9FA] border p-3 rounded-xl outline-none"
              />
              <label className="block text-gray-500 text-sm font-bold mt-4">
                كلمة السر الجديدة
              </label>
              <input
                type="password"
                placeholder="********"
                className="w-full bg-[#F8F9FA] border p-3 rounded-xl outline-none"
              />
              <label className="block text-gray-500 text-sm font-bold mt-4">
                تأكيد كلمة السر
              </label>
              <input
                type="password"
                placeholder="********"
                className="w-full bg-[#F8F9FA] border p-3 rounded-xl outline-none"
              />
              <div className="flex gap-4 pt-6">
                <button className="flex-1 bg-[#B22222] text-white py-3 rounded-xl font-bold">
                  تغيير كلمة السر
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 border border-[#B22222] text-[#B22222] py-3 rounded-xl font-bold"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
