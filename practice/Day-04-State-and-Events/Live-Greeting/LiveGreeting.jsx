
import { useState } from "react";

function LiveGreeting() {
  const [name, setName] = useState("");

  return (
    <div>
      <h1>Live Greeting App</h1>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <h2>
        {name === "" ? "Please enter your name" : `Hello, ${name}!`}
      </h2>
    </div>
  );
}

export default LiveGreeting;
