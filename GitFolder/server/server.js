const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")
const path = require("path")
const cron = require("node-cron")

const Post = require("./models/Post")
const Category = require("./models/Category")
const Tag = require("./models/Tag")
const User = require("./models/User")
const Comment = require("./models/Comment")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.use("/api/v1/auth", require("./routes/auth"))
app.use("/api/v1/posts", require("./routes/posts"))
app.use("/api/v1/comments", require("./routes/comments"))
app.use("/api/v1/categories", require("./routes/categories"))
app.use("/api/v1/tags", require("./routes/tags"))
app.use("/api/v1/settings", require("./routes/settings"))
app.use("/api/v1/analytics", require("./routes/analytics"))
app.use("/api/v1/users", require("./routes/users"))



cron.schedule("* * * * *", async () => {
  try {
    const publishedCount = await Post.publishScheduledPosts()
    if (publishedCount > 0) {
      console.log(`✅ Auto-published ${publishedCount} scheduled posts`)
    }
  } catch (error) {
    console.error("❌ Error in scheduled post publishing:", error)
  }
})

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err))

app.get("/", (req, res) => {
  res.json({ message: "Blogify API is running!" })
})

app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      "GET /api/v1/auth/me",
      "POST /api/v1/auth/login",
      "POST /api/v1/auth/signup",
      "GET /api/v1/posts",
      "POST /api/v1/posts",
      "PUT /api/v1/posts/:id/view",
      "POST /api/v1/posts/:id/like",
      "POST /api/v1/posts/upload",
      "GET /api/v1/posts/scheduled",
      "POST /api/v1/posts/publish-scheduled",
      "GET /api/v1/comments/post/:postId",
      "POST /api/v1/comments",
      "GET /api/v1/categories",
      "POST /api/v1/categories",
      "PUT /api/v1/categories/:id",
      "DELETE /api/v1/categories/:id",
      "GET /api/v1/tags",
      "POST /api/v1/tags",
      "PUT /api/v1/tags/:id",
      "DELETE /api/v1/tags/:id",
      "GET /api/v1/settings",
      "PUT /api/v1/settings",
    ],
  })
})

app.use((err, req, res, next) => {
  console.error("🔥 Server error:", err.stack)
  res.status(500).json({ message: "Something went wrong!", error: err.message })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📁 Media files served from /uploads`)
  console.log(`⏰ Scheduled post publishing enabled`)
})
