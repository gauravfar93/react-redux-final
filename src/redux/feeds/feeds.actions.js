import {
  FEEDS_GET_ERROR,
  FEEDS_GET_LOADING,
  FEEDS_GET_SUCCESS,
} from "./feeds.actionTypes";
import { getFeedsAPI } from "./feeds.api";

export const feedsData = async (dispatch) => {
  dispatch({ type: FEEDS_GET_LOADING });
  try {
    let data = await getFeedsAPI();
    dispatch({ type: FEEDS_GET_SUCCESS, payload: data });
  } catch (err) {
    dispatch({ type: FEEDS_GET_ERROR });
  }
};
