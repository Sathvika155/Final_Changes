const express = require("express")
const router = express.Router()
const User = require("../models/User")
const auth = require("../middleware/auth")

// @route   GET /api/v1/settings
// @desc    Get user settings
// @access  Private
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")

    const settings = {
      socialMedia: user.socialMedia || {
        twitter: "",
        facebook: "",
        instagram: "",
        linkedin: "",
      },
      theme: user.theme || "default",
      customTheme: user.customTheme || {},
      notifications: user.notifications || {
        email: true,
        push: true,
        comments: true,
        likes: true,
      },
    }

    res.json(settings)
  } catch (error) {
    console.error("Error fetching settings:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// @route   PUT /api/v1/settings
// @desc    Update user settings
// @access  Private
router.put("/", auth, async (req, res) => {
  try {
    const { socialMedia, theme, customTheme, notifications } = req.body

    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Update settings
    if (socialMedia) user.socialMedia = socialMedia
    if (theme) user.theme = theme
    if (customTheme) user.customTheme = customTheme
    if (notifications) user.notifications = notifications

    await user.save()

    res.json({
      message: "Settings updated successfully",
      settings: {
        socialMedia: user.socialMedia,
        theme: user.theme,
        customTheme: user.customTheme,
        notifications: user.notifications,
      },
    })
  } catch (error) {
    console.error("Error updating settings:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// @route   PUT /api/v1/settings/social-media
// @desc    Update social media settings
// @access  Private
router.put("/social-media", auth, async (req, res) => {
  try {
    const { twitter, facebook, instagram, linkedin } = req.body

    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    user.socialMedia = {
      twitter: twitter || "",
      facebook: facebook || "",
      instagram: instagram || "",
      linkedin: linkedin || "",
    }

    await user.save()

    res.json({
      message: "Social media settings updated successfully",
      socialMedia: user.socialMedia,
    })
  } catch (error) {
    console.error("Error updating social media settings:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// @route   PUT /api/v1/settings/theme
// @desc    Update theme settings
// @access  Private
router.put("/theme", auth, async (req, res) => {
  try {
    const { theme, customTheme } = req.body

    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (theme) user.theme = theme
    if (customTheme) user.customTheme = customTheme

    await user.save()

    res.json({
      message: "Theme settings updated successfully",
      theme: user.theme,
      customTheme: user.customTheme,
    })
  } catch (error) {
    console.error("Error updating theme settings:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
