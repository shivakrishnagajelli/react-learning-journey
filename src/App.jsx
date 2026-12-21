
import { useState, useEffect } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(previousSeconds => previousSeconds + 1);
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h1>React Timer</h1>
      <h2>{seconds} seconds</h2>
    </div>
  );
}

export default App;
