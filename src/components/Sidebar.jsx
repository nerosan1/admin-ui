import { NavLink } from "react-router-dom";

const menu = [
  { path: "/", label: "Dashboard" },
  { path: "/users", label: "Users" },
  { path: "/products", label: "Products" },
  { path: "/categories", label: "Categories" },
  { path: "/analytics", label: "Analytics" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md">
      <div className="p-4 text-xl font-bold border-b">
        Admin Panel
      </div>

      <nav className="p-4 space-y-2">
        {menu.map(m => (
          <NavLink
            key={m.path}
            to={m.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-100"
              }`
            }
          >
            {m.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
