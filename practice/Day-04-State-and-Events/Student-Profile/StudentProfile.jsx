import { useState } from "react";


function App() {
  const [name, setName] = useState("Shiva");
  const [age, setAge] = useState(21);
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  function UpdateInfo(){
    setAge(Number(newAge));
    setName(newName);
  }
  return(
    <div>
      <h1>Student Profile</h1>
      <input type="text" value={newName} onChange={(event)=>setNewName(event.target.value)} />
      <br />
      <input type="number" value={newAge} onChange={(event)=>setNewAge(event.target.value)} />
      <br />
      <button onClick={UpdateInfo}>update </button>
      <p>Name :{name}</p>
      <p>Age :{age}</p>
    </div>
  )
}




export default App;