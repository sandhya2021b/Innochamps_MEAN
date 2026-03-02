import logo from './logo.svg';
import './App.css';
import Child from './components/child';
import { useEffect } from 'react';
import { useState } from 'react';

function App() {
  const names = ['Alice', 'Bob', 'Charlie'];
  const courses = ["ReactJS", "NodeJS", "JavaScript", "HTML", "CSS"];

  function showMessage() {
    alert("Hello from App component!");
  }

  const [count , setCount] = useState(0);

  useEffect(() => {
    console.log("count changes:", count)  
  }, [count]);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Interval running");
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Cleanup interval");
    };
  }, []);

  return (
    /*<div className="App">
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))} 
      </ul>
      <hr />
        {courses.map((course, index) => (
          <p key={index}>{course}</p>
        ))}

        <hr />
        <Child clickMe={showMessage} />
    </div>*/
    <div className="App">
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App;
