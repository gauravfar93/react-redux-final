import axios from "axios";

export const getTodosAPI = async () => {
  const response = await axios.get("http://localhost:8080/todos");
  return response.data;
};
