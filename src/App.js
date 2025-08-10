import { useState } from 'react';
import './App.css';

// Custom throttle function without subtraction


function App() {
  const [clickCount, setClickCount] = useState(0);
  function throttle(func, delay) {
  let isLocked = true; // Tracks if the function is currently locked

  return function (...args) {
    if (!isLocked) 
      return;

    func(...args);
    isLocked=false

      // Unlock after the delay
      setTimeout(() => {
        isLocked =true;
      }, delay);
    
    // If locked, ignore the call
  };
}

  // Throttled function: updates clickCount at most once every 1000ms
  const throttledClick =()=>{
    console.log("button")
  }

  return (
    <>
      <button onClick={()=>throttle(throttledClick,500)}>Click me fast!</button>
      <div>Click count: {clickCount}</div>
    </>
  );
}

export default App;