import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const response = await fetch("https://jqy5j3-8080.csb.app/api/login", {
  //       method: "post",
  //       headers: {
  //         Accept: "application/json",
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ username, password }),
  //     });

  //     if (response.ok) {
  //       setUser({ username });
  //       navigate("/");
  //       localStorage.setItem("username", result.username);
  //     } else {
  //       setError("Invalid username or password!");
  //     }
  //   } catch (error) {
  //     setError("Login failed!");
  //   }
  // };
  //session
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const response = await fetch(
  //       "https://jqy5j3-8080.csb.app/api/login-session",
  //       {
  //         method: "post",
  //         headers: { "Content-Type": "application/json" },
  //         credentials: "include", // CỰC KỲ QUAN TRỌNG để dùng Session
  //         body: JSON.stringify({ username, password }),
  //       }
  //     );

  //     if (response.ok) {
  //       setUser({ username });
  //       localStorage.setItem("username", username); // Lưu trực tiếp username vì session lo phần còn lại
  //       navigate("/");
  //     } else {
  //       setError("Sai tài khoản hoặc mật khẩu!");
  //     }
  //   } catch (error) {
  //     setError("Lỗi kết nối!");
  //   }
  // };

  //jwt
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "https://jqy5j3-8080.csb.app/api/login-token",
        {
          method: "post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );

      const result = await response.json(); // Phải lấy dữ liệu JSON trả về

      if (response.ok) {
        // Lưu token vào localStorage để "đi đâu cũng mang theo" [cite: 108, 109]
        localStorage.setItem("token", result.token);
        localStorage.setItem("username", username);

        setUser({ username });
        navigate("/");
      } else {
        setError(result.message || "Đăng nhập thất bại!");
      }
    } catch (error) {
      setError("Login failed!");
    }
  };
  return (
    <div className="login-page">
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: "8px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="password"
            placeholder="Mật khẩu "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "8px" }}
          />
        </div>
        <button type="submit" style={{ padding: "8px 20px" }}>
          đăng nhập
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
