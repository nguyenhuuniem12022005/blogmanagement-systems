import { Outlet, Link } from "react-router-dom";

export default function About() {
  return (
    <div className="about-page">
      <h1>Giới thiệu về dự án</h1>
      <p>
        Đây là một ứng dụng Blog đơn giản được xây dựng để thực hành về
        <strong> React Router v6</strong> và các kiến thức nền tảng trong
        ReactJS.
      </p>

      <h3>Mục tiêu của dự án:</h3>
      <ul>
        <li>Thực hành chia nhỏ Component để tái sử dụng</li>
        <li>Quản lý chuyển trang không tải lại (SPA) bằng BrowserRouter.</li>
        <li>Triển khai Protected Routes để bảo vệ dữ liệu người dùng.</li>
        <li>Sử dụng Hooks như useState và useEffect</li>
      </ul>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#e9ecef",
          borderRadius: "8px",
        }}
      >
        <h4>Thông tin tác giả</h4>
        <p>Học viên: cr7</p>
        <p>Lớp: Frontend Programming</p>

        <Link to="form-about"> View Form </Link>

        <Outlet />
      </div>
    </div>
  );
}
