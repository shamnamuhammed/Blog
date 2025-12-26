// // // import { useState } from 'react'
// // // import reactLogo from './assets/react.svg'
// // // import viteLogo from '/vite.svg'
// // // import './App.css'

// // // function App() {

// // //   return (
// // //     <>
// // //     </>
// // //   )
// // // }

// // // export default App
// // import React, { useState } from "react";
// // import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";

// // function CreateBlog({ addPost }) {
// //   const [title, setTitle] = useState("");
// //   const [body, setBody] = useState("");
// //   const navigate = useNavigate();

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     addPost({ title, body });
// //     navigate("/blogs");
// //   };

// //   return (
// //     <div>
// //       <h2>Create Blog</h2>
// //       <form onSubmit={handleSubmit}>
// //         <input
// //           placeholder="Title"
// //           value={title}
// //           onChange={(e) => setTitle(e.target.value)}
// //         />
// //         <br /><br />
// //         <textarea
// //           placeholder="Body"
// //           value={body}
// //           onChange={(e) => setBody(e.target.value)}
// //         />
// //         <br /><br />
// //         <button type="submit">Submit</button>
// //       </form>
// //     </div>
// //   );
// // }

// // function BlogList({ posts }) {
// //   return (
// //     <div>
// //       <h2>Blogs</h2>
// //       {posts.map((post) => (
// //         <div key={post.id}>
// //           <Link to={`/blogs/${post.id}`}>{post.title}</Link>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // function BlogDetails({ posts }) {
// //   const { id } = useParams();
// //   const blog = posts.find((p) => p.id === Number(id));

// //   if (!blog) return <p>Blog not found</p>;

// //   return (
// //     <div>
// //       <h2>{blog.title}</h2>
// //       <p>{blog.body}</p>
// //       <Link to="/blogs">Back</Link>
// //     </div>
// //   );
// // }

// // export default function App() {
// //   const [posts, setPosts] = useState([]);

// //   const addPost = (post) => {
// //     setPosts([...posts, { ...post, id: Date.now() }]);
// //   };

// //   return (
// //     <BrowserRouter>
// //       <nav>
// //         <Link to="/createblog">Create Blog</Link> |{" "}
// //         <Link to="/blogs">Blogs</Link>
// //       </nav>

// //       <Routes>
// //         <Route path="/createblog" element={<CreateBlog addPost={addPost} />} />
// //         <Route path="/blogs" element={<BlogList posts={posts} />} />
// //         <Route path="/blogs/:id" element={<BlogDetails posts={posts} />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";

// // -------- Create Blog Page (/createblog) --------
// function CreateBlog({ addPost }) {
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     addPost({ title, body });
//     navigate("/blogs");
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Create Blog</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 10 }}>
//           <input
//             type="text"
//             placeholder="Blog Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             style={{ width: "100%", padding: 8 }}
//           />
//         </div>
//         <div style={{ marginBottom: 10 }}>
//           <textarea
//             placeholder="Blog Body"
//             value={body}
//             onChange={(e) => setBody(e.target.value)}
//             rows={6}
//             style={{ width: "100%", padding: 8 }}
//           />
//         </div>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// // -------- Blog List Page (/blogs) --------
// function BlogList({ posts }) {
//   return (
//     <div style={{ padding: 20 }}>
//       <h2>All Blogs</h2>
//       {posts.length === 0 && <p>No blogs yet</p>}
//       <ul>
//         {posts.map((post) => (
//           <li key={post.id}>
//             <Link to={`/blogs/${post.id}`}>{post.title}</Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // -------- Blog Details Page (/blogs/:id) --------
// function BlogDetails({ posts }) {
//   const { id } = useParams();
//   const post = posts.find((p) => p.id === Number(id));

//   if (!post) {
//     return <p style={{ padding: 20 }}>Blog not found</p>;
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>{post.title}</h2>
//       <p>{post.body}</p>
//       <Link to="/blogs">Back to Blogs</Link>
//     </div>
//   );
// }

// // -------- Main App --------
// export default function App() {
//   const [posts, setPosts] = useState([]);

//   const addPost = (post) => {
//     setPosts([...posts, { ...post, id: Date.now() }]);
//   };

//   return (
//     <Router>
//       <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
//         <Link to="/createblog" style={{ marginRight: 10 }}>Create Blog</Link>
//         <Link to="/blogs">Blogs</Link>
//       </nav>

//       <Routes>
//         <Route path="/createblog" element={<CreateBlog addPost={addPost} />} />
//         <Route path="/blogs" element={<BlogList posts={posts} />} />
//         <Route path="/blogs/:id" element={<BlogDetails posts={posts} />} />
//         <Route path="*" element={<CreateBlog addPost={addPost} />} />
//       </Routes>
//     </Router>
//   // );
// }
// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
// import CreateBlog from './components/CreateBlog';
// import BlogList from './components/BlogList';
// import BlogDetail from './components/BlogDetail';
import CreateBlog from './Components/CreateBlog';
import BlogList from './Components/BlogList';
import BlogDetail from './Components/BlogDetailes';

function App() {
  const [blogs, setBlogs] = useState(() => {
    // Load blogs from localStorage on initial render
    const savedBlogs = localStorage.getItem('blogs');
    return savedBlogs ? JSON.parse(savedBlogs) : [];
  });

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = (newBlog) => {
    const blogWithId = {
      ...newBlog,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setBlogs([blogWithId, ...blogs]);
  };

  const getBlogById = (id) => {
    return blogs.find(blog => blog.id === id);
  };

  return (
    <Router>
      <div className="App">
        <nav style={styles.nav}>
          <h1 style={styles.title}>My Blog</h1>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>All Blogs</Link>
            <Link to="/createblog" style={styles.link}>Create New Post</Link>
          </div>
        </nav>

        <div style={styles.container}>
          <Routes>
            <Route path="/" element={<BlogList blogs={blogs} />} />
            <Route path="/blogs" element={<BlogList blogs={blogs} />} />
            <Route 
              path="/createblog" 
              element={<CreateBlog addBlog={addBlog} />} 
            />
            <Route 
              path="/blogs/:id" 
              element={<BlogDetail getBlogById={getBlogById} />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    backgroundColor: '#333',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    margin: 0,
    fontSize: '1.5rem'
  },
  navLinks: {
    display: 'flex',
    gap: '1rem'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    backgroundColor: '#555',
    transition: 'background-color 0.3s'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  }
};

export default App;