import { useForm } from "react-hook-form";
import { useState } from "react";

export default function NewUser() {
  const [msg, setMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("https://jqy5j3-8080.csb.app/api/user", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMsg("Tạo người dùng thành công!");
      } else {
        setMsg("Lỗi: Không thể tạo người dùng.");
      }
    } catch (error) {
      setMsg("Kết nối server thất bại!");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: "400px" }}>
      <h2>Thêm thành viên mới</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Trường Họ tên */}
        <span>Họ tên (Name):</span>
        <br />
        <input
          {...register("nameperson", { required: "Vui lòng nhập tên" })}
          style={{ width: "100%", marginBottom: 5 }}
        />
        <br />
        {errors.nameperson && (
          <span style={{ color: "red" }}>{errors.nameperson.message}</span>
        )}
        <br />

        {/* Trường Email */}
        <span>Email:</span>
        <br />
        <input
          {...register("email", {
            required: "Vui lòng nhập email",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Email không đúng định dạng",
            },
          })}
          style={{ width: "100%", marginBottom: 5 }}
        />
        <br />
        {errors.email && (
          <span style={{ color: "red" }}>{errors.email.message}</span>
        )}
        <br />

        <button
          type="submit"
          style={{
            marginTop: 10,
            backgroundColor: "#28a745",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Tạo người dùng
        </button>
      </form>

      {msg && (
        <p
          style={{
            marginTop: 20,
            fontWeight: "bold",
            color: msg.includes("thành công") ? "green" : "red",
          }}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
