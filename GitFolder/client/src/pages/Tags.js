"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

const Tags = () => {
  const [tags, setTags] = useState([])
  const [newTagName, setNewTagName] = useState("")
  const [editingTag, setEditingTag] = useState(null)
  const [editTagName, setEditTagName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchTags()
  }, [])

  const fetchTags = async () => {
    try {
      const response = await api.get("api/v1/tags")
      setTags(response.data.tags)
    } catch (error) {
      console.error("Error fetching tags:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!newTagName.trim()) {
      setError("Tag name is required")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await api.post("api/v1/tags", {
        name: newTagName.trim(),
      })
      setTags([...tags, response.data.tag])
      setNewTagName("")
      setSuccess("Tag created successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error creating tag")
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (tag) => {
    setEditingTag(tag._id)
    setEditTagName(tag.name)
    setError("")
    setSuccess("")
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()

    if (!editTagName.trim()) {
      setError("Tag name is required")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await api.put(`api/v1/tags/${editingTag}`, {
        name: editTagName.trim(),
      })
      setTags(tags.map((tag) => (tag._id === editingTag ? response.data.tag : tag)))
      setEditingTag(null)
      setEditTagName("")
      setSuccess("Tag updated successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error updating tag")
    } finally {
      setLoading(false)
    }
  }

  const cancelEdit = () => {
    setEditingTag(null)
    setEditTagName("")
    setError("")
  }

  const handleDelete = async (tagId, tagName) => {
    if (!window.confirm(`Are you sure you want to delete "${tagName}"?`)) {
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      await api.delete(`api/v1/tags/${tagId}`)
      setTags(tags.filter((tag) => tag._id !== tagId))
      setSuccess("Tag deleted successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error deleting tag")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid con-home container-tall">
    <div className="container p-3 fade-in">
      <div className="row">
        <div className="col-12">
          <h1 className="page-title">Manage Tags</h1>
          <p className="lead">Create tags to help categorize your blog posts.</p>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError("")}></button>
            </div>
          )}

          {success && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              {success}
              <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
            </div>
          )}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card modern-card">
            <div className="card-header">
              <h5 className="mb-0">Create New Tag</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="tagName" className="form-label">
                    Tag Name *
                  </label>
                  <input
                    type="text"
                    className="form-control modern-input"
                    id="tagName"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    placeholder="Enter tag name..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary modern-btn" disabled={loading}>
                  {loading ? "Creating..." : "Create Tag"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card modern-card">
            <div className="card-header">
              <h5 className="mb-0">Existing Tags</h5>
            </div>
            <div className="card-body">
              {tags.length > 0 ? (
                <div className="list-group">
                  {tags.map((tag) => (
                    <div key={tag._id} className="list-group-item modern-list-item">
                      {editingTag === tag._id ? (
                        <form onSubmit={handleEditSubmit} className="d-flex align-items-center gap-2">
                          <input
                            type="text"
                            className="form-control form-control-sm modern-input"
                            value={editTagName}
                            onChange={(e) => setEditTagName(e.target.value)}
                            placeholder="Tag name"
                            required
                          />
                          <div className="btn-group btn-group-sm">
                            <button type="submit" className="btn btn-success modern-btn-sm" disabled={loading}>
                              Save
                            </button>
                            <button type="button" className="btn btn-secondary modern-btn-sm" onClick={cancelEdit}>
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <span className="badge bg-secondary me-2">#{tag.name}</span>
                            <small className="text-muted">By {tag.author?.name || "Unknown"}</small>
                          </div>
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-primary btn-sm modern-btn-sm"
                              onClick={() => handleEdit(tag)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm modern-btn-sm"
                              onClick={() => handleDelete(tag._id, tag.name)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No tags created yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Tags
