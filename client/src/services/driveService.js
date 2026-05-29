import api from "../api/axios"

export const getDriveFiles = async () => {

  const response = await api.get("/drive/files")

  return response.data
}