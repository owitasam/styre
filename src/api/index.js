import axios from "axios";

const API_URL = "http://localhost:5000/posts";

export const fetchPosts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

export const createPost = async (post) => {
  try {
    const response = await axios.post(API_URL, post);
    return response;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};
