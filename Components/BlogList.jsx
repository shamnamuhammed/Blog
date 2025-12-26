// src/components/BlogList.js
import React from 'react';
import { Link } from 'react-router-dom';

const BlogList = ({ blogs }) => {
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Truncate text for preview
  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>All Blog Posts</h2>
      
      {blogs.length === 0 ? (
        <div style={styles.emptyState}>
          <p>No blog posts yet. Be the first to create one!</p>
          <Link to="/createblog" style={styles.createLink}>
            Create Your First Post
          </Link>
        </div>
      ) : (
        <div style={styles.blogGrid}>
          {blogs.map(blog => (
            <div key={blog.id} style={styles.blogCard}>
              <div style={styles.cardContent}>
                <h3 style={styles.blogTitle}>
                  <Link to={`/blogs/${blog.id}`} style={styles.blogLink}>
                    {blog.title}
                  </Link>
                </h3>
                <p style={styles.date}>
                  {formatDate(blog.createdAt)}
                </p>
                <p style={styles.preview}>
                  {truncateText(blog.body)}
                </p>
                <div style={styles.readMore}>
                  <Link to={`/blogs/${blog.id}`} style={styles.readMoreLink}>
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '2rem'
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    color: '#666'
  },
  createLink: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  },
  blogGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem'
  },
  blogCard: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s'
  },
  cardContent: {
    padding: '1.5rem'
  },
  blogTitle: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
    color: '#333'
  },
  blogLink: {
    color: '#333',
    textDecoration: 'none',
    transition: 'color 0.3s'
  },
  date: {
    color: '#666',
    fontSize: '0.9rem',
    marginBottom: '1rem'
  },
  preview: {
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '1rem'
  },
  readMore: {
    textAlign: 'right'
  },
  readMoreLink: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 0.3s'
  }
};

export default BlogList;