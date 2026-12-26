import * as api from "../api/index.js";

export const getPosts = () => async (dispatch) => {
  dispatch({ type: "FETCH_START" });
  try {
    const { data } = await api.fetchPosts();
    dispatch({ type: "FETCH_ALL", payload: data });
  } catch (error) {
    console.error("Error fetching posts:", error);
    dispatch({ type: "FETCH_ERROR", payload: error.message });
  }
};

export const createPost = (post) => async (dispatch) => {
  try {
    const { data } = await api.createPost(post);
    dispatch({ type: "CREATE", payload: data });
    return data;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};
