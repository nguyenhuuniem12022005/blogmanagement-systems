import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Blog() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jqy5j3-8080.csb.app/api/posts");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Danh sách bài viết</h2>
      <Link to="/newpost"> Add New </Link>
      <ul>
        {data.map((d) => (
          <li key={d.id}>
            <Link to={`/posts/${d.slug}`}>
              <h3>{d.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
