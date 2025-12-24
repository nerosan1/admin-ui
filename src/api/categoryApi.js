import axios from "./axiosClient";

/* ===== PUBLIC ===== */
export const categoryApi = {
  getAll: () => axios.get("/categories"),

  getBySlug: (slug) => axios.get(`/categories/${slug}`),

  getProductsBySlug: (slug) =>
    axios.get(`/categories/${slug}/products`),

  /* ===== ADMIN ===== */
  create: (data) => axios.post("/admin/categories", data),

  update: (id, data) => axios.put(`/admin/categories/${id}`, data),

  remove: (id) => axios.delete(`/admin/categories/${id}`)
};
