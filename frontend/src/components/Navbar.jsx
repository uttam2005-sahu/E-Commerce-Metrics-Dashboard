import { Link, NavLink, useNavigate } from "react-router-dom";
import { BarChart3, LogOut, Menu } from "lucide-react";

const mobileLinks = [
  ["/dashboard", "Dashboard"],
  ["/sales", "Sales"],
  ["/products", "Products"],
  ["/customers", "Customers"],
  ["/funnel", "Funnel"],
  ["/marketing", "Marketing"],
  ["/orders", "Orders"],
  ["/prd", "PRD"],
  ["/wireframes", "Wireframes"],
];

export default function Navbar({ user }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("commercepulse-user");
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:pl-80 lg:pr-6">
        <Link to="/dashboard" className="flex items-center gap-3 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal text-white">
            <BarChart3 className="h-5 w-5" />
          </div>
          <span className="font-semibold text-ink">CommercePulse</span>
        </Link>

        <div className="hidden items-center gap-2 overflow-x-auto lg:flex">
          <span className="text-sm font-medium text-muted">Full-stack analytics prototype</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-ink">{user?.name || "Demo User"}</p>
            <p className="text-xs text-muted">{user?.role || "Viewer"}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            title="Log out"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-muted hover:text-ink"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="border-t border-line px-3 py-2 lg:hidden">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-muted">
          <Menu className="h-3.5 w-3.5" />
          Navigation
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {mobileLinks.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-teal text-white" : "bg-slate-100 text-muted"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}
