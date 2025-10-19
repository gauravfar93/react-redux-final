import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodos, getTodos } from "../redux/todo/todo.actions";

const Todo = () => {
  const todos = useSelector((store) => store.todoManager.todos);
  const dispatch = useDispatch();
  useEffect(() => {
    // dispatch(getTodos());
    getTodos(dispatch);
  }, []);
  return (
    <div>
      <h4>Todo</h4>
      {todos.map((todo, index) => (
        <div key={index}>
          <h4>{todo.value}</h4>
          <button onClick={() => dispatch(deleteTodos(todo))}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Todo;
