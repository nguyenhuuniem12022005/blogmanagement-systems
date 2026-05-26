import { useState } from "react";

export default function CreatePost() {
  const [formData, setFormData] = useState({
    title: "",
    category: "technology",
    content: "",
    status: "public",
    allowComments: true,
    publishDate: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dữ liệu thu thập được:", formData);
    alert("Đã lưu bài viết: " + formData.title);
  };

  return (
    <div className="create-post">
      <h2>Tạo bài viết mới</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "400px",
        }}
      >
        <div>
          <label htmlFor="title">Tiêu đề:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Nhập tiêu đề bài viết..."
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label htmlFor="category">Chuyên mục:</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="technology">Công nghệ</option>
            <option value="lifestyle">Đời sống</option>
            <option value="education">Giáo dục</option>
          </select>
        </div>

        <div>
          <label htmlFor="content">Nội dung bài viết:</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="5"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label htmlFor="publishDate">Ngày xuất bản:</label>
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label>Chế độ hiển thị:</label>
          <div>
            <input
              type="radio"
              name="status"
              value="public"
              checked={formData.status === "public"}
              onChange={handleChange}
            />
            <label htmlFor="public"> Công khai</label>
          </div>
          <div>
            <input
              type="radio"
              id="private"
              name="status"
              value="private"
              checked={formData.status === "private"}
              onChange={handleChange}
            />
            <label htmlFor="private"> Riêng tư</label>
          </div>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="allowComments"
              checked={formData.allowComments}
              onChange={handleChange}
            />
            Cho phép độc giả bình luận
          </label>
        </div>

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Đăng bài viết
        </button>
      </form>
    </div>
  );
}
