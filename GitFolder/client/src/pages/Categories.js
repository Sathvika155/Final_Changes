"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [newCategoryName, setNewCategoryName] = useState("")
  const [editingCategory, setEditingCategory] = useState(null)
  const [editCategoryName, setEditCategoryName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get("api/v1/categories")
      setCategories(response.data.categories)
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!newCategoryName.trim()) {
      setError("Category name is required")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await api.post("api/v1/categories", {
        name: newCategoryName.trim(),
      })
      setCategories([...categories, response.data.category])
      setNewCategoryName("")
      setSuccess("Category created successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error creating category")
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (category) => {
    setEditingCategory(category._id)
    setEditCategoryName(category.name)
    setError("")
    setSuccess("")
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()

    if (!editCategoryName.trim()) {
      setError("Category name is required")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await api.put(`api/v1/categories/${editingCategory}`, {
        name: editCategoryName.trim(),
      })
      setCategories(
        categories.map((category) => (category._id === editingCategory ? response.data.category : category)),
      )
      setEditingCategory(null)
      setEditCategoryName("")
      setSuccess("Category updated successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error updating category")
    } finally {
      setLoading(false)
    }
  }

  const cancelEdit = () => {
    setEditingCategory(null)
    setEditCategoryName("")
    setError("")
  }

  const handleDelete = async (categoryId, categoryName) => {
    if (!window.confirm(`Are you sure you want to delete "${categoryName}"?`)) {
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      await api.delete(`api/v1/categories/${categoryId}`)
      setCategories(categories.filter((category) => category._id !== categoryId))
      setSuccess("Category deleted successfully!")
    } catch (error) {
      setError(error.response?.data?.error || "Error deleting category")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid con-home container-tall">
    <div className="container p-3 page-wrapper">
      <div className="row">
        <div className="col-12">
          <h1 className="page-title">Manage Categories</h1>
          <p className="lead">Create categories to help categorize your blog posts.</p>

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
              <h5 className="mb-0">Create New Category</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="categoryName" className="form-label">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    className="form-control modern-input"
                    id="categoryName"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Enter category name..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary modern-btn" disabled={loading}>
                  {loading ? "Creating..." : "Create Category"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card modern-card">
            <div className="card-header">
              <h5 className="mb-0">Existing Categories</h5>
            </div>
            <div className="card-body">
              {categories.length > 0 ? (
                <div className="list-group">
                  {categories.map((category) => (
                    <div key={category._id} className="list-group-item modern-list-item">
                      {editingCategory === category._id ? (
                        <form onSubmit={handleEditSubmit} className="d-flex align-items-center gap-2">
                          <input
                            type="text"
                            className="form-control form-control-sm modern-input"
                            value={editCategoryName}
                            onChange={(e) => setEditCategoryName(e.target.value)}
                            placeholder="Category name"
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
                            <span className="badge bg-primary me-2">#{category.name}</span>
                            <small className="text-muted">By {category.author?.name || "Unknown"}</small>
                          </div>
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-primary btn-sm modern-btn-sm"
                              onClick={() => handleEdit(category)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm modern-btn-sm"
                              onClick={() => handleDelete(category._id, category.name)}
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
                <p className="text-muted">No categories created yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Categories
