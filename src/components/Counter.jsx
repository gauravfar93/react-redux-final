import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  counterDecrement,
  counterIncrement,
} from "../redux/counter/counter.actions";

const Counter = () => {
  const count = useSelector((store) => store.counterManager.count);
  const dispatch = useDispatch();
  return (
    <div>
      <h4>Counter</h4>
      <button onClick={() => dispatch(counterIncrement())}>+</button>
      <h4>{count}</h4>
      <button onClick={() => dispatch(counterDecrement())}>-</button>
    </div>
  );
};

export default Counter;
