// src/components/BlogDetail.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BlogDetail = ({ getBlogById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = getBlogById(id);

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!blog) {
    return (
      <div style={styles.notFound}>
        <h2>Blog post not found</h2>
        <p>The blog post you're looking for doesn't exist.</p>
        <button 
          onClick={() => navigate('/blogs')}
          style={styles.backButton}
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <button 
        onClick={() => navigate('/blogs')}
        style={styles.backButton}
      >
        ← Back to All Blogs
      </button>
      
      <article style={styles.blogArticle}>
        <header style={styles.header}>
          <h1 style={styles.title}>{blog.title}</h1>
          <time style={styles.date}>
            Published on {formatDate(blog.createdAt)}
          </time>
        </header>
        
        <div style={styles.content}>
          {blog.body.split('\n').map((paragraph, index) => (
            <p key={index} style={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  backButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '2rem',
    fontSize: '0.9rem',
    transition: 'background-color 0.3s'
  },
  notFound: {
    textAlign: 'center',
    padding: '3rem',
    color: '#666'
  },
  blogArticle: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  header: {
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #eee'
  },
  title: {
    fontSize: '2rem',
    color: '#333',
    marginBottom: '0.5rem',
    lineHeight: '1.2'
  },
  date: {
    color: '#666',
    fontSize: '0.9rem'
  },
  content: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#444'
  },
  paragraph: {
    marginBottom: '1.5rem'
  }
};

export default BlogDetail;