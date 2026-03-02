import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Login from './components/login';
import Input from './components/input';

function App() {
 const [count, setCount] = useState(0);
 const [text, setText] = useState("Initial Text");

  function sub(){
    if(count>0){
      setCount(count - 1);
    }
  }

  function sayHello() {
    alert("Hello, welcome to React!");
  }

  return (
    <div>
      <button onClick={sayHello}>Click Me</button>

      <button onClick={() => alert("Hello, welcome to React!")}>Click Me Too</button>

      {/*-----------------------------------*/
      <div>
        <h1>Counter app</h1>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={sub}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      /*-----------------------------------*/}

      <div>
        <h1>Change Text</h1>
        <h2>{text}</h2>
        <button onClick={() => setText("Hello, React!")}>Change Text</button>
        <button onClick={() => setText("Initial Text")}>Reset Text</button>
      </div>
    </div>
  );
}

export default App;
