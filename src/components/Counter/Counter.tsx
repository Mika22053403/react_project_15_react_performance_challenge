import React from "react";
import "./Counter.css";

interface Props {
  count: number;
  increment: () => void;
}

function Counter({ count, increment }: Props) {
  console.log("Counter Render");

  return (
    <div className="card">
      <h2>Counter</h2>

      <h1>{count}</h1>

      <button onClick={increment} aria-label="Increment Counter">
        Increment
      </button>
    </div>
  );
}

export default React.memo(Counter);
