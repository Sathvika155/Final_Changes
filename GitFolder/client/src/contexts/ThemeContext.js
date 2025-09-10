"use client"

import { createContext, useState, useContext, useEffect } from "react"

const ThemeContext = createContext()

export const useTheme = () => {
  return useContext(ThemeContext)
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("default")
  const [customTheme, setCustomTheme] = useState({
    primaryColor: "#007bff",
    secondaryColor: "#6c757d",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
    textColor: "#212529",
    headerFont: "Arial, sans-serif",
    bodyFont: "Arial, sans-serif",
    fontSize: "16px",
    lineHeight: "1.5",
    borderRadius: "0.375rem",
    customLogo: null,
    customFavicon: null,
    customCSS: "",
    layoutStyle: "default",
  })

  const [savedThemes, setSavedThemes] = useState([])
  const [previewMode, setPreviewMode] = useState(false)
  const [previewTheme, setPreviewTheme] = useState(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem("blogify-theme")
    const savedCustomTheme = localStorage.getItem("blogify-custom-theme")
    const savedThemesList = localStorage.getItem("blogify-saved-themes")

    if (savedTheme) {
      setTheme(savedTheme)
    }

    if (savedCustomTheme) {
      setCustomTheme(JSON.parse(savedCustomTheme))
    }

    if (savedThemesList) {
      setSavedThemes(JSON.parse(savedThemesList))
    }
  }, [])

  useEffect(() => {
    const currentTheme = previewMode ? previewTheme : theme === "custom" ? customTheme : getThemeById(theme)
    if (currentTheme) {
      applyThemeStyles(currentTheme)
    }
  }, [theme, customTheme, previewMode, previewTheme])

  const getThemeById = (themeId) => {
    const themes = {
      default: {
        primaryColor: "#007bff",
        secondaryColor: "#6c757d",
        backgroundColor: "#ffffff",
        textColor: "#212529",
        fontFamily: "Arial, sans-serif",
        headerFont: "Arial, sans-serif",
        bodyFont: "Arial, sans-serif",
        fontSize: "16px",
        lineHeight: "1.5",
        borderRadius: "0.375rem",
      },
      dark: {
        primaryColor: "#343a40",
        secondaryColor: "#495057",
        backgroundColor: "#212529",
        textColor: "#ffffff",
        fontFamily: "Arial, sans-serif",
        headerFont: "Arial, sans-serif",
        bodyFont: "Arial, sans-serif",
        fontSize: "16px",
        lineHeight: "1.5",
        borderRadius: "0.375rem",
      },
      green: {
        primaryColor: "#28a745",
        secondaryColor: "#20c997",
        backgroundColor: "#f8fff9",
        textColor: "#155724",
        fontFamily: "Georgia, serif",
        headerFont: "Georgia, serif",
        bodyFont: "Georgia, serif",
        fontSize: "16px",
        lineHeight: "1.6",
        borderRadius: "0.5rem",
      },
      purple: {
        primaryColor: "#6f42c1",
        secondaryColor: "#e83e8c",
        backgroundColor: "#faf8ff",
        textColor: "#4a154b",
        fontFamily: "'Times New Roman', serif",
        headerFont: "'Times New Roman', serif",
        bodyFont: "'Times New Roman', serif",
        fontSize: "16px",
        lineHeight: "1.5",
        borderRadius: "0.25rem",
      },
    }
    return themes[themeId] || themes.default
  }

  const applyThemeStyles = (themeData) => {
    const root = document.documentElement
    root.style.setProperty("--bs-primary", themeData.primaryColor)
    root.style.setProperty("--bs-secondary", themeData.secondaryColor)
    root.style.setProperty("--bs-body-bg", themeData.backgroundColor)
    root.style.setProperty("--bs-body-color", themeData.textColor)
    root.style.setProperty("--bs-border-radius", themeData.borderRadius)

    document.body.style.fontFamily = themeData.bodyFont || themeData.fontFamily
    document.body.style.fontSize = themeData.fontSize
    document.body.style.lineHeight = themeData.lineHeight
    document.body.style.backgroundColor = themeData.backgroundColor
    document.body.style.color = themeData.textColor

    // Apply header font to headings
    const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6")
    headings.forEach((heading) => {
      heading.style.fontFamily = themeData.headerFont || themeData.fontFamily
    })

    // Apply custom CSS if available
    if (themeData.customCSS) {
      let customStyleElement = document.getElementById("custom-theme-styles")
      if (!customStyleElement) {
        customStyleElement = document.createElement("style")
        customStyleElement.id = "custom-theme-styles"
        document.head.appendChild(customStyleElement)
      }
      customStyleElement.textContent = themeData.customCSS
    }
  }

  const updateTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem("blogify-theme", newTheme)
  }

  const updateCustomTheme = (newCustomTheme) => {
    setCustomTheme(newCustomTheme)
    localStorage.setItem("blogify-custom-theme", JSON.stringify(newCustomTheme))
  }

  const saveTheme = (themeName, themeData) => {
    const newSavedTheme = {
      id: Date.now(),
      name: themeName,
      data: themeData,
      createdAt: new Date().toISOString(),
    }
    const updatedSavedThemes = [...savedThemes, newSavedTheme]
    setSavedThemes(updatedSavedThemes)
    localStorage.setItem("blogify-saved-themes", JSON.stringify(updatedSavedThemes))
  }

  const deleteSavedTheme = (themeId) => {
    const updatedSavedThemes = savedThemes.filter((theme) => theme.id !== themeId)
    setSavedThemes(updatedSavedThemes)
    localStorage.setItem("blogify-saved-themes", JSON.stringify(updatedSavedThemes))
  }

  const exportTheme = (themeData) => {
    const exportData = {
      version: "1.0",
      theme: themeData,
      exportedAt: new Date().toISOString(),
    }
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `blogify-theme-${Date.now()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importTheme = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importData = JSON.parse(e.target.result)
          if (importData.theme) {
            resolve(importData.theme)
          } else {
            reject(new Error("Invalid theme file format"))
          }
        } catch (error) {
          reject(new Error("Failed to parse theme file"))
        }
      }
      reader.onerror = () => reject(new Error("Failed to read file"))
      reader.readAsText(file)
    })
  }

  const startPreview = (themeData) => {
    setPreviewTheme(themeData)
    setPreviewMode(true)
  }

  const stopPreview = () => {
    setPreviewMode(false)
    setPreviewTheme(null)
  }

  const value = {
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
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
