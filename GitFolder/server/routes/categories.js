const express = require("express")
const Category = require("../models/Category")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().populate("author", "username").sort({ createdAt: -1 })

    res.json({
      success: true,
      categories,
      count: categories.length,
    })
  } catch (error) {
    console.error("Error fetching categories:", error)
    res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    })
  }
})

// Create new category
router.post("/", auth, async (req, res) => {
  try {
    const { name } = req.body

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      })
    }

    const existingCategory = await Category.findOne({
      name: name.trim().toLowerCase(),
    })

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      })
    }

    const category = new Category({
      name: name.trim(),
      author: req.user.id,
    })

    await category.save()
    await category.populate("author", "username")

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    })
  } catch (error) {
    console.error("Error creating category:", error)
    res.status(500).json({
      success: false,
      message: "Failed to create category",
    })
  }
})

// Update category
router.put("/:id", auth, async (req, res) => {
  try {
    const { name } = req.body
    const categoryId = req.params.id

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      })
    }

    const category = await Category.findById(categoryId)
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      })
    }

    // Check if user owns the category
    if (category.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this category",
      })
    }

    const existingCategory = await Category.findOne({
      name: name.trim().toLowerCase(),
      _id: { $ne: categoryId },
    })

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category name already exists",
      })
    }

    category.name = name.trim()
    await category.save()
    await category.populate("author", "username")

    res.json({
      success: true,
      message: "Category updated successfully",
      category,
    })
  } catch (error) {
    console.error("Error updating category:", error)
    res.status(500).json({
      success: false,
      message: "Failed to update category",
    })
  }
})

// Delete category
router.delete("/:id", auth, async (req, res) => {
  try {
    const categoryId = req.params.id

    const category = await Category.findById(categoryId)
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      })
    }

    // Check if user owns the category
    if (category.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this category",
      })
    }

    await Category.findByIdAndDelete(categoryId)

    res.json({
      success: true,
      message: "Category deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting category:", error)
    res.status(500).json({
      success: false,
      message: "Failed to delete category",
    })
  }
})

module.exports = router
