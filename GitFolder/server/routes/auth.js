const express = require("express")
const jwt = require("jsonwebtoken")
const { body, validationResult } = require("express-validator")
const User = require("../models/User")
const auth = require("../middleware/auth")

const router = express.Router()

// Sign Up
router.post(
  "/signup",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6 }),
    body("firstName").trim().isLength({ min: 2 }).withMessage("First name must be at least 2 characters"),
    body("lastName").trim().isLength({ min: 2 }).withMessage("Last name must be at least 2 characters"),
    body("phoneNumber").isMobilePhone().withMessage("Please provide a valid phone number"),
    body("dateOfBirth").isISO8601().withMessage("Please provide a valid date of birth"),
    body("gender").isIn(["male", "female", "other", "prefer-not-to-say"]).withMessage("Please select a valid gender"),
    body("country").trim().isLength({ min: 2 }).withMessage("Country is required"),
    body("city").trim().isLength({ min: 2 }).withMessage("City is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          error: "Invalid request body",
          details: errors.array(),
        })
      }

      const {
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
        dateOfBirth,
        gender,
        country,
        city,
        occupation,
        interests,
      } = req.body

      // Check if user exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" })
      }

      const user = new User({
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
        dateOfBirth,
        gender,
        country,
        city,
        occupation: occupation || "",
        interests: interests || [],
        name: `${firstName} ${lastName}`, // Auto-generate full name
      })
      await user.save()

      res.status(201).json({ message: "User created successfully" })
    } catch (error) {
      console.error("Registration error:", error)
      res.status(500).json({ error: "Server error" })
    }
  },
)

// Log In
router.post("/login", [body("email").isEmail().normalizeEmail(), body("password").exists()], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Invalid credentials" })
    }

    const { email, password } = req.body

    // Check user exists
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })

    res.json({ token, user: { id: user._id, email: user.email, name: user.name } })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Get current user
router.get("/me", auth, async (req, res) => {
  res.json(req.user)
})

// Update user profile
router.put("/profile", auth, async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      country,
      city,
      occupation,
      interests,
      bio,
      avatar,
    } = req.body

    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }

    // Update user fields
    if (firstName) user.firstName = firstName
    if (lastName) user.lastName = lastName
    if (email) user.email = email
    if (phoneNumber) user.phoneNumber = phoneNumber
    if (dateOfBirth) user.dateOfBirth = dateOfBirth
    if (gender) user.gender = gender
    if (country) user.country = country
    if (city) user.city = city
    if (occupation !== undefined) user.occupation = occupation
    if (interests) user.interests = interests
    if (bio !== undefined) user.bio = bio
    if (avatar) user.avatar = avatar

    // Update full name
    if (firstName || lastName) {
      user.name = `${user.firstName} ${user.lastName}`
    }

    await user.save()

    // Return updated user without password
    const updatedUser = await User.findById(user._id).select("-password")

    res.json({
      message: "Profile updated successfully",
      user: updatedUser,
    })
  } catch (error) {
    console.error("Profile update error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
