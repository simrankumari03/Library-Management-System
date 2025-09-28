import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Books", path: "/admin/books" },
    { name: "Students", path: "/admin/students" },
    { name: "Transactions", path: "/admin/transactions" },
    { name: "Reports", path: "/admin/reports" },
  ];

  return (
    <div className="w-64 bg-white shadow-md h-full flex flex-col">
      <div className="p-6 font-bold text-xl border-b">Library Admin</div>
      <nav className="flex-1 p-4 flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded hover:bg-blue-100 transition ${
                isActive ? "bg-blue-200 font-semibold" : ""
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
