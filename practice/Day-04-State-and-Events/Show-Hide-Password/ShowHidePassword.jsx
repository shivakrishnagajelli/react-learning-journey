import { useState } from "react";

function App() {
  const [showPassword, setShowPassword] = useState(false);

  function ShowHide() {
    setShowPassword(!showPassword);
  }

  return (
    <div>
      <h1>Show/Hide Password</h1>
      <input type={showPassword ? "text" : "password"} />
      <button onClick={ShowHide}>
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default App;