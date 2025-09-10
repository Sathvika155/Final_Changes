"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../utils/api"
import { useAuth } from "../contexts/AuthContext"

const Dashboard = () => {
  const [posts, setPosts] = useState([])
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalComments: 0,
    totalLikes: 0, // Added totalLikes to stats
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const { currentUser, loading: authLoading } = useAuth()

  useEffect(() => {
    if (currentUser?._id) {
      fetchUserPosts()
    }
  }, [currentUser?._id])

  const fetchUserPosts = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await api.get("/api/v1/posts", {
        params: { author: currentUser._id },
      })

      const userPosts = response.data.posts

      setPosts(userPosts)

      const totalViews = userPosts.reduce((sum, post) => sum + post.views, 0)
      const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)

      let totalComments = 0
      try {
        const commentsResponse = await api.get(`/api/v1/comments/count/author/${currentUser._id}`)
        totalComments = commentsResponse.data.totalComments
      } catch (commentError) {
        console.error("Error fetching comment count:", commentError)
        totalComments = 0
      }

      setStats({
        totalPosts: userPosts.length,
        totalViews,
        totalComments,
        totalLikes, // Added totalLikes to stats calculation
      })
    } catch (error) {
      console.error("Error fetching posts:", error)
      setError("Failed to load your posts. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`/api/v1/posts/${postId}`)
        setPosts(posts.filter((post) => post._id !== postId))
        setStats((prev) => ({
          ...prev,
          totalPosts: prev.totalPosts - 1,
        }))
      } catch (error) {
        console.error("Error deleting post:", error)
        setError("Failed to delete post. Please try again.")
      }
    }
  }

  const handleToggleStatus = async (postId, currentStatus) => {
    try {
      const newStatus = currentStatus === "published" ? "draft" : "published"
      await api.put(`/api/v1/posts/${postId}`, { status: newStatus })

      setPosts(posts.map((post) => (post._id === postId ? { ...post, status: newStatus } : post)))
    } catch (error) {
      console.error("Error updating post status:", error)
      setError("Failed to update post status. Please try again.")
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (authLoading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="conatiner-fluid con-home">
    <div className="container p-3">
      <div className="row">
        <div className="col-12">
          <h1 className="page-title">Dashboard</h1>
          <p className="lead">Welcome back, {currentUser?.name || currentUser?.email}!</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError("")}></button>
        </div>
      )}

      {/* Enhanced Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card modern-card text-center analytics-card post-card">
            <div className="card-body">
              <h5 className="card-title">Total Posts</h5>
              <h2 className="text-black">{stats.totalPosts}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card modern-card text-center analytics-card post-card">
            <div className="card-body">
              <h5 className="card-title">Total Views</h5>
              <h2 className="text-black">{stats.totalViews}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card modern-card text-center analytics-card post-card">
            <div className="card-body">
              <h5 className="card-title">Total Likes</h5>
              <h2 className="text-black">{stats.totalLikes}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card modern-card text-center analytics-card post-card">
            <div className="card-body">
              <h5 className="card-title">Comments</h5>
              <h2 className="text-black">{stats.totalComments}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card modern-card post-card">
            <div className="card-body">
              <h5 className="card-title">Quick Actions</h5>
              <div className="d-flex gap-2 flex-wrap">
                <Link to="/create-post" className="btn btn-outline-secondary modern-btn">
                  Create New Post
                </Link>
                <Link to="/categories" className="btn btn-outline-secondary modern-btn">
                  Manage Categories
                </Link>
                <Link to="/tags" className="btn btn-outline-secondary modern-btn">
                  Manage Tags
                </Link>
                <Link to="/analytics" className="btn btn-outline-secondary modern-btn">
                  View Analytics
                </Link>
                <Link to="/profile" className="btn btn-outline-secondary modern-btn">
                  Profile Settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="row">
        <div className="col-12">
          <div className="card modern-card">
            <div className="card-header d-flex justify-content-between align-items-center post-card">
              <h5 className="mb-0">Your Posts ({posts.length})</h5>
              <Link to="/create-post" className="btn btn-outline-secondary modern-btn">
                New Post
              </Link>
            </div>
            <div className="card-body body-card">
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : posts.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Status</th>
                        <th>Views</th>
                        <th>Likes</th>
                        <th>Published</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((post) => (
                        <tr key={post._id}>
                          <td>
                            <Link to={`/post/${post._id}`} className="text-decoration-none">
                              <strong>{post.title}</strong>
                            </Link>
                            {post.content && (
                              <div className="text-muted small">{post.content.substring(0, 100)}...</div>
                            )}
                          </td>
                          <td>
                            <span className="text-muted">{post.author?.name || currentUser?.name || "You"}</span>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                post.status === "published"
                                  ? "bg-success"
                                  : post.status === "draft"
                                    ? "bg-warning"
                                    : "bg-info"
                              }`}
                            >
                              {post.status}
                            </span>
                          </td>
                          <td>{post.views || 0}</td>
                          <td>{post.likes.count || 0}</td>
                          <td>{formatDate(post.publishDate || post.createdAt)}</td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              <Link to={`/edit-post/${post._id}`} className="btn btn-outline-primary modern-btn-sm">
                                Edit
                              </Link>
                              <button
                                className={`btn modern-btn-sm ${post.status === "published" ? "btn-outline-warning" : "btn-outline-success"}`}
                                onClick={() => handleToggleStatus(post._id, post.status)}
                                title={post.status === "published" ? "Unpublish" : "Publish"}
                              >
                                {post.status === "published" ? "Unpublish" : "Publish"}
                              </button>
                              <button
                                className="btn btn-outline-danger modern-btn-sm"
                                onClick={() => handleDeletePost(post._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted">You haven't created any posts yet.</p>
                  <Link to="/create-post" className="btn btn-outline-secondary modern-btn">
                    Create Your First Post
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Dashboard
