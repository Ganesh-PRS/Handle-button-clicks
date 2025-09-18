import React, { useState } from "react";
import "./App.css";
function App() {
  // State variable to store the count
  const [count, setCount] = useState(0);
  // Function to handle button click
  const handleClick = () => {
    setCount(count + 1); // Increase count by 1
  };
  return (
    <div className="container">
      <h2>React Button Click Event Example</h2>
      <p>You clicked {count} times</p>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}
export default App;
