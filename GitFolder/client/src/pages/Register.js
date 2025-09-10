"use client"

import { useState } from "react"

import { Link, useNavigate } from "react-router-dom"

import { useAuth } from "../contexts/AuthContext"

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",

    password: "",

    confirmPassword: "",

    firstName: "",

    lastName: "",

    phoneNumber: "",

    dateOfBirth: "",

    gender: "",

    country: "",

    city: "",

    occupation: "",

    interests: "",
  })

  const [errors, setErrors] = useState({})

  const [loading, setLoading] = useState(false)

  const { register } = useAuth()

  const navigate = useNavigate()

  // Validation rules

  const validators = {
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "Invalid email format",

    password: (value) =>
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(value) ||
      "Password must be at least 6 characters, include letters, numbers, and 1 special character",

    confirmPassword: (value) => value === formData.password || "Passwords do not match",

    firstName: (value) =>
      /^[A-Za-z]{3,}$/.test(value) || "First name must be at least 3 letters and contain only letters",

    lastName: (value) =>
      /^[A-Za-z]{3,}$/.test(value) || "Last name must be at least 3 letters and contain only letters",

    phoneNumber: (value) => /^[1-9][0-9]{9}$/.test(value) || "Phone number must be 10 digits and not start with 0",

    dateOfBirth: (value) => {
      if (!value) return "Date of Birth is required"

      const today = new Date()

      today.setHours(0, 0, 0, 0)

      const dob = new Date(value)

      return dob < today || "Date of Birth cannot be today or future"
    },

    gender: (value) => value !== "" || "Gender is required",

    country: (value) => /^[A-Za-z\s]+$/.test(value) || "Country must contain only letters",

    city: (value) => /^[A-Za-z\s]+$/.test(value) || "City must contain only letters",

    occupation: (value) => value === "" || /^[A-Za-z\s]+$/.test(value) || "Occupation must contain only letters",

    interests: (value) => value === "" || /^([A-Za-z\s]+,?\s?)*$/.test(value) || "Interests must contain only letters",
  }

  // Handle input change with validation

  const handleInputChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({ ...prev, [name]: value }))

    if (validators[name]) {
      const validation = validators[name](value)

      setErrors((prev) => ({
        ...prev,

        [name]: validation === true ? "" : validation,
      }))
    }
  }

  // Interests handled separately

  const handleInterestsChange = (e) => {
    const { value } = e.target

    setFormData((prev) => ({ ...prev, interests: value }))

    const validation = validators.interests(value)

    setErrors((prev) => ({
      ...prev,

      interests: validation === true ? "" : validation,
    }))
  }

  // Check if form is valid
  const requiredFields = {
    email: formData.email,
    password: formData.password,
    confirmPassword: formData.confirmPassword,
    firstName: formData.firstName,
    lastName: formData.lastName,
    phoneNumber: formData.phoneNumber,
    dateOfBirth: formData.dateOfBirth,
    gender: formData.gender,
    country: formData.country,
    city: formData.city,
  }

  const isFormValid =
    Object.values(requiredFields).every((field) => field !== "") && Object.values(errors).every((err) => err === "")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isFormValid) {
      return
    }

    setLoading(true)

    const { confirmPassword, ...registrationData } = formData

    const result = await register(registrationData)

    if (result.success) {
      navigate("/login")
    } else {
      setErrors({ submit: result.error })
    }

    setLoading(false)
  }

  return (
    <div className="container-fluid con-home">
    <div className="container p-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg">
            <div className="card-body p-4">
              <h2 className="card-title text-center mb-4 text-primary">Join Blogify Community</h2>

              <p className="text-center text-muted mb-4">Create your account and start sharing your stories</p>

              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* First Name & Last Name */}

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">First Name *</label>

                    <input
                      type="text"
                      className="form-control"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.firstName && <small className="text-danger">{errors.firstName}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Last Name *</label>

                    <input
                      type="text"
                      className="form-control"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.lastName && <small className="text-danger">{errors.lastName}</small>}
                  </div>
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label">Email *</label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />

                  {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>

                {/* Phone & DOB */}

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Phone Number *</label>

                    <input
                      type="tel"
                      className="form-control"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.phoneNumber && <small className="text-danger">{errors.phoneNumber}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Date of Birth *</label>

                    <input
                      type="date"
                      className="form-control"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.dateOfBirth && <small className="text-danger">{errors.dateOfBirth}</small>}
                  </div>
                </div>

                {/* Gender */}

                <div className="mb-3">
                  <label className="form-label">Gender *</label>

                  <select
                    className="form-select"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Gender</option>

                    <option value="male">Male</option>

                    <option value="female">Female</option>

                    <option value="other">Other</option>

                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>

                  {errors.gender && <small className="text-danger">{errors.gender}</small>}
                </div>

                {/* Country & City */}

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Country *</label>

                    <input
                      type="text"
                      className="form-control"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.country && <small className="text-danger">{errors.country}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">City *</label>

                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.city && <small className="text-danger">{errors.city}</small>}
                  </div>
                </div>

                {/* Occupation */}

                <div className="mb-3">
                  <label className="form-label">Occupation</label>

                  <input
                    type="text"
                    className="form-control"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                  />

                  {errors.occupation && <small className="text-danger">{errors.occupation}</small>}
                </div>

                {/* Interests */}

                <div className="mb-3">
                  <label className="form-label">Interests (comma separated)</label>

                  <input
                    type="text"
                    className="form-control"
                    name="interests"
                    value={formData.interests}
                    onChange={handleInterestsChange}
                  />

                  {errors.interests && <small className="text-danger">{errors.interests}</small>}
                </div>

                {/* Password */}

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Password *</label>

                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.password && <small className="text-danger">{errors.password}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Confirm Password *</label>

                    <input
                      type="password"
                      className="form-control"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                    />

                    {errors.confirmPassword && <small className="text-danger">{errors.confirmPassword}</small>}
                  </div>
                </div>

                {/* Submit Button */}

                <button type="submit" className="btn btn-primary w-100 py-2 mb-3" disabled={!isFormValid || loading}>
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Creating Account...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              <div className="text-center">
                <p className="mb-0">
                  Already have an account?{" "}
                  <Link to="/login" className="text-decoration-none">
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Register
