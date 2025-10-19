import {
  FEEDS_GET_ERROR,
  FEEDS_GET_LOADING,
  FEEDS_GET_SUCCESS,
} from "./feeds.actionTypes";

let initialState = {
  loading: false,
  error: false,
  data: [],
};

export const feedsReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case FEEDS_GET_SUCCESS: {
      return {
        ...state,
        loading: false,
        data: payload,
      };
    }
    case FEEDS_GET_LOADING: {
      return {
        ...state,
        loading: true,
      };
    }
    case FEEDS_GET_ERROR: {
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
