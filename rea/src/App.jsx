import React, { useState } from "react";
import "./App.css";

function App() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    let d = parseFloat(distance);
    let t = parseFloat(time);
    let s = parseFloat(speed);

    if (!distance && time && speed) {
      // Calculate Distance
      setResult(`Distance = ${s * t}`);
    } else if (distance && !time && speed) {
      // Calculate Time
      if (s === 0) {
        setResult("Speed cannot be zero.");
        return;
      }
      setResult(`Time = ${d / s}`);
    } else if (distance && time && !speed) {
      // Calculate Speed
      if (t === 0) {
        setResult("Time cannot be zero.");
        return;
      }
      setResult(`Speed = ${d / t}`);
    } else {
      setResult("Please fill exactly two fields.");
    }
  };

  const handleInput = (setter) => (e) => {
    setter(e.target.value);
    setResult("");
  };

  return (
    <div className="App">
      <h2>Speed Calculator</h2>
      <div>
        <label>
          Distance:
          <input
            type="number"
            value={distance}
            onChange={handleInput(setDistance)}
            placeholder="Enter distance"
          />
        </label>
      </div>
      <div>
        <label>
          Time:
          <input
            type="number"
            value={time}
            onChange={handleInput(setTime)}
            placeholder="Enter time"
          />
        </label>
      </div>
      <div>
        <label>
          Speed:
          <input
            type="number"
            value={speed}
            onChange={handleInput(setSpeed)}
            placeholder="Enter speed"
          />
        </label>
      </div>
      <button onClick={handleCalculate}>Calculate</button>
      <div style={{ marginTop: "1em", fontWeight: "bold" }}>{result}</div>
    </div>
  );
}

export default App;