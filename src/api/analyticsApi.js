import axiosClient from "./axiosClient";

export const analyticsApi = {
  stats: () =>
    axiosClient.get("/analytics/stats"),

  report: (page = 1, size = 10) =>
    axiosClient.get(`/analytics/report?page=${page}&size=${size}`),

  reportByStatus: (status) =>
    axiosClient.get(`/analytics/report/status/${status}`),

  insights: () =>
    axiosClient.get("/analytics/insights")
};
