import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://jqy5j3-8080.csb.app/api/users/${id}`
        );
        if (!response.ok) throw new Error("Không tìm thấy");
        const data = await response.json();
        setUser(data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <p>Đang tải dữ liệu từ Server...</p>;

  if (!user)
    return (
      <div>
        <p>Người dùng không tồn tại!</p>
        <Link to="/user">Quay lại</Link>
      </div>
    );

  return (
    <div className="user-detail" style={{ padding: 20 }}>
      <Link to="/user">← Quay lại danh sách</Link>
      <h1>{user.nameperson}</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}
