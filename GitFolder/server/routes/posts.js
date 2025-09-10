const express = require("express")
const { body, validationResult } = require("express-validator")
const multer = require("multer")
const path = require("path")
const fs = require("fs")
const Post = require("../models/Post")
const auth = require("../middleware/auth")

const router = express.Router()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = "uploads/media/"
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true })
    }
    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname))
  },
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = {
    "image/jpeg": "image",
    "image/jpg": "image",
    "image/png": "image",
    "image/gif": "image",
    "image/webp": "image",
    "video/mp4": "video",
    "video/webm": "video",
    "video/ogg": "video",
    "audio/mp3": "audio",
    "audio/wav": "audio",
    "audio/ogg": "audio",
    "application/pdf": "document",
    "application/msword": "document",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "document",
  }

  if (allowedTypes[file.mimetype]) {
    cb(null, true)
  } else {
    cb(new Error("Unsupported file type"), false)
  }
}

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
})

router.post("/upload", auth, upload.array("media", 5), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files uploaded" })
    }

    const allowedTypes = {
      "image/jpeg": "image",
      "image/jpg": "image",
      "image/png": "image",
      "image/gif": "image",
      "image/webp": "image",
      "video/mp4": "video",
      "video/webm": "video",
      "video/ogg": "video",
      "audio/mp3": "audio",
      "audio/wav": "audio",
      "audio/ogg": "audio",
      "application/pdf": "document",
      "application/msword": "document",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "document",
    }

    const uploadedFiles = req.files.map((file) => ({
      type: allowedTypes[file.mimetype],
      url: `${req.protocol}://${req.get("host")}/uploads/media/${file.filename}`,
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimeType: file.mimetype,
      uploadedAt: new Date(),
    }))

    res.json({
      message: "Files uploaded successfully",
      files: uploadedFiles,
    })
  } catch (error) {
    console.error("Upload error:", error)
    res.status(500).json({ error: "File upload failed" })
  }
})

// Get all posts
router.get("/", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      tag,
      author,
      status,
      sortBy = "publishDate",
      sortOrder = "desc",
      dateFrom,
      dateTo,
    } = req.query

    const query = {}

    if (author) {
      query.author = author
    } else {
      query.$or = [{ status: "published" }, { status: "scheduled", scheduledPublishDate: { $lte: new Date() } }]
    }

    if (status && author) {
      query.status = status
      delete query.$or // Remove the public filter if author is specified
    }

    if (search) {
      query.$or = [{ title: { $regex: search, $options: "i" } }, { content: { $regex: search, $options: "i" } }]
    }

    if (category) {
      query.categories = category
    }

    if (tag) {
      query.tags = tag
    }

    if (dateFrom || dateTo) {
      query.publishDate = {}
      if (dateFrom) {
        query.publishDate.$gte = new Date(dateFrom)
      }
      if (dateTo) {
        query.publishDate.$lte = new Date(dateTo)
      }
    }

    let sortOptions = {}
    switch (sortBy) {
      case "views":
        sortOptions = { views: sortOrder === "asc" ? 1 : -1 }
        break
      case "likes":
        sortOptions = { likesCount: sortOrder === "asc" ? 1 : -1 }
        break
      case "publishDate":
      case "date":
        sortOptions = { publishDate: sortOrder === "asc" ? 1 : -1 }
        break
      case "title":
        sortOptions = { title: sortOrder === "asc" ? 1 : -1 }
        break
      default:
        sortOptions = { publishDate: -1 }
    }

    let posts
    if (sortBy === "likes") {
      posts = await Post.aggregate([
        { $match: query },
        {
          $addFields: {
            likesCount: { $size: "$likes" },
          },
        },
        { $sort: sortOptions },
        { $skip: (page - 1) * limit },
        { $limit: limit * 1 },
        {
          $lookup: {
            from: "users",
            localField: "author",
            foreignField: "_id",
            as: "author",
            pipeline: [{ $project: { name: 1, email: 1 } }],
          },
        },
        {
          $lookup: {
            from: "categories",
            localField: "categories",
            foreignField: "_id",
            as: "categories",
            pipeline: [{ $project: { name: 1, color: 1 } }],
          },
        },
        {
          $lookup: {
            from: "tags",
            localField: "tags",
            foreignField: "_id",
            as: "tags",
            pipeline: [{ $project: { name: 1 } }],
          },
        },
        {
          $addFields: {
            author: { $arrayElemAt: ["$author", 0] },
          },
        },
      ])
    } else {
      posts = await Post.find(query)
        .populate("author", "name email")
        .populate("categories", "name color")
        .populate("tags", "name")
        .sort(sortOptions)
        .limit(limit * 1)
        .skip((page - 1) * limit)
    }

    const total = await Post.countDocuments(query)

    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    })
  } catch (error) {
    console.error("Error fetching posts:", error)
    res.status(500).json({ error: "Server error" })
  }
})

router.get("/scheduled", auth, async (req, res) => {
  try {
    const scheduledPosts = await Post.find({
      author: req.user._id,
      status: "scheduled",
      isScheduled: true,
    })
      .populate("author", "name email")
      .populate("categories", "name color")
      .populate("tags", "name")
      .sort({ scheduledPublishDate: 1 })

    res.json({ posts: scheduledPosts })
  } catch (error) {
    console.error("Error fetching scheduled posts:", error)
    res.status(500).json({ error: "Server error" })
  }
})

router.post("/publish-scheduled", auth, async (req, res) => {
  try {
    const publishedCount = await Post.publishScheduledPosts()
    res.json({
      message: `Published ${publishedCount} scheduled posts`,
      count: publishedCount,
    })
  } catch (error) {
    console.error("Error publishing scheduled posts:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get single post
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "name email avatar")
      .populate("categories", "name color")
      .populate("tags", "name")

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    if (post.status === "scheduled" && post.scheduledPublishDate > new Date()) {
      // Only allow author to view scheduled posts
      if (!req.user || post.author._id.toString() !== req.user._id.toString()) {
        return res.status(404).json({ error: "Post not found" })
      }
    }

    res.json(post)
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Separate route for incrementing views
router.put("/:id/view", async (req, res) => {
  try {
    const clientIP =
      req.ip ||
      req.connection.remoteAddress ||
      req.socket.remoteAddress ||
      (req.connection.socket ? req.connection.socket.remoteAddress : null)

    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
    const recentView = post.viewHistory?.find((view) => view.ip === clientIP && view.timestamp > oneHourAgo)

    if (!recentView) {
      post.views += 1

      // Initialize viewHistory if it doesn't exist
      if (!post.viewHistory) {
        post.viewHistory = []
      }

      // Add this view to history
      post.viewHistory.push({
        ip: clientIP,
        timestamp: new Date(),
      })

      // Keep only last 100 view records to prevent database bloat
      if (post.viewHistory.length > 100) {
        post.viewHistory = post.viewHistory.slice(-100)
      }

      await post.save()
    }

    res.json({ message: "View incremented", views: post.views })
  } catch (error) {
    console.error("Error incrementing view:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Like/unlike functionality for posts
router.post("/:id/like", auth, async (req, res) => {
  try {
    console.log(`👍 Like request for post: ${req.params.id} by user: ${req.user._id}`)

    const post = await Post.findById(req.params.id)
    if (!post) {
      console.log(`❌ Post not found: ${req.params.id}`)
      return res.status(404).json({ error: "Post not found" })
    }

    // Check if user is trying to like their own post
    if (post.author.toString() === req.user._id.toString()) {
      console.log(`❌ User trying to like own post: ${req.params.id}`)
      return res.status(400).json({ error: "Cannot like your own post" })
    }

    const userId = req.user._id
    const hasLiked = post.likes.includes(userId)

    if (hasLiked) {
      // Remove like
      post.likes = post.likes.filter((id) => id.toString() !== userId.toString())
      console.log(`👍 Removed like from post: ${req.params.id}`)
    } else {
      // Add like
      post.likes.push(userId)
      console.log(`👍 Added like to post: ${req.params.id}`)
    }

    await post.save()

    res.json({
      message: hasLiked ? "Like removed" : "Post liked",
      likes: post.likes,
      likesCount: post.likes.length,
      hasUserLiked: !hasLiked,
    })
  } catch (error) {
    console.error("Error liking post:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Create post
router.post(
  "/",
  auth,
  [
    body("title").notEmpty().trim().withMessage("Title is required"),
    body("content").notEmpty().withMessage("Content is required"),
    body("excerpt").optional().trim(),
    body("categories").optional().isArray().withMessage("Categories must be an array"),
    body("tags").optional().isArray().withMessage("Tags must be an array"),
    body("status").optional().isIn(["draft", "published", "scheduled"]).withMessage("Invalid status"),
    body("scheduledPublishDate")
      .optional({ nullable: true })
      .custom((value, { req }) => {
        if (req.body.status === "scheduled") {
          if (!value) {
            throw new Error("Scheduled publish date is required when status is scheduled")
          }
          const date = new Date(value)
          if (isNaN(date.getTime())) {
            throw new Error("Invalid scheduled publish date format")
          }
          if (date <= new Date()) {
            throw new Error("Scheduled publish date must be in the future")
          }
        }
        return true
      }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        console.log("Validation errors:", errors.array()) // Debug log
        return res.status(400).json({
          error: "Validation failed",
          details: errors.array(),
        })
      }

      console.log("Received request body:", req.body) // Debug log

      const { title, content, excerpt, categories, tags, media, status, publishDate, scheduledPublishDate } = req.body

      // Validate media if provided
      if (media && Array.isArray(media)) {
        const allowedTypes = ["image", "video", "audio", "document"]
        const maxFileSize = 10 * 1024 * 1024 // 10MB

        for (const mediaItem of media) {
          if (!allowedTypes.includes(mediaItem.type)) {
            return res.status(400).json({
              error: `Unsupported media type: ${mediaItem.type}`,
            })
          }
          if (mediaItem.size > maxFileSize) {
            return res.status(400).json({
              error: `File too large: ${mediaItem.originalName}. Maximum size is 10MB`,
            })
          }
        }
      }

      // Prepare post data
      const postData = {
        title: title.trim(),
        content,
        author: req.user._id,
        status: status || "draft",
      }

      // Add optional fields only if they exist and are valid
      if (excerpt && excerpt.trim()) {
        postData.excerpt = excerpt.trim()
      }

      if (categories && Array.isArray(categories) && categories.length > 0) {
        postData.categories = categories
      }

      if (tags && Array.isArray(tags) && tags.length > 0) {
        postData.tags = tags
      }

      if (media && Array.isArray(media) && media.length > 0) {
        postData.media = media
      }

      // Handle scheduling
      if (status === "scheduled" && scheduledPublishDate) {
        const scheduleDate = new Date(scheduledPublishDate)
        postData.scheduledPublishDate = scheduleDate
        postData.isScheduled = true
        postData.publishDate = scheduleDate
      } else if (status === "published") {
        postData.publishDate = publishDate ? new Date(publishDate) : new Date()
        postData.isScheduled = false
      }

      console.log("Creating post with data:", postData) // Debug log

      const post = new Post(postData)
      await post.save()
      await post.populate("author", "name email")

      res.status(201).json({
        message: "Post created successfully",
        post,
      })
    } catch (error) {
      console.error("Error creating post:", error)

      // Handle mongoose validation errors
      if (error.name === "ValidationError") {
        const validationErrors = Object.values(error.errors).map((err) => ({
          field: err.path,
          message: err.message,
        }))
        return res.status(400).json({
          error: "Validation failed",
          details: validationErrors,
        })
      }

      // Handle duplicate key errors
      if (error.code === 11000) {
        return res.status(400).json({
          error: "Duplicate entry",
          details: "A post with similar data already exists",
        })
      }

      res.status(500).json({ error: "Server error" })
    }
  },
)

// Update post
router.put(
  "/:id",
  auth,
  [
    body("scheduledPublishDate")
      .optional({ nullable: true })
      .custom((value, { req }) => {
        if (req.body.status === "scheduled") {
          if (!value) {
            throw new Error("Scheduled publish date is required when status is scheduled")
          }
          const date = new Date(value)
          if (isNaN(date.getTime())) {
            throw new Error("Invalid scheduled publish date format")
          }
          if (date <= new Date()) {
            throw new Error("Scheduled publish date must be in the future")
          }
        }
        return true
      }),
  ],
  async (req, res) => {
    try {
      const post = await Post.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ error: "Post not found" })
      }

      if (post.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: "Not authorized" })
      }

      const { title, content, categories, tags, media, status, scheduledPublishDate } = req.body

      if (media && Array.isArray(media)) {
        const allowedTypes = ["image", "video", "audio", "document"]
        const maxFileSize = 10 * 1024 * 1024 // 10MB

        for (const mediaItem of media) {
          if (!allowedTypes.includes(mediaItem.type)) {
            return res.status(400).json({
              error: `Unsupported media type: ${mediaItem.type}`,
            })
          }
          if (mediaItem.size > maxFileSize) {
            return res.status(400).json({
              error: `File too large: ${mediaItem.originalName}. Maximum size is 10MB`,
            })
          }
        }
      }

      post.title = title || post.title
      post.content = content || post.content
      post.categories = categories || post.categories
      post.tags = tags || post.tags
      post.media = media || post.media

      if (status) {
        post.status = status

        if (status === "scheduled" && scheduledPublishDate) {
          const scheduleDate = new Date(scheduledPublishDate)
          post.scheduledPublishDate = scheduleDate
          post.isScheduled = true
          post.publishDate = scheduleDate
        } else if (status === "published") {
          post.isScheduled = false
          if (!post.publishDate || post.publishDate > new Date()) {
            post.publishDate = new Date()
          }
        }
      }

      await post.save()

      res.json({ message: "Post updated successfully", post })
    } catch (error) {
      console.error("Error updating post:", error)
      res.status(500).json({ error: "Server error" })
    }
  },
)

// Delete post
router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Not authorized" })
    }

    await Post.findByIdAndDelete(req.params.id)

    res.json({ message: "Post deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// router.get("/authors-performance", async (req, res) => {
//   try {
//     const authorsPerformance = await Post.aggregate([
//       {
//         $group: {
//           _id: "$author",
//           totalViews: { $sum: "$views" },
//           totalLikes: { $sum: { $size: "$likes" } },
//           totalPosts: { $sum: 1 },
//         },
//       },
//       {
//         $lookup: {
//           from: "users",
//           localField: "_id",
//           foreignField: "_id",
//           as: "author",
//         },
//       },
//       {
//         $unwind: "$author",
//       },
//       {
//         $project: {
//           _id: 0,
//           authorId: "$author._id",
//           authorName: "$author.name",
//           totalViews: 1,
//           totalLikes: 1,
//           totalPosts: 1,
//         },
//       },
//       { $sort: { totalViews: -1 } },
//     ])

//     res.json(authorsPerformance)
//   } catch (error) {
//     console.error("Error fetching authors performance:", error)
//     res.status(500).json({ error: "Server error" })
//   }
// })
//IMP
// router.get("/authors-performance", async (req, res) => {
//   try {
//     const authorsPerformance = await Post.aggregate([
//       {
//         $group: {
//           _id: "$author",
//           totalViews: { $sum: { $ifNull: ["$views", 0] } }, // handles null
//           totalPosts: { $sum: 1 },
//         },
//       },
//       {
//         $lookup: {
//           from: "users", // matches your collection
//           localField: "_id",
//           foreignField: "_id",
//           as: "authorDetails",
//         },
//       },
//       { $unwind: { path: "$authorDetails", preserveNullAndEmptyArrays: true } },
//       {
//         $project: {
//           authorId: "$_id",
//           authorName: { $ifNull: ["$authorDetails.name", "Unknown"] },
//           totalViews: 1,
//           totalPosts: 1,
//           _id: 0,
//         },
//       },
//     ])

//     console.log("✅ Aggregated Data:", authorsPerformance)
//     res.json(authorsPerformance)
//   } catch (error) {
//     console.error("❌ Error in authors-performance route:", error)
//     res.status(500).json({ error: "Server error", details: error.message })
//   }
// })


module.exports = router
