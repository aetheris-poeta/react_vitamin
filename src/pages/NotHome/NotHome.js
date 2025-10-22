import { useState, useEffect } from "react";

const NotHome = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  // useEffect runs after every render when 'count' changes
  useEffect(() => {
    if (count < 0) {
      setCount(0); // reset counter if it goes below 0
    }
    if (count > 5) {
      setMessage("You passed 5!");
    } else {
      setMessage(""); // clear message if count is 5 or below
    }
  }, [count]); // dependency array: runs whenever 'count' changes

  return (
    <div>
      <h1>NotHome Page</h1>
      <p>Counter: {count}</p>
      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrease</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default NotHome;
