"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"

const Profile = () => {
  const { currentUser, updateCurrentUser } = useAuth()
  const [profile, setProfile] = useState({
    firstName: currentUser?.firstName || "",
    lastName: currentUser?.lastName || "",
    email: currentUser?.email || "",
    phoneNumber: currentUser?.phoneNumber || "",
    dateOfBirth: currentUser?.dateOfBirth || "",
    gender: currentUser?.gender || "",
    country: currentUser?.country || "",
    city: currentUser?.city || "",
    occupation: currentUser?.occupation || "",
    interests: currentUser?.interests || [],
    bio: currentUser?.bio || "",
    avatar: currentUser?.avatar || "",
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleInterestsChange = (e) => {
    const value = e.target.value
    const interestsArray = value
      .split(",")
      .map((interest) => interest.trim())
      .filter((interest) => interest)
    setProfile((prev) => ({
      ...prev,
      interests: interestsArray,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/v1/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("Profile updated successfully!")
        if (data.user) {
          updateCurrentUser(data.user)
          setProfile({
            firstName: data.user.firstName || "",
            lastName: data.user.lastName || "",
            email: data.user.email || "",
            phoneNumber: data.user.phoneNumber || "",
            dateOfBirth: data.user.dateOfBirth || "",
            gender: data.user.gender || "",
            country: data.user.country || "",
            city: data.user.city || "",
            occupation: data.user.occupation || "",
            interests: data.user.interests || [],
            bio: data.user.bio || "",
            avatar: data.user.avatar || "",
          })
        }
      } else {
        setMessage(data.error || "Error updating profile")
      }
    } catch (error) {
      console.error("Profile update error:", error)
      setMessage("Error updating profile")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid con-home">
    <div className="container p-3">
      <div className="row">
        <div className="col-md-10 mx-auto">
          <div className="card shadow-lg">
            <div className="card-header text-white post-card">
              <h3 className="mb-0 text-align-center">Profile Settings</h3>
            </div>
            <div className="card-body body-card p-4">
              {message && (
                <div className={`alert ${message.includes("Error") ? "alert-danger" : "alert-success"}`}>{message}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row justify-content-center">
                  {/* <div className="col-md-4 text-center mb-4">
                    <img
                      src={profile.avatar || "/placeholder.svg?height=150&width=150"}
                      alt="Profile"
                      className="rounded-circle mb-3"
                      width="150"
                      height="150"
                    />
                    <div>
                      <button type="button" className="btn btn-outline-primary btn-sm">
                        Change Avatar
                      </button>
                    </div>
                  </div> */}

                  <div className="col-md-8">
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label htmlFor="firstName" className="form-label">
                          First Name <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          name="firstName"
                          value={profile.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter your first name"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="lastName" className="form-label">
                          Last Name <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="lastName"
                          name="lastName"
                          value={profile.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter your last name"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={profile.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label htmlFor="phoneNumber" className="form-label">
                          Phone Number <span className="text-danger">*</span>
                        </label>
                        <input
                          type="tel"
                          className="form-control"
                          id="phoneNumber"
                          name="phoneNumber"
                          value={profile.phoneNumber}
                          onChange={handleInputChange}
                          placeholder="+1234567890"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="dateOfBirth" className="form-label">
                          Date of Birth <span className="text-danger">*</span>
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          id="dateOfBirth"
                          name="dateOfBirth"
                          value={profile.dateOfBirth}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="gender" className="form-label">
                        Gender <span className="text-danger">*</span>
                      </label>
                      <select
                        className="form-select"
                        id="gender"
                        name="gender"
                        value={profile.gender}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label htmlFor="country" className="form-label">
                          Country <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="country"
                          name="country"
                          value={profile.country}
                          onChange={handleInputChange}
                          placeholder="e.g., United States"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="city" className="form-label">
                          City <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="city"
                          name="city"
                          value={profile.city}
                          onChange={handleInputChange}
                          placeholder="e.g., New York"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="occupation" className="form-label">
                        Occupation <span className="text-muted">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="occupation"
                        name="occupation"
                        value={profile.occupation}
                        onChange={handleInputChange}
                        placeholder="e.g., Software Developer, Teacher, Student"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="interests" className="form-label">
                        Interests <span className="text-muted">(Optional - separate with commas)</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="interests"
                        name="interests"
                        value={profile.interests.join(", ")}
                        onChange={handleInterestsChange}
                        placeholder="e.g., Technology, Travel, Photography, Cooking"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="bio" className="form-label">
                        Bio <span className="text-muted">(Optional)</span>
                      </label>
                      <textarea
                        className="form-control"
                        id="bio"
                        name="bio"
                        rows="4"
                        value={profile.bio}
                        onChange={handleInputChange}
                        placeholder="Tell us about yourself..."
                        maxLength="500"
                      />
                      <small className="text-muted">{profile.bio.length}/500 characters</small>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-secondary modern-btn" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Updating...
                      </>
                    ) : (
                      "Update Profile"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Profile
