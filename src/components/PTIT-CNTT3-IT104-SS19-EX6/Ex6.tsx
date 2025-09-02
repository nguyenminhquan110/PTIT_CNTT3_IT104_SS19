import React, { useState, useEffect } from "react";

const KeyTracker: React.FC = () => {
  const [lastKey, setLastKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setLastKey(event.key.toUpperCase());
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>⌨️ Phím bạn vừa nhấn:</h2>
      <div
        style={{
          border: "2px dashed #555",
          borderRadius: "12px",
          padding: "20px 40px",
          fontSize: "32px",
          fontWeight: "bold",
          backgroundColor: "#f9f9f9",
        }}
      >
        {lastKey ? `[ ${lastKey} ]` : "Chưa nhấn phím nào"}
      </div>
    </div>
  );
};

export default KeyTracker;
