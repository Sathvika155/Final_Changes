"use client"

import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import Footer from "../components/Footer"
import heroImage from "../assets/download.jpeg";

const LandingPage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Content Creator",
      text: "Blogify has transformed how I share my stories. The platform is intuitive and the community is amazing!",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Michael Chen",
      role: "Tech Blogger",
      text: "The best blogging platform I've ever used. Clean interface, powerful features, and great analytics.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Emily Rodriguez",
      role: "Travel Writer",
      text: "I love how easy it is to create beautiful posts and connect with readers who share my passion for travel.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
  ]

  const features = [
    {
      icon: "✍️",
      title: "Rich Text Editor",
      description: "Create beautiful posts with our intuitive editor featuring formatting, images, and media support.",
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      description: "Track your post performance, reader engagement, and grow your audience with detailed insights.",
    },
    {
      icon: "🎨",
      title: "Custom Themes",
      description: "Personalize your blog with custom themes, colors, and layouts that reflect your unique style.",
    },
    {
      icon: "👥",
      title: "Community Features",
      description: "Connect with other bloggers, comment on posts, and build meaningful relationships.",
    },
    {
      icon: "🏷️",
      title: "Tags & Categories",
      description: "Organize your content with tags and categories to help readers discover your posts.",
    },
    {
      icon: "📱",
      title: "Mobile Responsive",
      description: "Your blog looks perfect on all devices - desktop, tablet, and mobile.",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <div className="landing-page">
      <section
        className="hero-section text-white py-2"
        style={{
            //  background: `url(${heroImage}) center/cover no-repeat`,
          background: "linear-gradient(135deg, #f1d798 0%, #f1d798 100%)",
          // background:"#f1d798 !important",
          minHeight: "100vh",
        }}
      >
        <div className="container" style = {{
          background: "linear-gradient(135deg, #f1d798 0%, #f1d798 100%)",
          minHeight: "100vh"
        }}
        >
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6 fade-in">
              <h1 className="display-4 fw-bold mb-2">Share Your Stories with the World</h1>
              <p className="lead mb-2">
                Join thousands of writers and creators on Blogify - the modern blogging platform that makes it easy to
                create, share, and discover amazing content.
              </p>
              <div className="d-flex gap-3 flex-wrap justify-content-center">
                <Link to="/register" className="btn btn-light btn-lg px-4 py-2">
                  Start Writing Today
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4 py-2">
                  Sign In
                </Link>
              </div>
              {/* <div className="mt-4">
                <small className="text-light opacity-75">
                  ✨ Free to start • No credit card required • Join 50,000+ writers
                </small>
              </div> */}
            </div>
          </div>
        </div>
        {/* <div
  className="hero-container mx-auto text-center"
  style={{
    background: "linear-gradient(135deg, #f1d798 0%, #f1d798 100%)",
    minHeight: "70vh", // smaller height
    maxWidth: "800px", // smaller width
    padding: "30px 20px", // reduced padding
    borderRadius: "16px", // rounded corners
  }}
>
  <h1 className="display-5 fw-bold mb-3">Share Your Stories with the World</h1>
  <p className="lead mb-3">
    Join thousands of writers and creators on Blogify - the modern blogging platform that makes it easy to
    create, share, and discover amazing content.
  </p>
  <div className="d-flex gap-3 justify-content-center flex-wrap mb-3">
    <Link to="/register" className="btn btn-dark btn-lg px-3 py-2">
      Start Writing Today
    </Link>
    <Link to="/login" className="btn btn-outline-dark btn-lg px-3 py-2">
      Sign In
    </Link>
  </div>
  <small className="text-dark opacity-75">
    ✨ Free to start • No credit card required • Join 50,000+ writers
  </small>
</div> */}

      </section>

      <section className="features-section py-5" style={{
         background: "linear-gradient(135deg, #f1d798 0%, #f1d798 100%)",
          // background:"#f1d798 !important",
          minHeight: "100vh",

      }}>
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-5 fw-bold mb-3">Everything You Need to Blog</h2>
            <p className="lead text-muted">Powerful features designed to help you create, manage, and grow your blog</p>
          </div>
          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center p-4 post-card">
                    <div className="feature-icon mb-3" style={{ fontSize: "3rem" }}>
                      {feature.icon}
                    </div>
                    <h5 className="card-title fw-bold mb-3">{feature.title}</h5>
                    <p className="card-text text-muted">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5 card-carousel">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">What Our Writers Say</h2>
            <p className="lead text-muted">Join thousands of satisfied bloggers who trust Blogify</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="testimonial-carousel">
                <div className="card border-0 shadow-sm testimonals-section">
                  <div className="card-body p-5 text-center testimonals-carousel">
                    <div className="mb-4 testimonals-carousel">
                      {/* <img
                        src={testimonials[currentTestimonial].avatar || "/placeholder.svg"}
                        alt={testimonials[currentTestimonial].name}
                        className="rounded-circle mb-3"
                        width="80"
                        height="80"
                      /> */}
                      <blockquote className="blockquote mb-4">
                        <p className="lead">"{testimonials[currentTestimonial].text}"</p>
                      </blockquote>
                      <footer className="blockquote-footer">
                        <strong>{testimonials[currentTestimonial].name}</strong>
                        <br />
                        <small className="text-muted">{testimonials[currentTestimonial].role}</small>
                      </footer>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`btn btn-sm mx-1 ${index === currentTestimonial ? "btn-light" : "btn-outline-light"}`}
                      onClick={() => setCurrentTestimonial(index)}
                      style={{ width: "12px", height: "12px", borderRadius: "50%", padding: "0" }}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5 card-carousel">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 col-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 fw-bold text-white mb-2">50K+</h3>
                <p className="text-muted">Active Writers</p>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 fw-bold text-white mb-2">1M+</h3>
                <p className="text-muted">Posts Published</p>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 fw-bold text-white mb-2">5M+</h3>
                <p className="text-muted">Monthly Readers</p>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 fw-bold text-white mb-2">99%</h3>
                <p className="text-muted">Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="cta-section text-white py-5"
        style={{
          background: "linear-gradient(135deg, #f1d798 0%, #f1d798 100%)",
        }}
      >
        <div className="container col-one">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8 fade-in">
              <h2 className="display-5 fw-bold mb-4">Ready to Start Your Blogging Journey?</h2>
              <p className="lead mb-4">
                Join our community of passionate writers and start sharing your unique voice with the world.
              </p>
              <Link to="/register" className="btn btn-light btn-lg px-5 py-3">
                Get Started for Free
              </Link>
              {/* <div className="mt-4">
                <small className="text-light opacity-75">No spam, unsubscribe at any time</small>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      
    </div>
  )
}

export default LandingPage
