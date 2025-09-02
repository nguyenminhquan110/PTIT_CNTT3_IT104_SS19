import React, { useRef } from "react";

const ScrollToSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToContent = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      {/* Header + button */}
      <div
        style={{
          backgroundColor: "#0070f3",
          color: "white",
          textAlign: "center",
          padding: "40px 20px",
        }}
      >
        <h1>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={scrollToContent}
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            backgroundColor: "white",
            color: "#0070f3",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      {/* Nội dung giả lập để tạo khoảng cách */}
      <div style={{ height: "800px", padding: "20px", color: "#555" }}>
        Đây là nội dung giả lập để tạo khoảng cách cho trang...
        <br />
        Bạn có thể thêm nhiều đoạn văn bản khác để tăng chiều dài.
        <br />
        Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.
      </div>

      {/* Phần mục tiêu */}
      <div
        ref={sectionRef}
        style={{
          padding: "60px 20px",
          backgroundColor: "#f5f5f5",
          textAlign: "center",
          borderTop: "2px solid #ccc",
        }}
      >
        <h2>📍 Đây là phần nội dung mục tiêu</h2>
        <p>Trang đã tự động cuộn đến đây khi bạn bấm nút ở trên.</p>
      </div>
    </div>
  );
};

export default ScrollToSection;
