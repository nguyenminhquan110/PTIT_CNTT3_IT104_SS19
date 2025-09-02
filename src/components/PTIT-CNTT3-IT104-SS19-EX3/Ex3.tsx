import React, { useState, useRef, useEffect } from "react";

export default function Ex3() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>Bài tập 3</h1>
      <h2>Component Render Counter</h2>
      <div>
        <label htmlFor="input">Input: </label>
        <input
          id="input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  );
}
