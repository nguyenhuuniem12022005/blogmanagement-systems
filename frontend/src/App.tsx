import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LayoutDefault from "./layouts/LayoutDefault";
import Home from "./pages/Home";
import PostLists from "./pages/Blog";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import About from "./pages/About";
import Stats from "./pages/Stats";
import UserStats from "./pages/UserStats";
import FormInput from "./pages/FormInput";
import User from "./pages/User1";
import UserDetail from "./pages/UserDetail1";
import NewPost from "./pages/NewPost";
import NewUser from "./pages/NewUser";
import News from "./pages/News";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LayoutDefault user={user} setUser={setUser} />}
        >
          <Route index element={<Home />} />

          <Route path="news" element={<News />} />

          <Route path="about" element={<About />}>
            <Route path="form-about" element={<FormInput />} />
          </Route>

          <Route path="login" element={<Login setUser={setUser} />} />

          <Route path="posts">
            <Route index element={<PostLists />} />
            <Route path=":slug" element={<PostDetail />} />
          </Route>

          <Route
            path="user"
            element={
              <ProtectedRoute user={user}>
                <User />
              </ProtectedRoute>
            }
          />

          <Route
            path="user/:id"
            element={
              <ProtectedRoute user={user}>
                <UserDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="newpost"
            element={
              <ProtectedRoute user={user}>
                <NewPost />
              </ProtectedRoute>
            }
          />

          <Route
            path="newuser"
            element={
              <ProtectedRoute user={user}>
                <NewUser />
              </ProtectedRoute>
            }
          />

          <Route
            path="stats"
            element={
              <ProtectedRoute user={user}>
                <Stats user={user} />
              </ProtectedRoute>
            }
          >
            <Route path="user-stats" element={<UserStats />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
