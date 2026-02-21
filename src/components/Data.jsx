import A from "../public/A.jpg";
import B from "../public/B.jpg";
import C from "../public/C.jpg";
import D from "../public/D.jpg";
import E from "../public/E.jpg";
import F from "../public/F.jpg";

import {
  FaHome,
  FaFolderOpen,
  FaBox,
  FaShoppingCart,
  FaCreditCard,
  FaUsers,
  FaGlobe,
  FaUserCircle,
  FaEdit,
  FaTrash,
  FaSync,
} from "react-icons/fa";
export const dataProject = [
  { id: 1, nameAr: "النظافة", nameEn: "Cleaning", status: true, img: A },
  { id: 2, nameAr: "الصيانة", nameEn: "Maintenance", status: false, img: F },
  { id: 3, nameAr: "التعقيم", nameEn: "Sterilization", status: true, img: E },
  {
    id: 4,
    nameAr: "غسيل السجاد",
    nameEn: "Carpet Cleaning",
    status: true,
    img: D,
  },
  {
    id: 5,
    nameAr: "مكافحة الحشرات",
    nameEn: "Pest Control",
    status: true,
    img: C,
  },
  { id: 6, nameAr: "الحدائق", nameEn: "Gardening", status: false, img: B },
];
export const packagesData = [
  {
    id: 1,
    nameEn: "Cleaning",
    nameAr: "نظافة",
    category: "نظافة",
    type: "يومي",
    price: "120 ر.س",
    payment: "Credit card",
    status: "نشطة",
  },
  {
    id: 2,
    nameEn: "Cleaning",
    nameAr: "نظافة",
    category: "نظافة",
    type: "يومي",
    price: "120 ر.س",
    payment: "Credit card",
    status: "قيد الانتظار",
  },
  {
    id: 3,
    nameEn: "Cleaning",
    nameAr: "نظافة",
    category: "نظافة",
    type: "يومي",
    price: "120 ر.س",
    payment: "Credit card",
    status: "ملغاة",
  },
];
export const paymentsData = [
  {
    id: "#VZ21",
    client: "نور السيد",
    package: "نظافة",
    date: "20-4-2024",
    time: "4:5 AM",
    amount: "120 ر.س",
    method: "Credit card",
    status: "مرفوضة",
  },
  {
    id: "#VZ22",
    client: "نور السيد",
    package: "نظافة",
    date: "20-4-2024",
    time: "4:5 AM",
    amount: "120 ر.س",
    method: "Credit card",
    status: "قيد التنفيذ",
  },
  {
    id: "#VZ23",
    client: "نور السيد",
    package: "نظافة",
    date: "20-4-2024",
    time: "4:5 AM",
    amount: "120 ر.س",
    method: "Credit card",
    status: "مدفوعة",
  },
  {
    id: "#VZ24",
    client: "نور السيد",
    package: "نظافة",
    date: "20-4-2024",
    time: "4:5 AM",
    amount: "120 ر.س",
    method: "Credit card",
    status: "قيد التنفيذ",
  },
  {
    id: "#VZ25",
    client: "نور السيد",
    package: "نظافة",
    date: "20-4-2024",
    time: "4:5 AM",
    amount: "120 ر.س",
    method: "Credit card",
    status: "مدفوعة",
  },
];
export const customersData = [
  {
    id: 1,
    name: "نور السيد",
    email: "ex123@gmail.com",
    phone: "12365456",
    status: "نشطة",
  },
  {
    id: 2,
    name: "أحمد علي",
    email: "ahmed@gmail.com",
    phone: "98765432",
    status: "معطلة",
  },
  {
    id: 3,
    name: "سارة محمد",
    email: "sara@gmail.com",
    phone: "55443322",
    status: "نشطة",
  },
  // يمكنك إضافة المزيد لاختبار التنقل بين الصفحات
];

export const SideItem = [
  { id: "1", label: "لوحة التحكم", icon: <FaHome />, active: "dashboard" },
  { id: "2", label: "الاقسام", icon: <FaFolderOpen />, active: "categories" },
  { id: "3", label: " البطاقات", icon: <FaShoppingCart />, active: "Mota" },
  { id: "4", label: "الباقات ", icon: <FaBox />, active: "packages" },
  { id: "5", label: " الدفع", icon: <FaCreditCard />, active: "payment" },
  { id: "6", label: " العملاء", icon: <FaUsers />, active: "customers" },
];

export const StatCard = [
  {
    title: "إجمالي الباقات",
    value: "20",
    icon: <FaBox />,
    className: "text-blue-500",
  },
  {
    title: "إجمالي الباقات",
    value: "20",
    icon: <FaBox />,
    className: "text-blue-500",
  },
  {
    title: "إجمالي الباقات",
    value: "20",
    icon: <FaBox />,
    className: "text-blue-500",
  },
  {
    title: "إجمالي الباقات",
    value: "20",
    icon: <FaBox />,
    className: "text-blue-500",
  },
  {
    title: "إجمالي الباقات",
    value: "20",
    icon: <FaBox />,
    className: "text-blue-500",
  },
  {
    title: "إجمالي الطلبات",
    value: "150",
    icon: <FaShoppingCart />,
    className: "text-red-500",
  },
  {
    title: "إجمالي الإيرادات",
    value: "1050 ر.س",
    icon: <FaSync />,
    className: "text-green-500",
  },
  {
    title: "المدفوعات المعلقة",
    value: "2000 ر.س",
    icon: <FaCreditCard />,
    className: "text-orange-500",
  },
];
export const OrderRow = [
  {
    id: "1",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "2",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "3",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "4",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "5",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "6",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
  {
    id: "7",
    name: "نور السيد",
    pkg: "نظافة",
    price: "120 ر.س",
    status: "ملغاة",
    statusColor: "bg-red-50 text-red-500",
  },
];
