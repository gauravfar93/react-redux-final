import {
  POSTS_GET_ERROR,
  POSTS_GET_LOADING,
  POSTS_GET_SUCCESS,
} from "./posts.actionTypes";

let initialState = {
  loading: false,
  error: false,
  data: [],
};

export const postsReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case POSTS_GET_SUCCESS: {
      return {
        ...state,
        loading: false,
        error: false,
        data: payload,
      };
    }
    case POSTS_GET_LOADING: {
      return {
        ...state,
        loading: true,
      };
    }
    case POSTS_GET_ERROR: {
      return {
        ...state,
        loading: false,
        error: true,
      };
    }
    default: {
      return state;
    }
  }
};
