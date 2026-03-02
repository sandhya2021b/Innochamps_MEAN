import { useState } from "react";

function Input() {
  const [inputValue, setInputValue] = useState("");
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState("");

    return (
    <div>
        <h2>Input Component</h2>
        <input type="text"  value={inputValue}  onChange={(e) => setInputValue(e.target.value)}/>
        <input type="number" value={age}  onChange={(e) => setAge(e.target.value)}/>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    </div>
  )
}   

export default Input;