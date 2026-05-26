import { useState, useEffect } from "react";

export default function News() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchAllNews = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://jqy5j3-8080.csb.app/api/news");
      if (response.ok) {
        const data = await response.json();
        setNewsList(data);
      }
    } catch (error) {
      console.error("loi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllNews();
  }, []);

  const handleAddNews = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("https://jqy5j3-8080.csb.app/api/news", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (response.ok) {
        alert("successfully");
        setTitle("");
        setDescription("");
        fetchAllNews();
      } else {
        alert("loi!");
      }
    } catch (error) {
      console.error("Lỗi ", error);
    }
  };

  const handleDeleteNews = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `https://jqy5j3-8080.csb.app/api/news/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        alert("Xóa thành công");
        fetchAllNews();
      } else {
        alert("Xóa thất bại");
      }
    } catch (error) {
      console.error("Lỗi:", error);
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setEditTitle(item.title);
    setEditDescription(item.description);
  };

  const handleUpdateNews = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `https://jqy5j3-8080.csb.app/api/news/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: editTitle,
            description: editDescription,
          }),
        }
      );

      if (response.ok) {
        alert("Cập nhật tin tức thành công!");
        setEditingId(null);
        fetchAllNews();
      } else {
        alert("khong duoc");
      }
    } catch (error) {
      console.error("Lỗi", error);
    }
  };

  if (loading) return <p>Đang tải danh sách tin tức...</p>;

  return (
    <div className="news-page">
      <h2>news</h2>
      <hr />

      <div className="news-list">
        {newsList.length > 0 ? (
          newsList.map((item) => (
            <div key={item._id}>
              {editingId === item._id ? (
                <div>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                  <div>
                    <button onClick={() => handleUpdateNews(item._id)}>
                      Lưu
                    </button>
                    <button onClick={() => setEditingId(null)}>Hủy</button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div>
                    <button onClick={() => startEdit(item)}>Sửa</button>
                    <button onClick={() => handleDeleteNews(item._id)}>
                      Xóa
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <p>Chưa có tin tức nào được đăng.</p>
        )}
      </div>

      <hr />

      <div className="add-news-form">
        <h3>Thêm tin tức mới</h3>
        <form onSubmit={handleAddNews}>
          <div>
            <label>Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Description:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit">Add </button>
        </form>
      </div>
    </div>
  );
}
