const initialState = {
  theme: "dark",
};

export const themeReducer = (state = initialState, { type }) => {
  switch (type) {
    case TOGGLE_THEME: {
      return {
        ...state,
        theme: state.theme === "dark" ? "light" : "dark",
      };
    }
    default: {
      return state;
    }
  }
};
