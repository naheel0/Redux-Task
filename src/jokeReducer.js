// jokeReducer.js

const initialState = {
  loading: false,
  joke: null,
  error: null,
};

export const jokeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "JOKE_REQUEST":
      return { ...state, loading: true, error: null };

    case "JOKE_SUCCESS":
      return { ...state, loading: false, joke: action.payload };

    case "JOKE_FAILURE":
      return { ...state, loading: false, error: action.error };

    default:
      return state;
  }
};
