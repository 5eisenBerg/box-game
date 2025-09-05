import React, { useState } from "react";
import "./App.css";

export default function BallGame() {
  const [initial, setInitial] = useState("");
  const [boxes, setBoxes] = useState([0, 0, 0, 0]); // Always 4 boxes

  const colors = ["violet", "orange", "green", "red"];
  const labels = ["A", "B", "C", "D"];

  // Initialize boxes
  const initializeBoxes = () => {
    const n = parseInt(initial, 10);
    if (isNaN(n) || n <= 0) {
      alert("Please enter a valid positive number");
      return;
    }
    const newBoxes = [];
    for (let i = 0; i < 4; i++) {
      newBoxes.push(n * Math.pow(2, i));
    }
    setBoxes(newBoxes);
  };

  // Choice 1: double each box
  const choice1 = () => {
    setBoxes(boxes.map((b) => b * 2));
  };

  // Choice 2: consecutive boxes emptied into last box
  const choice2 = () => {
    const newBoxes = [...boxes];
    const sum = newBoxes[0] + newBoxes[1] + newBoxes[2];
    newBoxes[0] = 0;
    newBoxes[1] = 0;
    newBoxes[2] = 0;
    newBoxes[3] += sum;
    setBoxes(newBoxes);
  };

  // Choice 3: odd boxes → even boxes
  const choice3 = () => {
    const newBoxes = [...boxes];
    newBoxes[1] += newBoxes[0]; // A → B
    newBoxes[3] += newBoxes[2]; // C → D
    newBoxes[0] = 0;
    newBoxes[2] = 0;
    setBoxes(newBoxes);
  };

  return (
    <div className="container">
      <h2>Ball Boxes Game</h2>

      <div className="input-section">
        <label>Enter Initial Number of Balls:</label>
        <input
          type="number"
          value={initial}
          onChange={(e) => setInitial(e.target.value)}
          placeholder="Enter a positive number"
        />
        <button onClick={initializeBoxes}>Initialize Boxes</button>
      </div>

      <div className="boxes">
        {boxes.map((count, index) => (
          <div key={index} className="box">
            <h3>Box {labels[index]}</h3>
            <div
              className="balls"
              style={{
                backgroundColor: colors[index],
                color: colors[index] === "white" ? "black" : "white",
              }}
            >
              {count}
            </div>
          </div>
        ))}
      </div>

      <div className="choices">
        <button onClick={choice1}>Choice 1: Double each box</button>
        <button onClick={choice2}>Choice 2: Consecutive to last box</button>
        <button onClick={choice3}>Choice 3: Odd → Even boxes</button>
      </div>
    </div>
  );
}
