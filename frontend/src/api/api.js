import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://e-commerce-metrics-dashboard.onrender.com",
});

export const authApi = {
  login: (payload) => api.post("/auth/login", payload),
  demoUsers: () => api.get("/auth/demo-users"),
};

export const dashboardApi = {
  overview: () => api.get("/dashboard/overview"),
  insights: () => api.get("/analytics/insights"),
};

export const salesApi = {
  analytics: () => api.get("/sales/analytics"),
};

export const productApi = {
  analytics: () => api.get("/products/analytics"),
};

export const customerApi = {
  analytics: () => api.get("/customers/analytics"),
};

export const funnelApi = {
  analytics: () => api.get("/funnel/analytics"),
};

export const marketingApi = {
  analytics: () => api.get("/marketing/analytics"),
};

export const orderApi = {
  list: (params = {}) => api.get("/orders", { params }),
};

export default api;
