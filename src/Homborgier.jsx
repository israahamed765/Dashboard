import { useState } from "react";

// مثال لروابط القائمة (يمكنك استبدالها بروابطك الفعلية)
const menuItems = [
  { name: "الرئيسية", href: "/" },
  { name: "المنتجات", href: "/products" },
  { name: "الخدمات", href: "/services" },
  { name: "تواصل معنا", href: "/contact" },
];

function Homborgier() {
  // حالة التحكم في ظهور/إخفاء القائمة
  const [isOpen, setIsOpen] = useState(false);

  // دالة تبديل حالة القائمة
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav className="relative">
      {/* 1. زر قائمة الهامبرغر */}
      <button
        onClick={toggleMenu}
        // md:block: الزر يظهر على شاشات الـ "md" وما فوق (الشاشات الكبيرة)
        // hidden: الزر مخفي على الشاشات الصغيرة، وهذا يلبي طلبك تحديداً.
        className="p-2 focus:outline-none text-2xl md:block hidden"
      >
        {/* تغيير شكل الأيقونة بناءً على حالة القائمة (مفتوحة/مغلقة) */}☰
      </button>

      {/* 2. القائمة المنبثقة (Menu) */}
      {/* - القائمة تظهر فقط عندما تكون `isOpen` صحيحة.
        - absolute: يجعلها تظهر فوق العناصر الأخرى.
        - right-0: يضعها على يمين الزر.
        - mt-2: هامش علوي.
      */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
          <ul className="py-1">
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition duration-150 ease-in-out text-right"
                  // يمكنك إضافة دالة لإغلاق القائمة بعد الضغط على الرابط: onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Homborgier;
