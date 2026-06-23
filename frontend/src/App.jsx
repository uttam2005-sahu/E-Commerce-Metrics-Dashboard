import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import MainDashboard from "./pages/MainDashboard";
import SalesAnalyticsPage from "./pages/SalesAnalyticsPage";
import ProductAnalyticsPage from "./pages/ProductAnalyticsPage";
import CustomerAnalyticsPage from "./pages/CustomerAnalyticsPage";
import FunnelAnalyticsPage from "./pages/FunnelAnalyticsPage";
import MarketingAnalyticsPage from "./pages/MarketingAnalyticsPage";
import OrdersPage from "./pages/OrdersPage";
import PRDPage from "./pages/PRDPage";
import WireframesPage from "./pages/WireframesPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<MainDashboard />} />
        <Route path="/sales" element={<SalesAnalyticsPage />} />
        <Route path="/products" element={<ProductAnalyticsPage />} />
        <Route path="/customers" element={<CustomerAnalyticsPage />} />
        <Route path="/funnel" element={<FunnelAnalyticsPage />} />
        <Route path="/marketing" element={<MarketingAnalyticsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/prd" element={<PRDPage />} />
        <Route path="/wireframes" element={<WireframesPage />} />
      </Route>
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
