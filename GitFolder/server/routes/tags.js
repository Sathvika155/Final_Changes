const express = require("express")
const Tag = require("../models/Tag")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all tags
router.get("/", async (req, res) => {
  try {
    const tags = await Tag.find().populate("author", "username").sort({ createdAt: -1 })

    res.json({
      success: true,
      tags,
      count: tags.length,
    })
  } catch (error) {
    console.error("Error fetching tags:", error)
    res.status(500).json({
      success: false,
      message: "Failed to fetch tags",
    })
  }
})

// Create new tag
router.post("/", auth, async (req, res) => {
  try {
    const { name } = req.body

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Tag name is required",
      })
    }

    const existingTag = await Tag.findOne({
      name: name.trim().toLowerCase(),
    })

    if (existingTag) {
      return res.status(400).json({
        success: false,
        message: "Tag already exists",
      })
    }

    const tag = new Tag({
      name: name.trim(),
      author: req.user.id,
    })

    await tag.save()
    await tag.populate("author", "username")

    res.status(201).json({
      success: true,
      message: "Tag created successfully",
      tag,
    })
  } catch (error) {
    console.error("Error creating tag:", error)
    res.status(500).json({
      success: false,
      message: "Failed to create tag",
    })
  }
})

// Update tag
router.put("/:id", auth, async (req, res) => {
  try {
    const { name } = req.body
    const tagId = req.params.id

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Tag name is required",
      })
    }

    const tag = await Tag.findById(tagId)
    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found",
      })
    }

    // Check if user owns the tag
    if (tag.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this tag",
      })
    }

    const existingTag = await Tag.findOne({
      name: name.trim().toLowerCase(),
      _id: { $ne: tagId },
    })

    if (existingTag) {
      return res.status(400).json({
        success: false,
        message: "Tag name already exists",
      })
    }

    tag.name = name.trim()
    await tag.save()
    await tag.populate("author", "username")

    res.json({
      success: true,
      message: "Tag updated successfully",
      tag,
    })
  } catch (error) {
    console.error("Error updating tag:", error)
    res.status(500).json({
      success: false,
      message: "Failed to update tag",
    })
  }
})

// Delete tag
router.delete("/:id", auth, async (req, res) => {
  try {
    const tagId = req.params.id

    const tag = await Tag.findById(tagId)
    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found",
      })
    }

    // Check if user owns the tag
    if (tag.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this tag",
      })
    }

    await Tag.findByIdAndDelete(tagId)

    res.json({
      success: true,
      message: "Tag deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting tag:", error)
    res.status(500).json({
      success: false,
      message: "Failed to delete tag",
    })
  }
})

module.exports = router
