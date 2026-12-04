import api, { API_BASE_URL } from "./api";

// ========================= USER =========================

export const registerUser = async (userData) => {
  const response = await api.post("/users/register", userData);
  return response.data;
};

export const loginUser = async (loginData) => {
  const response = await api.post("/users/login", loginData);
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

// ========================= PLAYER PROFILE =========================

export const getAllPlayerProfiles = async () => {
  const response = await api.get("/player-profiles");
  return response.data;
};

export const getPlayerProfileById = async (id) => {
  const response = await api.get(`/player-profiles/${id}`);
  return response.data;
};

export const getPlayerProfileByUserId = async (userId) => {
  const response = await api.get(`/player-profiles/user/${userId}`);
  return response.data;
};

export const createPlayerProfile = async (profileData) => {
  const response = await api.post("/player-profiles", profileData);
  return response.data;
};

export const createPlayerProfileWithImage = async (formData) => {
  const response = await api.post(
    "/player-profiles/with-image",
    formData,
    {
      headers: {
        // Do not set this manually. The browser adds the multipart boundary.
        "Content-Type": undefined,
      },
    }
  );

  return response.data;
};

export const updatePlayerProfile = async (id, profileData) => {
  const response = await api.put(`/player-profiles/${id}`, profileData);
  return response.data;
};

export const updatePlayerProfileWithImage = async (id, formData) => {
  const response = await api.put(
    `/player-profiles/${id}/with-image`,
    formData,
    {
      headers: {
        // Do not set this manually. The browser adds the multipart boundary.
        "Content-Type": undefined,
      },
    }
  );

  return response.data;
};

export const deletePlayerProfile = async (id) => {
  const response = await api.delete(`/player-profiles/${id}`);
  return response.data;
};



// ========================= FIRST AID MANAGEMENT =========================




 // ========================= FIRST AID MANAGEMENT =========================

// POST: Create a first-aid application
export const createFirstAidApplication = async (formData) => {

  const response = await fetch(`${API_BASE_URL}/first-aid/applications`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "First aid application failed");
    error.response = { data, status: response.status };
    throw error;
  }

  return data;
};

// GET: Fetch all first-aid applications from backend
export const getAllFirstAidApplications = async () => {

  const response = await api.get("/first-aid/applications");

  return response.data;
};




};



