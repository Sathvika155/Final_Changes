"use client"

import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

const Navbar = () => {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark modern-navbar">
      <div className="container">
        <Link className="navbar-brand brand-logo" to="/">
          <span className="brand-text">Blogify</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">

            {currentUser && (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/home">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/create-post">
                    Create Post
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/analytics">
                    Analytics
                  </Link>
                </li>
              </>
            )}
          </ul>

          <ul className="navbar-nav">
            {currentUser ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle user-dropdown" href="#" role="button" data-bs-toggle="dropdown">
                  <span className="user-avatar">{(currentUser.name || currentUser.email).toUpperCase()}</span>
                  {/* {currentUser.name || currentUser.email} */}
                </a>
                <ul className="dropdown-menu dropdown-menu-modern">
                  <li>
                    <Link className="dropdown-item dropdown-item-modern" to="/profile">
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item dropdown-item-modern" to="/settings">
                      Settings
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item dropdown-item-modern" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern btn-register" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
