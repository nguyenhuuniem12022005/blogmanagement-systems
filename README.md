# Blog Management System

Hệ thống quản lý blog Full-stack được xây dựng với **React** (Frontend) và **Node.js/Express** (Backend), sử dụng **MongoDB Atlas** làm cơ sở dữ liệu.

---

## Cấu trúc dự án

```
blog-management/
├── backend/          # Node.js + Express + MongoDB
│   ├── db/           # Mongoose Models & Database Connection
│   ├── routes/       # API Routes (CRUD)
│   ├── .env          # Biến môi trường (không đẩy lên Git)
│   └── server.js     # Điểm khởi chạy server
│
└── frontend/         # React Application
    ├── public/
    └── src/
        ├── components/
        ├── layouts/
        └── pages/
```

---

## Công nghệ sử dụng

**Backend:**
- Node.js + Express.js
- MongoDB Atlas + Mongoose
- JSON Web Token (JWT) - xác thực người dùng
- bcryptjs - mã hóa mật khẩu

**Frontend:**
- React.js
- React Router DOM

---

## Cài đặt và chạy dự án

### 1. Clone repository

```bash
git clone https://github.com/nguyenhuuniem12022005/blog-management.git
cd blog-management
```

### 2. Cài đặt Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend/`:

```env
PORT=8080
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key
```

Chạy server:

```bash
npm run dev
```

Server khởi động tại: `http://localhost:8080`

### 3. Cài đặt Frontend

```bash
cd frontend
npm install
npm start
```

---

## API Endpoints

### User

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|-------|
| POST | `/api/users/register` | - | Đăng ký tài khoản |
| POST | `/api/users/login` | - | Đăng nhập, nhận token |
| GET | `/api/users/verify` | Bearer Token | Xác thực token |

### Blog Posts

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|-------|
| GET | `/api/posts` | - | Lấy danh sách bài viết |
| GET | `/api/posts/:slug` | - | Lấy bài viết theo slug |
| POST | `/api/posts` | Bearer Token | Tạo bài viết mới |
| PUT | `/api/posts/:id` | Bearer Token | Cập nhật bài viết |
| DELETE | `/api/posts/:id` | Bearer Token | Xóa bài viết |
| POST | `/api/posts/:id/comments` | - | Thêm bình luận |
| DELETE | `/api/posts/:postId/comments/:commentId` | Bearer Token | Xóa bình luận |

### News

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|-------|
| GET | `/api/news` | - | Lấy danh sách tin tức |
| GET | `/api/news/:id` | - | Lấy tin tức theo ID |
| POST | `/api/news` | Bearer Token | Tạo tin tức mới |
| PUT | `/api/news/:id` | Bearer Token | Cập nhật tin tức |
| DELETE | `/api/news/:id` | Bearer Token | Xóa tin tức |

---

## Xác thực (Authentication)

Các endpoint có yêu cầu `Bearer Token` cần gửi kèm header:

```
Authorization: Bearer <token_nhan_duoc_khi_login>
```

---

## Tác giả

**Nguyễn Hữu Niêm** - [nguyenhuuniem12022005](https://github.com/nguyenhuuniem12022005)
