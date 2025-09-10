const mongoose = require("mongoose")

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: [1, "Comment content cannot be empty"],
      maxlength: [1000, "Comment content cannot exceed 1000 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    parentComment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    dislikes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    reports: [
      {
        reportedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        reason: {
          type: String,
          required: true,
          enum: ["spam", "harassment", "inappropriate", "offensive", "other"],
        },
        description: {
          type: String,
          maxlength: 500,
        },
        reportedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isEdited: {
      type: Boolean,
      default: false,
    },
    editedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
)

commentSchema.virtual("likesCount").get(function () {
  return this.likes.length
})

commentSchema.virtual("dislikesCount").get(function () {
  return this.dislikes.length
})

commentSchema.virtual("repliesCount", {
  ref: "Comment",
  localField: "_id",
  foreignField: "parentComment",
  count: true,
})

commentSchema.virtual("isReported").get(function () {
  return this.reports.length > 0
})

commentSchema.virtual("reportCount").get(function () {
  return this.reports.length
})

commentSchema.methods.hasUserLiked = function (userId) {
  return this.likes.some((like) => like.toString() === userId.toString())
}

commentSchema.methods.hasUserDisliked = function (userId) {
  return this.dislikes.some((dislike) => dislike.toString() === userId.toString())
}

commentSchema.methods.canUserModerate = function (userId, postAuthorId) {
  return userId.toString() === postAuthorId.toString() || userId.toString() === this.author.toString()
}

commentSchema.methods.addReport = function (reportedBy, reason, description = "") {
  // Check if user has already reported this comment
  const existingReport = this.reports.find((report) => report.reportedBy.toString() === reportedBy.toString())

  if (existingReport) {
    throw new Error("You have already reported this comment")
  }

  this.reports.push({
    reportedBy,
    reason,
    description,
  })

  return this.save()
}

commentSchema.pre("save", function (next) {
  if (this.isModified("content") && !this.isNew) {
    this.isEdited = true
    this.editedAt = new Date()
  }
  next()
})

commentSchema.index({ post: 1, status: 1, createdAt: -1 })
commentSchema.index({ parentComment: 1, status: 1, createdAt: 1 })
commentSchema.index({ author: 1 })

commentSchema.set("toJSON", { virtuals: true })
commentSchema.set("toObject", { virtuals: true })

module.exports = mongoose.model("Comment", commentSchema)
