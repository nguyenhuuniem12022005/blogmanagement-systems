import { Link, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Stats() {
  const [data, setData] = useState({ userCount: 0, postCount: 0 });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");

        const [statsRes, usersRes] = await Promise.all([
          fetch("https://jqy5j3-8080.csb.app/api/stats", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("https://jqy5j3-8080.csb.app/api/users", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        if (!statsRes.ok) {
          const errorText = await statsRes.text();
          throw new Error(errorText);
        }
        if (!usersRes.ok) {
          const errorText = await usersRes.text();
          throw new Error(errorText);
        }

        const statsData = await statsRes.json();
        const usersData = await usersRes.json();

        setData(statsData);
        setUsers(usersData);
      } catch (err) {
        console.error("Lỗi khi lấy dữ liệu:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) return <p>Đang tải dữ liệu thống kê...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bảng điều khiển thống kê</h1>

      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h3>Tổng User</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {data.userCount}
          </p>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h3>Tổng bài viết</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {data.postCount}
          </p>
        </div>
      </div>

      <hr />

      <h2>Danh sách người dùng hiện có</h2>
      {users.length > 0 ? (
        <ul style={{ lineHeight: "2" }}>
          {users.map((item) => (
            <li key={item._id}>
              <Link to={`/user/${item._id}`}>{item.nameperson}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Không có người dùng nào để hiển thị hoặc bạn chưa đăng nhập hợp lệ.
        </p>
      )}

      <nav style={{ marginTop: "20px" }}>
        <Link to="user-stats">Xem biểu đồ chi tiết →</Link>
      </nav>

      <Outlet />
    </div>
  );
}
