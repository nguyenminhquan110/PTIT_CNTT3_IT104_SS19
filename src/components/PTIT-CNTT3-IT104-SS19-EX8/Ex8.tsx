import React, { useReducer, useState } from "react";

type State = {
  status: "idle" | "loading" | "success" | "error";
};

type Action =
  | { type: "LOGIN" }
  | { type: "SUCCESS" }
  | { type: "ERROR" }
  | { type: "RESET" };

const initialState: State = { status: "idle" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "LOGIN":
      return { status: "loading" };
    case "SUCCESS":
      return { status: "success" };
    case "ERROR":
      return { status: "error" };
    case "RESET":
      return { status: "idle" };
    default:
      return state;
  }
};

const LoginForm: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOGIN" });

    // Giả lập gọi API
    setTimeout(() => {
      if (username === "admin" && password === "123") {
        dispatch({ type: "SUCCESS" });
      } else {
        dispatch({ type: "ERROR" });
      }
    }, 1500);
  };

  return (
    <div
      style={{
        maxWidth: "320px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "12px",
        textAlign: "center",
        fontFamily: "sans-serif",
      }}
    >
      <h2>🔑 Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "12px", textAlign: "left" }}>
          <label>Tên người dùng</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
            placeholder="Nhập tên..."
          />
        </div>

        <div style={{ marginBottom: "12px", textAlign: "left" }}>
          <label>Mật khẩu</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
            placeholder="Nhập mật khẩu..."
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          disabled={state.status === "loading"}
        >
          Đăng nhập
        </button>
      </form>

      {/* Trạng thái */}
      <div style={{ marginTop: "15px" }}>
        {state.status === "loading" && <p>⏳ Đang đăng nhập...</p>}
        {state.status === "success" && <p style={{ color: "green" }}>✅ Đăng nhập thành công!</p>}
        {state.status === "error" && (
          <p style={{ color: "red" }}>❌ Sai tài khoản hoặc mật khẩu!</p>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
