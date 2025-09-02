import React, { useState } from "react";

const RandomQuote: React.FC = () => {
  const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
  ];

  const [quote, setQuote] = useState<string>(quotes[0]);

  const handleNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ 
      border: "1px solid #ccc", 
      borderRadius: "12px", 
      padding: "20px", 
      maxWidth: "400px", 
      margin: "20px auto", 
      textAlign: "center", 
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)" 
    }}>
      <h3 style={{ color: "#333" }}>💡 Câu nói truyền cảm hứng hôm nay:</h3>
      <p style={{ fontStyle: "italic", color: "#0070f3" }}>{quote}</p>
      <button 
        onClick={handleNewQuote} 
        style={{
          backgroundColor: "#0070f3",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
};

export default RandomQuote;
