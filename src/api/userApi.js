import axiosClient from "./axiosClient";

export const userApi = {
  getUsers: (page = 1, size = 10, role) => {
    let url = `/admin/users?page=${page}&size=${size}`;
    if (role) url += `&role=${role}`;
    return axiosClient.get(url);
  },

  assignRole: (id, role) =>
    axiosClient.put(`/admin/users/${id}/role`, { role }),

  deleteUser: (id) =>
    axiosClient.delete(`/admin/users/${id}`)
};
