import { COUNTER_INC, COUNTER_DEC } from "./counter.actionTypes";

let initialState = {
  count: 0,
};

export const counterReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case COUNTER_INC: {
      return {
        ...state, // purani state copy karlo
        count: state.count + payload, // naya count set karo
      };
    }

    case COUNTER_DEC: {
      return {
        ...state,
        count: state.count - payload,
      };
    }

    default: {
      return state;
    }
  }
};
