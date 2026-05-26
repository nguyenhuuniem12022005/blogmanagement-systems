import { useForm } from "react-hook-form";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function NewPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!slug;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("https://jqy5j3-8080.csb.app/api/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (response.ok) {
        alert("Đăng bài viết mới thành công!");
        navigate("/posts");
      } else {
        alert("Đăng bài thất bại. Kiểm tra lại trạng thái đăng nhập nhé!");
      }
    } catch (error) {
      console.error("Lỗi khi gửi dữ liệu bài viết mới:", error);
    }
  };

  return (
    <div
      className="new-post"
      style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}
    >
      <h2>Tạo bài viết mới</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "5px",
            }}
          >
            Title:
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "5px",
            }}
          >
            Slug:
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "5px",
            }}
          >
            Description:
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ width: "100%", height: "200px", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            marginRight: "10px",
            padding: "8px 20px",
            cursor: "pointer",
          }}
        >
          Đăng bài
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ padding: "8px 20px", cursor: "pointer" }}
        >
          Hủy
        </button>
      </form>
    </div>
  );
}
