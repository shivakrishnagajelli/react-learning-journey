import { useState } from "react";


function App() {
  const [name,setName]=useState("");
  const [submitedName,setSubmitedName]=useState("");
  const [error,setError]=useState("");
  function  handleSubmit(event){
    event.preventDefault();
    if(submitedName.trim()===""){
      setError("please enter name !")
      setName("");
    }else{
      setError("");
      setName(submitedName);
      setSubmitedName("");
    }
    
  }
  return(
    <div>
      <h1>Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={submitedName} onChange={(event)=>setSubmitedName(event.target.value)}/>
        <br />
        <button type="submit" >submit</button>
      </form>
      <h1>{name}</h1>
      <h1>{error}</h1>
    </div>
  )
  
}




export default App;