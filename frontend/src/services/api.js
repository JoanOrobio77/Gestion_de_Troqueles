import axios from "axios";

const STORAGE_TOKEN = "token";

const baseURL =
  import.meta.env.VITE_API_URL != null && import.meta.env.VITE_API_URL !== ""
    ? `${String(import.meta.env.VITE_API_URL).replace(/\/$/, "")}/api`
    : "http://localhost:4000/api";

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_TOKEN);
      localStorage.removeItem("user");
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }
    return Promise.reject(error);
  }
);

// --- Troqueles
export const troquelesApi = {
  getList: () => api.get("/troqueles"),
  getById: (id) => api.get(`/troqueles/${id}`),
  create: (data) => api.post("/troqueles", data),
  update: (id, data) => api.put(`/troqueles/${id}`, data),
  remove: (id) => api.delete(`/troqueles/${id}`),
};

// --- Materiales
export const materialesApi = {
  getList: () => api.get("/materiales"),
  getById: (id) => api.get(`/materiales/${id}`),
  create: (data) => api.post("/materiales", data),
  update: (id, data) => api.put(`/materiales/${id}`, data),
  remove: (id) => api.delete(`/materiales/${id}`),
};

// --- Máquinas
export const maquinasApi = {
  getList: () => api.get("/maquinas"),
  getById: (id) => api.get(`/maquinas/${id}`),
  create: (data) => api.post("/maquinas", data),
  update: (id, data) => api.put(`/maquinas/${id}`, data),
  remove: (id) => api.delete(`/maquinas/${id}`),
};

// --- Actividades (actividad)
export const actividadesApi = {
  getList: () => api.get("/actividades"),
  getById: (id) => api.get(`/actividades/${id}`),
  create: (data) => api.post("/actividades", data),
  update: (id, data) => api.put(`/actividades/${id}`, data),
  remove: (id) => api.delete(`/actividades/${id}`),
};

// --- Consumos
export const consumosApi = {
  getList: () => api.get("/consumos"),
  getById: (id) => api.get(`/consumos/${id}`),
  create: (data) => api.post("/consumos", data),
  update: (id, data) => api.put(`/consumos/${id}`, data),
  remove: (id) => api.delete(`/consumos/${id}`),
};

export default api;
