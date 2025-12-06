// JokeComponent.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJoke } from "./jokeActions";

export default function JokeComponent() {
  const dispatch = useDispatch();
  const { joke, loading, error } = useSelector((state) => state);

  return (
    <div>
      <button onClick={() => dispatch(fetchJoke())}>
        Get Random Joke
      </button>

      {loading && <p>Loading joke...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {joke && (
        <p>
          <b>{joke.setup}</b> — {joke.punchline}
        </p>
      )}
    </div>
  );
}
