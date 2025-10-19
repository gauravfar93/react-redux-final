import { TODOS_GET, TODOS_ADD, TODOS_DELETE } from "./todo.actionTypes";

let initialState = {
  todos: [],
};

export const todoReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case TODOS_GET: {
      return {
        ...state,
        todos: payload,
      };
    }

    case TODOS_ADD: {
      return {
        ...state,
        todos: [...state.todos, payload],
      };
    }

    case TODOS_DELETE: {
      return {
        ...state,
        todos: state.todos.filter((todo) => todo !== payload),
      };
    }

    default: {
      return state;
    }
  }
};
