// Blog.jsx: list of published posts, newest first.
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Blog() {
  const [posts, setPosts] = useState([]);
  // "loading" | "ready" | "error": what to show while waiting
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch(`${API_URL}/api/posts/`)
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <>
      <h1>Blog</h1>

      {status === "loading" && <p className="center">Loading posts…</p>}
      {status === "error" && <p className="center">Posts couldn't load right now. Please try again soon.</p>}
      {status === "ready" && posts.length === 0 && <p className="center">No posts yet. Check back soon!</p>}

      {posts.map((post) => (
        <article className="project-card" key={post.slug}>
          {/* <Link> changes pages without reloading the whole site */}
          <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p className="post-date">
            {new Date(post.published_at).toLocaleDateString("en-US", { dateStyle: "long" })}
          </p>
          <p>{post.summary}</p>
        </article>
      ))}
    </>
  );
}

export default Blog;