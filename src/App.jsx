import { useState } from "react";


function App() {
  const [showPassword,setShowPassword]=useState(false)
  function ShowHide(){
    setShowPassword(!showPassword);
  }
  return(
    <div>
      <h1>show/hide</h1>
      <input type={showPassword?"text":"password"}/>
      <button onClick={ShowHide}>{showPassword?"hide":"show"}</button>
    </div>
  )
}




export default App;