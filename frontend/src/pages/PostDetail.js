import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function PostDetail() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://jqy5j3-8080.csb.app/api/post/${slug}`
        );
        if (!response.ok) throw new Error("Không tìm thấy");
        const result = await response.json();
        setPost(result);
      } catch (error) {
        console.error("Lỗi fetch:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  //  Hàm gửi bình luận
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const loggedInUser = localStorage.getItem("username") || "Khách ẩn danh";

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `https://jqy5j3-8080.csb.app/api/post/${slug}/comment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ user: loggedInUser, text: newComment }),
        }
      );

      if (response.ok) {
        const addedComment = await response.json();
        setPost({
          ...post,
          comments: [...(post.comments || []), addedComment],
        });
        setNewComment("");
      }
    } catch (error) {
      console.error("Lỗi gửi comment:", error);
    }
  };

  if (loading) return <p>Đang tải bài viết...</p>;
  if (!post) return <p>Không tìm thấy bài viết!</p>;

  return (
    <div
      className="post-detail"
      style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}
    >
      <Link to="/posts" style={{ color: "#007bff", textDecoration: "none" }}>
        ← Quay lại danh sách
      </Link>

      <hr />

      <div>
        <h1>{post.title}</h1>
        <p style={{ lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
          {post.description}
        </p>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h3>Bình luận ({post.comments?.length || 0})</h3>
      <div className="comments-section" style={{ marginBottom: "20px" }}>
        {post.comments?.length > 0 ? (
          post.comments.map((cm) => (
            <div
              key={cm._id}
              style={{ borderBottom: "1px solid #eee", padding: "10px 0" }}
            >
              <strong style={{ color: "#555" }}>{cm.user}:</strong>
              <p style={{ margin: "5px 0" }}>{cm.text}</p>
            </div>
          ))
        ) : (
          <p style={{ fontStyle: "italic", color: "#888" }}>
            Chưa có bình luận nào.
          </p>
        )}
      </div>

      <form onSubmit={handleCommentSubmit}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Nhập nội dung bình luận..."
          style={{
            width: "100%",
            height: "80px",
            padding: "10px",
            marginBottom: "10px",
            display: "block",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 25px",
            background: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Gửi
        </button>
      </form>
    </div>
  );
}
