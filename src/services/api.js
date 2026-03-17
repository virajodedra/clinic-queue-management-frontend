import axios from "axios";

const api = axios.create({
  baseURL: "https://cmsback.sampaarsh.cloud/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAdminUsers = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/admin/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createAdminUser = async (userData) => {
  const token = localStorage.getItem("token");
  const response = await api.post("/admin/users", userData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createPatientAppointment = async (appointmentData) => {
  const token = localStorage.getItem("token");
  const response = await api.post("/appointments", appointmentData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getMyAppointments = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/appointments/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getMyPrescriptions = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/prescriptions/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getMyReports = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/reports/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getAppointmentById = async (id) => {
  const token = localStorage.getItem("token");
  const response = await api.get(`/appointments/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getQueueByDate = async (date) => {
  const token = localStorage.getItem("token");
  const response = await api.get(`/queue?date=${date}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export default api;
