import React, { useState, useEffect } from "react";

export default function Ex4() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (!name.trim()) {
      setNameError("Trường này là bắt buộc");
    } else {
      setNameError("");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setEmailError("Trường này là bắt buộc");
    } else if (!emailRegex.test(email)) {
      setEmailError("Email không hợp lệ");
    } else {
      setEmailError("");
    }

    if (!nameError && !emailError && name && emailRegex.test(email)) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [name, email, nameError, emailError]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      alert("Gửi thành công!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
        <h1>Bài tập 4</h1>
      <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Họ tên</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập họ tên..."
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {nameError && <p style={{ color: "red", fontSize: "14px" }}>⚠️ {nameError}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {emailError && <p style={{ color: "red", fontSize: "14px" }}>⚠️ {emailError}</p>}
        </div>

        <button type="submit" disabled={!isValid} style={{ padding: "10px 20px", background: isValid ? "blue" : "gray", color: "#fff", border: "none", borderRadius: "5px" }}>
          Gửi
        </button>
      </form>
    </div>
  );
}
