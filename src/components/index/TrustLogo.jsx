const TrustLogo = () => {
  // تعريف الحروف مع اللون الخلفية الخاص بكل حرف بناءً على الصورة
  const letters = [
    { char: "T", bgColor: "bg-red-600" },
    { char: "R", bgColor: "bg-orange-500" },
    { char: "U", bgColor: "bg-blue-500" },
    { char: "S", bgColor: "bg-emerald-500" },
    { char: "T", bgColor: "bg-pink-600" },
  ];

  return (
    <div className="flex flex-col items-start pt-4 pr-4">
      {/* صف المربعات الملونة */}
      <div className="flex gap-1">
        {letters.map((item, index) => (
          <div
            key={index}
            className={`${item.bgColor} w-6 h-6 flex items-center justify-center rounded-sm shadow-sm`}
          >
            <span className="text-white font-bold text-xl leading-none">
              {item.char}
            </span>
          </div>
        ))}
      </div>

      {/* النص الصغير الموجود أسفل الشعار */}
      <div className="bg-red-600 text-white text-[10px] px-1 mt-0.5 leading-tight">
        service skill fully
      </div>
    </div>
  );
};

export default TrustLogo;
