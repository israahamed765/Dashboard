import { useEffect, useState } from "react";
import { MdLightMode, MdDarkMode } from "react-icons/md";

function Dark() {
  const DARK_CLASS = "dark";

  // استخدام المتغير 'isDarkMode' للحالة للتعبير عن الوضوح
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savetheme = localStorage.getItem("theme");
    // التحقق من القيمة المخزنة
    return savetheme === DARK_CLASS;
  });

  useEffect(() => {
    if (isDarkMode) {
      // 1. استخدام الفئة الصحيحة (DARK_CLASS) عند الإضافة
      document.documentElement.classList.add(DARK_CLASS);

      // 1. الحل: استخدام المتغير DARK_CLASS لحفظ القيمة النصية
      localStorage.setItem("theme", DARK_CLASS);
    } else {
      // إزالة الفئة عند الإيقاف
      document.documentElement.classList.remove(DARK_CLASS);

      // 2. الحل: تصحيح التهجئة إلى 'light'
      localStorage.setItem("theme", "light");
    }
    // التابعية تراقب حالة isDarkMode
  }, [isDarkMode]);

  const handleToggle = () => {
    // تبديل الحالة
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <button
      onClick={handleToggle}
      // إضافة flex items-center space-x-2 للتحكم في الأيقونة والنص
      className="p-2 m-4 bg-gray-200 text-gray-900 rounded-lg shadow-md transition-colors duration-300
                 dark:bg-gray-800 dark:text-gray-100 flex items-center justify-center space-x-2 space-x-reverse"
    >
      {isDarkMode ? (
        // إذا كان الوضع الداكن مُفعَّلاً (isDarkMode = true)، اعرض أيقونة الشمس لتعطيله
        <span className="flex items-center space-x-2">
          {/* الأيقونة: MdLightMode (الشمس) */}
          <MdLightMode size={20} />
          <span>إيقاف الوضع الداكن</span>
        </span>
      ) : (
        // إذا كان الوضع الفاتح مُفعَّلاً (isDarkMode = false)، اعرض أيقونة القمر لتشغيله
        <span className="flex items-center space-x-2">
          {/* الأيقونة: MdDarkMode (القمر) */}
          <MdDarkMode size={20} />
          <span>تشغيل الوضع الداكن</span>
        </span>
      )}
    </button>
  );
}

export default Dark;
