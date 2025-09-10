"use client"

import { useState, useRef } from "react"
import { useTheme } from "../contexts/ThemeContext"

const Settings = () => {
  const {
    theme,
    customTheme,
    savedThemes,
    previewMode,
    updateTheme,
    updateCustomTheme,
    saveTheme,
    deleteSavedTheme,
    exportTheme,
    importTheme,
    startPreview,
    stopPreview,
    getThemeById,
  } = useTheme()

  const [socialMedia, setSocialMedia] = useState({
    twitter: "",
    facebook: "",
    instagram: "",
    linkedin: "",
  })

  const [showSaveThemeModal, setShowSaveThemeModal] = useState(false)
  const [saveThemeName, setSaveThemeName] = useState("")
  const [activeTab, setActiveTab] = useState("themes")
  const fileInputRef = useRef(null)
  const logoInputRef = useRef(null)
  const faviconInputRef = useRef(null)

  const themes = [
    { id: "default", name: "Default", primary: "#007bff", secondary: "#6c757d" },
    { id: "dark", name: "Dark", primary: "#343a40", secondary: "#495057" },
    { id: "green", name: "Nature", primary: "#28a745", secondary: "#20c997" },
    { id: "purple", name: "Purple", primary: "#6f42c1", secondary: "#e83e8c" },
  ]

  const fontOptions = [
    { value: "Arial, sans-serif", label: "Arial" },
    { value: "Georgia, serif", label: "Georgia" },
    { value: "'Times New Roman', serif", label: "Times New Roman" },
    { value: "'Courier New', monospace", label: "Courier New" },
    { value: "'Helvetica Neue', sans-serif", label: "Helvetica Neue" },
    { value: "'Roboto', sans-serif", label: "Roboto" },
    { value: "'Open Sans', sans-serif", label: "Open Sans" },
    { value: "'Lato', sans-serif", label: "Lato" },
  ]

  const handleThemeSelect = (themeId) => {
    updateTheme(themeId)
  }

  const handleCustomThemeChange = (property, value) => {
    updateCustomTheme({
      ...customTheme,
      [property]: value,
    })
  }

  const handleLogoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        handleCustomThemeChange("customLogo", e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFaviconUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        handleCustomThemeChange("customFavicon", e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveTheme = () => {
    if (saveThemeName.trim()) {
      saveTheme(saveThemeName, customTheme)
      setSaveThemeName("")
      setShowSaveThemeModal(false)
    }
  }

  const handleImportTheme = async (event) => {
    const file = event.target.files[0]
    if (file) {
      try {
        const importedTheme = await importTheme(file)
        updateCustomTheme(importedTheme)
        updateTheme("custom")
        alert("Theme imported successfully!")
      } catch (error) {
        alert("Error importing theme: " + error.message)
      }
    }
    event.target.value = ""
  }

  const handlePreviewTheme = (themeData) => {
    startPreview(themeData)
  }

  const handleStopPreview = () => {
    stopPreview()
  }

  const handleSocialMediaChange = (platform, value) => {
    setSocialMedia({
      ...socialMedia,
      [platform]: value,
    })
  }

  const handleSocialMediaSave = () => {
    fetch(`${process.env.REACT_APP_API_URL}/api/v1/settings/social-media`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(socialMedia),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          alert(data.message)
        }
      })
      .catch((error) => {
        console.error("Error saving social media settings:", error)
        alert("Error saving settings. Please try again.")
      })
  }

  return (
    <div className="container-fluid con-home">
    <div className="container p-3">
      {previewMode && (
        <div className="alert alert-info d-flex justify-content-between align-items-center">
          <span>🎨 Preview Mode Active - You are viewing a theme preview</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={handleStopPreview}>
            Exit Preview
          </button>
        </div>
      )}

      <div className="row">
        <div className="col-12">
          <h1>Settings</h1>
          <p className="lead">Customize your blog appearance and social media integration.</p>
        </div>
      </div>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "themes" ? "active" : ""}`}
            onClick={() => setActiveTab("themes")}
          >
            Themes & Design
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "social" ? "active" : ""}`}
            onClick={() => setActiveTab("social")}
          >
            Social Media
          </button>
        </li>
      </ul>

      {activeTab === "themes" && (
        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Theme Selection</h5>
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    accept=".json"
                    onChange={handleImportTheme}
                  />
                  <button
                    className="btn btn-sm btn-outline-secondary me-2"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Import Theme
                  </button>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => exportTheme(customTheme)}>
                    Export Current
                  </button>
                </div>
              </div>
              <div className="card-body">
                <div className="row">
                  {themes.map((themeOption) => (
                    <div key={themeOption.id} className="col-6 mb-3">
                      <div
                        className={`theme-selector p-3 rounded text-center position-relative ${theme === themeOption.id ? "active border border-primary" : ""}`}
                        style={{
                          background: `linear-gradient(135deg, ${themeOption.primary} 0%, ${themeOption.secondary} 100%)`,
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        <div onClick={() => handleThemeSelect(themeOption.id)}>
                          <strong>{themeOption.name}</strong>
                        </div>
                        <button
                          className="btn btn-sm btn-light position-absolute top-0 end-0 m-1"
                          onClick={(e) => {
                            e.stopPropagation()
                            handlePreviewTheme(getThemeById(themeOption.id))
                          }}
                          style={{ fontSize: "0.7rem" }}
                        >
                          Preview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {savedThemes.length > 0 && (
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Saved Themes</h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    {savedThemes.map((savedTheme) => (
                      <div key={savedTheme.id} className="col-6 mb-3">
                        <div className="card">
                          <div className="card-body p-2">
                            <h6 className="card-title mb-1">{savedTheme.name}</h6>
                            <small className="text-muted">{new Date(savedTheme.createdAt).toLocaleDateString()}</small>
                            <div className="mt-2">
                              <button
                                className="btn btn-sm btn-primary me-1"
                                onClick={() => {
                                  updateCustomTheme(savedTheme.data)
                                  updateTheme("custom")
                                }}
                              >
                                Apply
                              </button>
                              <button
                                className="btn btn-sm btn-outline-secondary me-1"
                                onClick={() => handlePreviewTheme(savedTheme.data)}
                              >
                                Preview
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => deleteSavedTheme(savedTheme.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="card mb-4">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Custom Theme</h5>
                <button className="btn btn-sm btn-success" onClick={() => setShowSaveThemeModal(true)}>
                  Save Theme
                </button>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="primaryColor" className="form-label">
                      Primary Color
                    </label>
                    <input
                      type="color"
                      className="form-control form-control-color"
                      id="primaryColor"
                      value={customTheme.primaryColor}
                      onChange={(e) => handleCustomThemeChange("primaryColor", e.target.value)}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="secondaryColor" className="form-label">
                      Secondary Color
                    </label>
                    <input
                      type="color"
                      className="form-control form-control-color"
                      id="secondaryColor"
                      value={customTheme.secondaryColor}
                      onChange={(e) => handleCustomThemeChange("secondaryColor", e.target.value)}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="backgroundColor" className="form-label">
                      Background Color
                    </label>
                    <input
                      type="color"
                      className="form-control form-control-color"
                      id="backgroundColor"
                      value={customTheme.backgroundColor}
                      onChange={(e) => handleCustomThemeChange("backgroundColor", e.target.value)}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="textColor" className="form-label">
                      Text Color
                    </label>
                    <input
                      type="color"
                      className="form-control form-control-color"
                      id="textColor"
                      value={customTheme.textColor}
                      onChange={(e) => handleCustomThemeChange("textColor", e.target.value)}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="headerFont" className="form-label">
                      Header Font
                    </label>
                    <select
                      className="form-select"
                      id="headerFont"
                      value={customTheme.headerFont}
                      onChange={(e) => handleCustomThemeChange("headerFont", e.target.value)}
                    >
                      {fontOptions.map((font) => (
                        <option key={font.value} value={font.value}>
                          {font.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="bodyFont" className="form-label">
                      Body Font
                    </label>
                    <select
                      className="form-select"
                      id="bodyFont"
                      value={customTheme.bodyFont}
                      onChange={(e) => handleCustomThemeChange("bodyFont", e.target.value)}
                    >
                      {fontOptions.map((font) => (
                        <option key={font.value} value={font.value}>
                          {font.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="fontSize" className="form-label">
                      Font Size
                    </label>
                    <select
                      className="form-select"
                      id="fontSize"
                      value={customTheme.fontSize}
                      onChange={(e) => handleCustomThemeChange("fontSize", e.target.value)}
                    >
                      <option value="14px">Small (14px)</option>
                      <option value="16px">Medium (16px)</option>
                      <option value="18px">Large (18px)</option>
                      <option value="20px">Extra Large (20px)</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="borderRadius" className="form-label">
                      Border Radius
                    </label>
                    <select
                      className="form-select"
                      id="borderRadius"
                      value={customTheme.borderRadius}
                      onChange={(e) => handleCustomThemeChange("borderRadius", e.target.value)}
                    >
                      <option value="0">None (0px)</option>
                      <option value="0.25rem">Small (4px)</option>
                      <option value="0.375rem">Medium (6px)</option>
                      <option value="0.5rem">Large (8px)</option>
                      <option value="1rem">Extra Large (16px)</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Custom Logo</label>
                    <input
                      type="file"
                      ref={logoInputRef}
                      style={{ display: "none" }}
                      accept="image/*"
                      onChange={handleLogoUpload}
                    />
                    <div className="d-flex align-items-center">
                      <button className="btn btn-outline-secondary me-2" onClick={() => logoInputRef.current?.click()}>
                        Upload Logo
                      </button>
                      {customTheme.customLogo && (
                        <img
                          src={customTheme.customLogo || "/placeholder.svg"}
                          alt="Custom Logo"
                          style={{ height: "30px", maxWidth: "100px", objectFit: "contain" }}
                        />
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Custom Favicon</label>
                    <input
                      type="file"
                      ref={faviconInputRef}
                      style={{ display: "none" }}
                      accept="image/*"
                      onChange={handleFaviconUpload}
                    />
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-outline-secondary me-2"
                        onClick={() => faviconInputRef.current?.click()}
                      >
                        Upload Favicon
                      </button>
                      {customTheme.customFavicon && (
                        <img
                          src={customTheme.customFavicon || "/placeholder.svg"}
                          alt="Custom Favicon"
                          style={{ height: "16px", width: "16px", objectFit: "contain" }}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="customCSS" className="form-label">
                    Custom CSS
                  </label>
                  <textarea
                    className="form-control"
                    id="customCSS"
                    rows="6"
                    value={customTheme.customCSS}
                    onChange={(e) => handleCustomThemeChange("customCSS", e.target.value)}
                    placeholder="/* Add your custom CSS here */"
                  />
                </div>

                <div className="d-flex gap-2">
                  <button className="btn btn-primary" onClick={() => updateTheme("custom")}>
                    Apply Custom Theme
                  </button>
                  <button className="btn btn-outline-secondary" onClick={() => handlePreviewTheme(customTheme)}>
                    Preview Theme
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Social Media Integration</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="twitter" className="form-label">
                    Twitter Username
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">@</span>
                    <input
                      type="text"
                      className="form-control"
                      id="twitter"
                      value={socialMedia.twitter}
                      onChange={(e) => handleSocialMediaChange("twitter", e.target.value)}
                      placeholder="username"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="facebook" className="form-label">
                    Facebook Page URL
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id="facebook"
                    value={socialMedia.facebook}
                    onChange={(e) => handleSocialMediaChange("facebook", e.target.value)}
                    placeholder="https://facebook.com/yourpage"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="instagram" className="form-label">
                    Instagram Username
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">@</span>
                    <input
                      type="text"
                      className="form-control"
                      id="instagram"
                      value={socialMedia.instagram}
                      onChange={(e) => handleSocialMediaChange("instagram", e.target.value)}
                      placeholder="username"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="linkedin" className="form-label">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id="linkedin"
                    value={socialMedia.linkedin}
                    onChange={(e) => handleSocialMediaChange("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <button className="btn btn-primary" onClick={handleSocialMediaSave}>
                  Save Social Media Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "social" && (
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Social Media Integration</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="twitter" className="form-label">
                    Twitter Username
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">@</span>
                    <input
                      type="text"
                      className="form-control"
                      id="twitter"
                      value={socialMedia.twitter}
                      onChange={(e) => handleSocialMediaChange("twitter", e.target.value)}
                      placeholder="username"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="facebook" className="form-label">
                    Facebook Page URL
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id="facebook"
                    value={socialMedia.facebook}
                    onChange={(e) => handleSocialMediaChange("facebook", e.target.value)}
                    placeholder="https://facebook.com/yourpage"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="instagram" className="form-label">
                    Instagram Username
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">@</span>
                    <input
                      type="text"
                      className="form-control"
                      id="instagram"
                      value={socialMedia.instagram}
                      onChange={(e) => handleSocialMediaChange("instagram", e.target.value)}
                      placeholder="username"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="linkedin" className="form-label">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id="linkedin"
                    value={socialMedia.linkedin}
                    onChange={(e) => handleSocialMediaChange("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <button className="btn btn-primary" onClick={handleSocialMediaSave}>
                  Save Social Media Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSaveThemeModal && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Save Theme</h5>
                <button type="button" className="btn-close" onClick={() => setShowSaveThemeModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="themeName" className="form-label">
                    Theme Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="themeName"
                    value={saveThemeName}
                    onChange={(e) => setSaveThemeName(e.target.value)}
                    placeholder="Enter theme name..."
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowSaveThemeModal(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSaveTheme}
                  disabled={!saveThemeName.trim()}
                >
                  Save Theme
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  )
}

export default Settings
