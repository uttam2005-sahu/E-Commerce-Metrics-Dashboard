import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getStoredUser } from "../utils/formatters";

export default function DashboardLayout() {
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Sidebar />
      <Navbar user={user} />
      <main className="lg:pl-72">
        <Outlet />
      </main>
    </div>
  );
}
