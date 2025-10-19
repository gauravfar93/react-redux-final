import {
  POSTS_GET_ERROR,
  POSTS_GET_LOADING,
  POSTS_GET_SUCCESS,
} from "./posts.actionTypes";
import { getPostsAPI } from "./posts.api";

export const postsData = async (dispatch) => {
  dispatch({ type: POSTS_GET_LOADING });
  try {
    let data = await getPostsAPI();
    dispatch({ type: POSTS_GET_SUCCESS, payload: data });
  } catch (err) {
    dispatch({ type: POSTS_GET_ERROR });
  }
};
