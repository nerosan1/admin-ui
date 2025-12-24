import axiosClient from "./axiosClient";

export const productApi = {
  create: (data) => axiosClient.post("/admin/products", data),
  
  getProducts: () => axiosClient.get("/products"),

  update: (id, data) => axiosClient.put(`/admin/products/${id}`, data),

  applyDiscount: (id, discountPercent) =>
    axiosClient.post(`/admin/products/${id}/discount`, {
      discountPercent,
    }),

  deactivate: (id) => axiosClient.delete(`/admin/products/${id}`),
};
