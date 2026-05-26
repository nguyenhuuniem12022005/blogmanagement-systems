import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jqy5j3-8080.csb.app/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <ul>
        {users.map((item) => (
          <li key={item._id}>
            <Link to={`/user/${item._id}`}>{item.nameperson}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
