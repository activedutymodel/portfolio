// BlogPost.jsx: one full post, at /blog/<slug>.
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function BlogPost() {
  // useParams reads the :slug part of the URL, e.g. "test-post"
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch(`${API_URL}/api/posts/${slug}/`)
      .then((response) => {
        if (!response.ok) throw new Error();   // 404 for drafts or typos
        return response.json();
      })
      .then((data) => {
        setPost(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [slug]); // run again if the slug changes

  if (status === "loading") return <p className="center">Loading…</p>;

  if (status === "error") {
    return (
      <>
        <p className="center">This post couldn't be found.</p>
        <p className="center"><Link to="/blog">← Back to the blog</Link></p>
      </>
    );
  }

  return (
    <article className="post">
      <p><Link to="/blog">← Back to the blog</Link></p>
      <h1>{post.title}</h1>
      <p className="post-date">
        {new Date(post.published_at).toLocaleDateString("en-US", { dateStyle: "long" })}
      </p>
      {/* Turns Markdown into headings, bold, lists, and links */}
      <ReactMarkdown>{post.body}</ReactMarkdown>
    </article>
  );
}

export default BlogPost;