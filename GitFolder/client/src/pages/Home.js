"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import PostCard from "../components/PostCard"
import SearchBar from "../components/SearchBar"

const Home = () => {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchParams, setSearchParams] = useState({})

  useEffect(() => {
    fetchPosts()
    fetchCategories()
    fetchTags()
  }, [currentPage, searchParams])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const response = await axios.get("http://localhost:5000/api/v1/posts", {
        params: {
          page: currentPage,
          limit: 9,
          ...searchParams,
        },
      })
      setPosts(response.data.posts)
      setTotalPages(response.data.totalPages)
    } catch (error) {
      console.error("Error fetching posts:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/categories")
      setCategories(response.data.categories)
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const fetchTags = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/tags")
      setTags(response.data.tags)
    } catch (error) {
      console.error("Error fetching tags:", error)
    }
  }

  const handleSearch = (params) => {
    setSearchParams(params)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="container-fluid con-home">
    <div className="container">
      <div className="row">
        <div className="col-12 mt-3">
          <div className="jumbotron text-white p-5 rounded mb-4 jumbo text-align-center">
            <h1 className="display-4">Welcome to Blogify</h1>
            <p className="lead">Discover amazing stories, insights, and ideas from our community of writers.</p>
          </div>
        </div>
      </div>

      <SearchBar onSearch={handleSearch} categories={categories} tags={tags} />

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          <div className="row">
            {posts.length > 0 ? (
              posts.map((post) => <PostCard key={post._id} post={post} />)
            ) : (
              <div className="col-12 text-center">
                <p className="lead">No posts found.</p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <nav className="mt-4">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                </li>
                {[...Array(totalPages)].map((_, index) => (
                  <li key={index + 1} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                    <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                      {index + 1}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  </div>
  )
}

export default Home
