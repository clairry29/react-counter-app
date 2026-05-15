import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f4f6ff",
        paddingTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "400px",
          margin: "auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ color: "#4b4bff" }}>
          React Counter App
        </h1>

        <h2 style={{ color: "#333" }}>
          Counter: {count}
        </h2>

        {/* Buttons */}
        <button
          onClick={() => setCount(count + 1)}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Increase
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            backgroundColor: "#ff9800",
            color: "white",
            border: "none",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Decrease
        </button>

        <button
          onClick={() => setCount(0)}
          style={{
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Reset
        </button>

        {/* Conditional Rendering */}
        {count >= 5 && (
          <h3 style={{ color: "green", marginTop: "20px" }}>
            Goal Reached!
          </h3>
        )}

        <hr style={{ margin: "25px 0" }} />

        {/* Input Field */}
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            padding: "10px",
            width: "90%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        {/* Live Display */}
        <p
          style={{
            marginTop: "15px",
            color: "#555",
            fontWeight: "bold",
          }}
        >
          Your Message: {message}
        </p>
      </div>
    </div>
  );
}

export default App;