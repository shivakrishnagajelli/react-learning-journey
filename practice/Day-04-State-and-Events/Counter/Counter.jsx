
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function Increment() {
    setCount(count => count + 1);
  }

  function Decrement() {
    setCount(count => count - 1);
  }

  function Reset() {
    setCount(0);
  }

  return (
    <div>
      <h1>Counter</h1>

      <button onClick={Increment}>Add</button>
      <button onClick={Decrement}>Remove</button>
      <button onClick={Reset}>Reset</button>

      <p>{count}</p>
    </div>
  );
}

export default Counter;
