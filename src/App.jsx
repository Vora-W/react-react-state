import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Greeting Message");
  const handleMessage = (message) => {
    setMessage(message);
  };
  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="buttons">
        <button onClick={() => handleMessage("สวัสดี!")}>สวัสดี!</button>
        <button onClick={() => handleMessage("Hi!")}>Hi!</button>
        <button onClick={() => handleMessage("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
