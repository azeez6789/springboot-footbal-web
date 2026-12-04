import api from "./api";

export const createMedicalReport = async (formData) => {
  const response = await api.post(
    "/medical-reports",
    formData
  );

  return response.data;
};