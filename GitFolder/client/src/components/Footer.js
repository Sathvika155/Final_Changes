"use client"

import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="footer-modern border-top py-5">
      <div className="container">
        <div className="row">
          {/* Brand Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3 fw-black">Blogify</h5>
            <p className="text-muted small">
              The modern blogging platform for creators, writers, and storytellers. 
              Share your voice with the world.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-muted fs-5" title="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-muted fs-5" title="Twitter">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-muted fs-5" title="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-muted fs-5" title="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3 text-dark">Platform</h6>
            <ul className="list-unstyled small">
              <li><Link to="/home" className="footer-link">Home</Link></li>
              <li><Link to="/dashboard" className="footer-link">Dashboard</Link></li>
              <li><Link to="/analytics" className="footer-link">Analytics</Link></li>
              <li><Link to="/create-post" className="footer-link">Write</Link></li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3 text-dark">Resources</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Blog</a></li>
              <li><a href="#" className="footer-link">Tutorials</a></li>
              <li><a href="#" className="footer-link">Community</a></li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3 text-dark">Company</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="footer-link">About Us</a></li>
              <li><a href="#" className="footer-link">Careers</a></li>
              <li><a href="#" className="footer-link">Contact</a></li>
              <li><a href="#" className="footer-link">Press</a></li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3 text-dark">Legal</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Cookie Policy</a></li>
              <li><a href="#" className="footer-link">DMCA</a></li>
            </ul>
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <small className="text-muted">
              © 2024 Blogify. All rights reserved. Made with ❤️ for creators worldwide.
            </small>
          </div>
          <div className="col-md-6 text-md-end">
            <small className="text-muted">
              <i className="bi bi-globe me-2"></i>English
              <i className="bi bi-envelope ms-4 me-2"></i>Support
              <i className="bi bi-shield-lock ms-4 me-2"></i>Secure
            </small>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
