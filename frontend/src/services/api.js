const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = data?.message || "Request failed";
    throw new Error(message);
  }

  return data;
};

export const registerUser = (userData) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const loginUser = (credentials) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const getAllWorkshops = () => request("/workshops");

export const getWorkshopById = (id) => request(`/workshops/${id}`);

export const createWorkshop = (workshopData) =>
  request("/workshops", {
    method: "POST",
    body: JSON.stringify(workshopData),
  });

export const updateWorkshop = (id, workshopData) =>
  request(`/workshops/${id}`, {
    method: "PUT",
    body: JSON.stringify(workshopData),
  });

export const deleteWorkshop = (id) =>
  request(`/workshops/${id}`, {
    method: "DELETE",
  });

export const registerForWorkshop = (id) =>
  request(`/workshops/${id}/register`, {
    method: "POST",
  });

export const getMyRegisteredWorkshops = () => request("/workshops/me/registered");
