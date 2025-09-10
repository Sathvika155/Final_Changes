const express = require("express")
const User = require("../models/User")
const router = express.Router()

// Get all authors
router.get("/", async (req, res) => {
  try {
    const authors = await User.find({}, "_id name email") // only return _id, name, email
    res.json(authors)
  } catch (error) {
    console.error("Error fetching authors:", error)
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
