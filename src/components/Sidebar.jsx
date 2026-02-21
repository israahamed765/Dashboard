import {
  FaTachometerAlt,
  FaBoxes,
  FaClipboardList,
  FaMoneyBillWave,
  FaUsers,
  FaLayerGroup,
} from "react-icons/fa";
import { Link } from "react-router-dom";
function Sidebar() {
  const items = [
    {
      icon: <FaTachometerAlt />,
      href: "#",
      title: "لوحةالتحكم",
    },
    {
      icon: <FaBoxes />,
      href: "#",
      title: " الاقسام",
    },
    {
      icon: <FaClipboardList />,
      href: "#",
      title: " الباقات",
    },
    { icon: <FaMoneyBillWave />, href: "#", title: "الطلبات " },
    { icon: <FaUsers />, href: "#", title: " الدفع" },
    { icon: <FaLayerGroup />, href: "#", title: " العملاء" },
  ];
  return (
    <div>
      <nav className="flex gap-2 absolute left-0 top-4" dir="ltr">
        <p className="text-red-500">
          {" "}
          <FaLayerGroup />{" "}
        </p>
        <p className="text-gray-500">|</p>
        <p>^ Admin</p> <FaLayerGroup />
      </nav>
      <div className=" relative min-h-screen mt-24 pt-24 w-56 h-full ">
        <nav className="flex flex-col gap-8 mr-5">
          {items.map((Sidebar, index) => {
            return (
              <aside
                className="flex px-5 py-2 w-[90%] rounded-lg justify-center gap-5 bg-[#c64b44]"
                key={index}
              >
                <Link>{Sidebar.icon}</Link>
                <Link>{Sidebar.title}</Link>
              </aside>
            );
          })}
        </nav>
      </div>{" "}
    </div>
  );
}
export default Sidebar;
