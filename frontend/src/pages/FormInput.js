import { useState } from "react";

export default function FormInput() {
  const [formData, setFormData] = useState({ ten: "", email: "", diachi: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Đã lưu thông tin: " + formData.ten);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Form thông tin</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "300px",
        }}
      >
        <input
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          placeholder="Tên..."
          required
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email..."
        />
        <input
          name="diachi"
          value={formData.diachi}
          onChange={handleChange}
          placeholder="Địa chỉ..."
        />
        <button type="submit">Gửi thông tin</button>
      </form>
    </div>
  );
}
