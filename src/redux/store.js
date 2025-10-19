import {
  legacy_createStore,
  compose,
  combineReducers,
  applyMiddleware,
} from "redux";
import { counterReducer } from "./counter/counter.reducer";
import { todoReducer } from "./todo/todo.reducer";
import { feedsReducer } from "./feeds/feeds.reducer";
import { postsReducer } from "./posts/posts.reducer";

const rootReducer = combineReducers({
  counterManager: counterReducer,
  todoManager: todoReducer,
  feedsManager: feedsReducer,
  postsManager: postsReducer,
});

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const logger = (state) => (next) => (action) => {
  return next(action);
};

// export const store = legacy_createStore(rootReducer, composeEnhancer());
export const store = legacy_createStore(
  rootReducer,
  composeEnhancer(applyMiddleware(logger))
);
