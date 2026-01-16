// jokeActions.js

export const fetchJoke = () => {
  return async (dispatch) => {
    dispatch({ type: "JOKE_REQUEST" });

    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();

      dispatch({
        type: "JOKE_SUCCESS",
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: "JOKE_FAILURE",
        error: error.message,
      });
    }
  };
};
