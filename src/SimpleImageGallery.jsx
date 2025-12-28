import React, { useState } from "react";
function SimpleImageGallery() {
  // 1. مصفوفة الصور (يمكنك استبدال الروابط بصورك الخاصة)
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      alt: "منظر طبيعي للجبال",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
      alt: "غابة ضبابية",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
      alt: "أشعة الشمس في الغابة",
    },
    {
      id: 4,
      url: "https://images.visualhunt.com/sm/c/125345678.jpg",
      alt: "شلال مياه",
    },
  ];

  // 2. تعريف الحالة (State) للصورة المختارة حالياً
  // نبدأ بالصورة الأولى في المصفوفة كافتراضية
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl w-full bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          معرض صور React
        </h2>

        {/* 3. الإطار الكبير (الصورة النشطة) */}
        <div className="mb-6 overflow-hidden rounded-xl h-[400px] md:h-[500px]">
          <img
            src={activeImage.url}
            alt={activeImage.alt}
            className="w-full h-full object-cover transition-opacity duration-500 ease-in-out"
          />
        </div>

        {/* 4. مجموعة الصور الصغيرة (Thumbnails) */}
        <div className="grid grid-cols-4 gap-4">
          {images.map((image) => (
            <button
              key={image.id}
              onClick={() => setActiveImage(image)} // تحديث الحالة عند الضغط
              className={`relative overflow-hidden rounded-lg border-4 transition-all duration-200 
                ${
                  activeImage.id === image.id
                    ? "border-blue-500 scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-24 object-cover"
              />
            </button>
          ))}
        </div>

        <p className="mt-4 text-center text-gray-500 italic">
          {activeImage.alt}
        </p>
      </div>
    </div>
  );
}
export default SimpleImageGallery;
