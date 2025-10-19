import axios from "axios";

export const getPostsAPI = async () => {
  let response = await axios.get(`http://localhost:8080/posts`);
  return response.data;
};
