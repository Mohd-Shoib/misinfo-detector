import { useState } from "react";
import "./styles.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="app">
      <h1>Misinformation Detector</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text here..."
      />
      <button onClick={handlePredict}>Check</button>

      {result && (
        <div className="result">
          <h3>Prediction: {result.prediction}</h3>
          <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>
          <h4>Explanation:</h4>
          <ul>
            {result.explanation.map((item, idx) => (
              <li key={idx}>{item.word} ({(item.importance * 100).toFixed(2)}%)</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
