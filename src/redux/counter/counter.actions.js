import { COUNTER_INC, COUNTER_DEC } from "./counter.actionTypes";

export const counterIncrement = (payload = 1) => ({
  type: COUNTER_INC,
  payload,
});

export const counterDecrement = (payload = 1) => ({
  type: COUNTER_DEC,
  payload,
});
