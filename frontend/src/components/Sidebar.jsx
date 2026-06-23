import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Boxes,
  FileText,
  Home,
  LineChart,
  Megaphone,
  Route,
  ScrollText,
  ShoppingBag,
  Users,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/sales", label: "Sales", icon: LineChart },
  { to: "/products", label: "Products", icon: Boxes },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/funnel", label: "Funnel", icon: Route },
  { to: "/marketing", label: "Marketing", icon: Megaphone },
  { to: "/orders", label: "Orders", icon: ShoppingBag },
  { to: "/prd", label: "PRD", icon: FileText },
  { to: "/wireframes", label: "Wireframes", icon: ScrollText },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-line bg-panel lg:block">
      <div className="flex h-16 items-center gap-3 border-b border-line px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal text-white">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-base font-semibold text-ink">CommercePulse</p>
          <p className="text-xs text-muted">Metrics dashboard</p>
        </div>
      </div>
      <nav className="space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-teal text-white" : "text-muted hover:bg-slate-100 hover:text-ink"
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
