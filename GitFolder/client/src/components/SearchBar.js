"use client"

import { useState, useEffect } from "react"

const SearchBar = ({ onSearch, categories, tags }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [sortBy, setSortBy] = useState("publishDate")
  const [sortOrder, setSortOrder] = useState("desc")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [savedSearches, setSavedSearches] = useState([])
  const [searchName, setSearchName] = useState("")
  const [showSaveForm, setShowSaveForm] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("blogify_saved_searches")
    if (saved) {
      setSavedSearches(JSON.parse(saved))
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch({
      search: searchTerm,
      category: selectedCategory,
      tag: selectedTag,
      sortBy,
      sortOrder,
      dateFrom,
      dateTo,
    })
  }

  const handleSaveSearch = () => {
    if (!searchName.trim()) return

    const searchQuery = {
      id: Date.now(),
      name: searchName,
      search: searchTerm,
      category: selectedCategory,
      tag: selectedTag,
      sortBy,
      sortOrder,
      dateFrom,
      dateTo,
      savedAt: new Date().toISOString(),
    }

    const updatedSavedSearches = [...savedSearches, searchQuery]
    setSavedSearches(updatedSavedSearches)
    localStorage.setItem("blogify_saved_searches", JSON.stringify(updatedSavedSearches))
    setSearchName("")
    setShowSaveForm(false)
  }

  const handleLoadSearch = (savedSearch) => {
    setSearchTerm(savedSearch.search || "")
    setSelectedCategory(savedSearch.category || "")
    setSelectedTag(savedSearch.tag || "")
    setSortBy(savedSearch.sortBy || "publishDate")
    setSortOrder(savedSearch.sortOrder || "desc")
    setDateFrom(savedSearch.dateFrom || "")
    setDateTo(savedSearch.dateTo || "")

    // Trigger search with loaded parameters
    onSearch({
      search: savedSearch.search || "",
      category: savedSearch.category || "",
      tag: savedSearch.tag || "",
      sortBy: savedSearch.sortBy || "publishDate",
      sortOrder: savedSearch.sortOrder || "desc",
      dateFrom: savedSearch.dateFrom || "",
      dateTo: savedSearch.dateTo || "",
    })
  }

  const handleDeleteSearch = (searchId) => {
    const updatedSavedSearches = savedSearches.filter((search) => search.id !== searchId)
    setSavedSearches(updatedSavedSearches)
    localStorage.setItem("blogify_saved_searches", JSON.stringify(updatedSavedSearches))
  }

  return (
    <div className="card mb-4">
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-3 mb-3">
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <select className="form-select" value={selectedTag} onChange={(e) => setSelectedTag(e.target.value)}>
                <option value="">All Tags</option>
                {tags.map((tag) => (
                  <option key={tag._id} value={tag._id}>
                    {tag.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="row">
            <div className="col-md-3 mb-3">
              <label className="form-label">Sort By</label>
              <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="publishDate">Date Published</option>
                <option value="views">Views (Popularity)</option>
                <option value="likes">Likes</option>
                <option value="title">Title</option>
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">Order</label>
              <select className="form-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">To Date</label>
              <input type="date" className="form-control" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
            </div>
          </div>

          <div className="d-flex gap-2 mb-3">
            <button type="submit" className="btn btn-secondary">
              Search
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowSaveForm(!showSaveForm)}>
              Save Search
            </button>
          </div>

          {showSaveForm && (
            <div className="row">
              <div className="col-md-6">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter search name..."
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                  />
                  <button type="button" className="btn btn-success" onClick={handleSaveSearch}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>

        {savedSearches.length > 0 && (
          <div className="mt-4">
            <h6>Saved Searches</h6>
            <div className="d-flex flex-wrap gap-2">
              {savedSearches.map((savedSearch) => (
                <div key={savedSearch.id} className="badge bg-light text-dark d-flex align-items-center">
                  <span
                    className="me-2 cursor-pointer"
                    onClick={() => handleLoadSearch(savedSearch)}
                    style={{ cursor: "pointer" }}
                  >
                    {savedSearch.name}
                  </span>
                  <button
                    type="button"
                    className="btn-close btn-close-sm"
                    onClick={() => handleDeleteSearch(savedSearch.id)}
                    style={{ fontSize: "0.7em" }}
                  ></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBar
