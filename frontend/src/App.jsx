// App.jsx: the frame around every page. Shows the menu, then whichever
// page matches the URL.
import { Routes, Route, Link } from "react-router-dom";
import NavMenu from "./components/NavMenu";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Resume from "./pages/Resume";   // NEW

function App() {
  return (
    <>
      <NavMenu />

      <main>
        {/* Each Route pairs a URL with a page */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />   {/* NEW */}
          <Route path="/blog" element={<Blog />} />
          {/* :slug matches any post, e.g. /blog/test-post */}
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* * catches any URL that doesn't exist */}
          <Route
            path="*"
            element={<p className="center">Page not found. <Link to="/">Go home</Link></p>}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;