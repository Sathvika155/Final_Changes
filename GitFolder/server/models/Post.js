const mongoose = require("mongoose")

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
      maxlength: 200,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],
    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],
    media: [
      {
        type: {
          type: String,
          enum: ["image", "video", "audio", "document"],
          required: true,
        },
        url: {
          type: String,
          required: true,
        },
        filename: {
          type: String,
          required: true,
        },
        originalName: String,
        size: {
          type: Number,
          required: true,
        },
        mimeType: {
          type: String,
          required: true,
        },
        alt: String,
        caption: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    status: {
      type: String,
      enum: ["draft", "published", "scheduled"],
      default: "draft",
    },
    publishDate: {
      type: Date,
      default: Date.now,
    },
    scheduledPublishDate: {
      type: Date,
      default: null,
    },
    isScheduled: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    viewHistory: [
      {
        ip: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    slug: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  },
)

// Generate slug from title
postSchema.pre("save", function (next) {
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w ]+/g, "")
      .replace(/ +/g, "-")
  }

  if (this.status === "scheduled" && this.scheduledPublishDate) {
    this.isScheduled = true
    this.publishDate = this.scheduledPublishDate
  } else if (this.status === "published") {
    this.isScheduled = false
    if (!this.publishDate || this.publishDate > new Date()) {
      this.publishDate = new Date()
    }
  }

  next()
})

postSchema.statics.publishScheduledPosts = async function () {
  const now = new Date()
  const scheduledPosts = await this.find({
    status: "scheduled",
    scheduledPublishDate: { $lte: now },
    isScheduled: true,
  })

  for (const post of scheduledPosts) {
    post.status = "published"
    post.isScheduled = false
    post.publishDate = now
    await post.save()
  }

  return scheduledPosts.length
}

module.exports = mongoose.model("Post", postSchema)
