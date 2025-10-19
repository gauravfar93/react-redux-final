import { TODOS_GET, TODOS_ADD, TODOS_DELETE } from "../todo/todo.actionTypes";
import { getTodosAPI } from "./todo.api";

export const getTodos = async (dispatch) => {
  {
    let data = await getTodosAPI(); // API call
    dispatch({
      type: TODOS_GET,
      payload: data,
    });
  }
};

export const addTodos = (payload) => ({
  type: TODOS_ADD,
  payload,
});

export const deleteTodos = (payload) => ({
  type: TODOS_DELETE,
  payload,
});
