import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      dashboard: "Dashboard",
      sections: "Sections",
      add: "Add",
      admin: "Admin",
    },
  },
  ar: {
    translation: {
      dashboard: "لوحة التحكم",
      sections: "الأقسام",
      add: "إضافة",
      admin: "مسؤول",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ar", // اللغة الافتراضية
  interpolation: { escapeValue: false },
});

export default i18n;
