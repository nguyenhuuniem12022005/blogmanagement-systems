import { Link, Outlet, useNavigate } from "react-router-dom";

export default function LayoutDefault({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <div className="layout">
      <header>
        <nav>
          <Link to="/">Home</Link> | <Link to="/news">News</Link> |{" "}
          <Link to="/posts">Posts</Link> | <Link to="/about"> About</Link> |{" "}
          {user ? (
            <button onClick={handleLogout}>Logout ({user.username})</button>
          ) : (
            <Link to="/login">Login</Link>
          )}{" "}
          | <Link to="/newpost">Viết bài</Link> | <Link to="/stats">Stats</Link>{" "}
          | <Link to="/user">Users</Link>
        </nav>
      </header>

      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
