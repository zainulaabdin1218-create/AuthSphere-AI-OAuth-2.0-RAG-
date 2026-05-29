import api from "../api/axios"

export const searchDocuments = async (query) => {

  const response = await api.get(
    `/search?query=${query}`
  )

  return response.data
}