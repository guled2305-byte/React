import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount((previousCount) => previousCount + 1);
  }

  function decreaseCount() {
    setCount((previousCount) => previousCount - 1);
  }

  function resetCount() {
    setCount(0);
  }

  return (
    <section>
      <h2>Counter</h2>

      <p>Count: {count}</p>

      <button onClick={increaseCount}>Increase</button>

      <button onClick={decreaseCount}>Decrease</button>

      <button onClick={resetCount}>Reset</button>
    </section>
  );
}

export default Counter;
