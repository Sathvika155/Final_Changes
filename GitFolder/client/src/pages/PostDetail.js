"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, Link } from "react-router-dom"
import axios from "axios"
import { useAuth } from "../contexts/AuthContext"

const PostDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(true)
  const [commentLoading, setCommentLoading] = useState(false)
  const [replyingTo, setReplyingTo] = useState(null)
  const [replyContent, setReplyContent] = useState("")
  const [reportingComment, setReportingComment] = useState(null)
  const [reportReason, setReportReason] = useState("")
  const [reportDescription, setReportDescription] = useState("")
  const [commentSubmitted, setCommentSubmitted] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})
  const viewIncrementedRef = useRef(false)
  const { currentUser } = useAuth()
  const currentUserId = currentUser?.id || currentUser?._id

  useEffect(() => {
    const incrementView = async () => {
      if (!viewIncrementedRef.current && id) {
        try {
          await axios.put(`http://localhost:5000/api/v1/posts/${id}/view`)
          viewIncrementedRef.current = true
        } catch (viewError) {
          console.error("Error incrementing view:", viewError)
        }
      }
    }

    incrementView()
  }, [id])

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [id])

  const fetchPost = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/v1/posts/${id}`)
      setPost(response.data)
    } catch (error) {
      console.error("Error fetching post:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/v1/comments/post/${id}`)
      setComments(response.data.comments)
    } catch (error) {
      console.error("Error fetching comments:", error)
    }
  }

  const validateComment = (content) => {
    const errors = {}

    if (!content || !content.trim()) {
      errors.content = "Comment content is required"
      return errors
    }

    if (content.trim().length < 1) {
      errors.content = "Comment cannot be empty"
      return errors
    }

    if (content.trim().length > 1000) {
      errors.content = "Comment cannot exceed 1000 characters"
      return errors
    }

    return errors
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()

    const errors = validateComment(newComment)
    setValidationErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    if (!currentUser) {
      alert("Please login to comment")
      return
    }

    setCommentLoading(true)

    try {
      const token = localStorage.getItem("token")

      const response = await axios.post(
        "http://localhost:5000/api/v1/comments",
        {
          content: newComment.trim(),
          post: id,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      const newCommentData = response.data.comment
      setComments((prevComments) => [newCommentData, ...prevComments])

      setNewComment("")
      setCommentSubmitted(true)
      setValidationErrors({})

      setTimeout(() => {
        setCommentSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error("Error creating comment:", error)
      if (error.response?.data?.error) {
        setValidationErrors({ submit: error.response.data.error })
      } else {
        alert("Error creating comment")
      }
    } finally {
      setCommentLoading(false)
    }
  }

  const handleReplySubmit = async (e, parentCommentId) => {
    e.preventDefault()

    const errors = validateComment(replyContent)

    if (Object.keys(errors).length > 0) {
      alert(errors.content || "Please enter a valid reply")
      return
    }

    if (!currentUser) {
      alert("Please login to reply")
      return
    }

    const findParentComment = (commentId) => {
      const topLevelComment = comments.find((c) => c._id === commentId)
      if (topLevelComment) return topLevelComment

      for (const comment of comments) {
        if (comment.replies) {
          const reply = comment.replies.find((r) => r._id === commentId)
          if (reply) return reply
        }
      }
      return null
    }

    const parentComment = findParentComment(parentCommentId)

    if (!parentComment) {
      alert("Cannot reply to a deleted comment")
      return
    }

    setCommentLoading(true)

    try {
      const token = localStorage.getItem("token")

      const response = await axios.post(
        "http://localhost:5000/api/v1/comments",
        {
          content: replyContent.trim(),
          post: id,
          parentComment: parentCommentId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      const newReply = response.data.comment

      setComments((prevComments) =>
        prevComments.map((comment) => {
          if (comment._id === parentCommentId) {
            return {
              ...comment,
              replies: [...(comment.replies || []), newReply],
            }
          }

          if (comment.replies) {
            const hasReplyAsParent = comment.replies.some((reply) => reply._id === parentCommentId)
            if (hasReplyAsParent) {
              return {
                ...comment,
                replies: [...comment.replies, newReply],
              }
            }
          }

          return comment
        }),
      )

      setReplyingTo(null)
      setReplyContent("")
      setCommentSubmitted(true)

      setTimeout(() => {
        setCommentSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error("Error creating reply:", error)
      if (error.response?.data?.error) {
        alert(error.response.data.error)
      } else {
        alert("Error creating reply. Please try again.")
      }
    } finally {
      setCommentLoading(false)
    }
  }

  const handleCommentLike = async (commentId) => {
    if (!currentUser) {
      alert("Please login to like comments")
      return
    }

    const comment =
      comments.find((c) => c._id === commentId) ||
      comments.flatMap((c) => c.replies || []).find((r) => r._id === commentId)

    if (comment && comment.author._id === currentUserId) {
      alert("You cannot vote on your own comment")
      return
    }

    try {
      const token = localStorage.getItem("token")
      const response = await axios.post(
        `http://localhost:5000/api/v1/comments/${commentId}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      setComments((prevComments) =>
        prevComments.map((comment) => {
          if (comment._id === commentId) {
            return {
              ...comment,
              likesCount: response.data.likesCount,
              dislikesCount: response.data.dislikesCount,
              hasLiked: response.data.hasLiked,
              hasDisliked: response.data.hasDisliked,
            }
          }
          if (comment.replies) {
            comment.replies = comment.replies.map((reply) => {
              if (reply._id === commentId) {
                return {
                  ...reply,
                  likesCount: response.data.likesCount,
                  dislikesCount: response.data.dislikesCount,
                  hasLiked: response.data.hasLiked,
                  hasDisliked: response.data.hasDisliked,
                }
              }
              return reply
            })
          }
          return comment
        }),
      )
    } catch (error) {
      console.error("Error liking comment:", error)
      if (error.response?.status === 404) {
        alert("Comment not found. It may have been deleted.")
      } else {
        alert(error.response?.data?.error || "Error liking comment")
      }
    }
  }

  const handleLike = async (commentId) => {
    return handleCommentLike(commentId)
  }

  const handleDislike = async (commentId) => {
    if (!currentUser) {
      alert("Please login to dislike comments")
      return
    }

    const comment =
      comments.find((c) => c._id === commentId) ||
      comments.flatMap((c) => c.replies || []).find((r) => r._id === commentId)

    if (comment && comment.author._id === currentUserId) {
      alert("You cannot vote on your own comment")
      return
    }

    try {
      const token = localStorage.getItem("token")
      await axios.post(
        `http://localhost:5000/api/v1/comments/${commentId}/dislike`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      fetchComments()
    } catch (error) {
      console.error("Error disliking comment:", error)
      alert(error.response?.data?.error || "Error disliking comment")
    }
  }

  const handleReportSubmit = async (e) => {
    e.preventDefault()

    if (!reportReason) {
      alert("Please select a reason for reporting")
      return
    }

    try {
      const token = localStorage.getItem("token")
      await axios.post(
        `http://localhost:5000/api/v1/comments/${reportingComment}/report`,
        {
          reason: reportReason,
          description: reportDescription,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      alert("Comment reported successfully")
      setReportingComment(null)
      setReportReason("")
      setReportDescription("")
    } catch (error) {
      console.error("Error reporting comment:", error)
      alert(error.response?.data?.error || "Error reporting comment")
    }
  }

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return

    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://localhost:5000/api/v1/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      setComments((prevComments) =>
        prevComments.filter((comment) => {
          if (comment._id === commentId) {
            return false
          }
          if (comment.replies) {
            comment.replies = comment.replies.filter((reply) => reply._id !== commentId)
          }
          return true
        }),
      )
    } catch (error) {
      console.error("Error deleting comment:", error)
      alert(error.response?.data?.error || "Error deleting comment")
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const sharePost = (platform) => {
    const url = window.location.href
    const title = post?.title || "Check out this post"

    let shareUrl = ""

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        break
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
        break
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        break
      default:
        return
    }

    window.open(shareUrl, "_blank", "width=600,height=400")
  }

  const getAuthorName = (author) => {
    if (!author) return "Unknown Author"
    if (author.name && author.name.trim()) return author.name.trim()
    if (author.email) return author.email.split("@")[0]
    return "Unknown Author"
  }

  const CommentItem = ({ comment, isReply = false }) => {
    const commentAuthorId = comment.author?._id || comment.author?.id
    const postAuthorId = post?.author?._id || post?.author?.id

    const isAuthor =
      currentUser && (currentUserId === commentAuthorId || currentUserId.toString() === commentAuthorId?.toString())
    const isPostAuthor =
      currentUser && post && (currentUserId === postAuthorId || currentUserId.toString() === postAuthorId?.toString())
    const canModerate = isPostAuthor || isAuthor

    return (
      <div className={`border-bottom pb-3 mb-3 ${isReply ? "ms-4" : ""} comment-item fade-in`}>
        <div className="d-flex align-items-center mb-2">
          {/* <img
            src={comment.author?.avatar || "/placeholder.svg?height=32&width=32"}
            alt={getAuthorName(comment.author)}
            className="rounded-circle me-2"
            width="32"
            height="32"
          /> */}
          <div className="flex-grow-1">
            <strong>{getAuthorName(comment.author)}</strong>
            {comment.isEdited && <small className="text-muted ms-1">(edited)</small>}
            <br />
            <small className="text-muted">{formatDate(comment.createdAt)}</small>
          </div>

          <div className="comment-actions d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setReplyingTo(comment._id)}
              title="Reply to comment"
            >
              Reply
            </button>
            {!isAuthor && currentUser && (
              <button
                className="btn btn-sm btn-outline-warning"
                onClick={() => setReportingComment(comment._id)}
                title="Report comment"
              >
                Report
              </button>
            )}
            {currentUser && canModerate && (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDeleteComment(comment._id)}
                title={`Delete comment (${isPostAuthor ? "Post Owner" : "Comment Author"})`}
              >
                🗑️ Delete
              </button>
            )}
          </div>
        </div>

        <p className="mb-2">{comment.content}</p>

        <div className="d-flex align-items-center gap-3">
          <div className="vote-buttons">
            <button
              className="vote-btn btn btn-sm btn-outline-success me-1"
              onClick={() => handleCommentLike(comment._id)}
              disabled={!currentUser || isAuthor}
              title={isAuthor ? "Cannot vote on own comment" : "Like this comment"}
            >
              👍 {comment.likesCount || 0}
            </button>
            <button
              className="vote-btn btn btn-sm btn-outline-danger"
              onClick={() => handleDislike(comment._id)}
              disabled={!currentUser || isAuthor}
              title={isAuthor ? "Cannot vote on own comment" : "Dislike this comment"}
            >
              👎 {comment.dislikesCount || 0}
            </button>
          </div>
        </div>

        {replyingTo === comment._id && (
          <form onSubmit={(e) => handleReplySubmit(e, comment._id)} className="mt-3">
            <div className="mb-2">
              <textarea
                className="form-control"
                rows="3"
                placeholder="Write a reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                required
                maxLength="1000"
              />
              <small className="text-muted">{replyContent.length}/1000 characters</small>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-sm btn-primary" disabled={commentLoading}>
                {commentLoading ? "Replying..." : "Reply"}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => {
                  setReplyingTo(null)
                  setReplyContent("")
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3">
            <h6 className="text-muted">Replies ({comment.replies.length})</h6>
            {comment.replies.map((reply) => (
              <CommentItem key={reply._id} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </div>
    )
  }

  const handlePostLike = async () => {
    if (!currentUser) {
      alert("Please login to like posts")
      return
    }

    if (post.author?._id === currentUserId) {
      alert("You cannot like your own post")
      return
    }

    try {
      const token = localStorage.getItem("token")
      const response = await axios.post(
        `http://localhost:5000/api/v1/posts/${id}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )

      setPost((prevPost) => ({
        ...prevPost,
        likes: response.data.likes,
        likesCount: response.data.likesCount,
        hasUserLiked: response.data.hasUserLiked,
      }))
    } catch (error) {
      console.error("Error liking post:", error)
      if (error.response?.status === 404) {
        alert("Post not found. It may have been deleted.")
      } else if (error.response?.status === 400) {
        alert(error.response.data.error || "Cannot like this post")
      } else {
        alert("Error liking post. Please try again.")
      }
    }
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger fade-in" role="alert">
          Post not found.
        </div>
      </div>
    )
  }

  return (
    <div className="container-fluid con-home">
    <div className="container p-3 fade-in">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <article className="card post-card">
            <div className="card-body">
              <header className="mb-4">
                <h1 className="card-title">{post.title}</h1>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center">
                    {/* <img
                      src={post.author?.avatar || "/placeholder.svg?height=40&width=40"}
                      alt={getAuthorName(post.author)}
                      className="rounded-circle me-2"
                      width="40"
                      height="40"
                    /> */}
                    <div>
                      <small className="text-muted">By {getAuthorName(post.author)}</small>
                      <br />
                      <small className="text-muted">
                        {formatDate(post.publishDate)} • {post.views || 0} views
                      </small>
                    </div>
                  </div>

                  <div className="d-flex gap-2 align-items-center">
                    {currentUser && (
                      <button
                        className={`btn btn-sm like-btn ${post.hasUserLiked ? "liked" : "btn-outline-danger"}`}
                        onClick={handlePostLike}
                        disabled={post.author?._id === currentUserId}
                        title={post.author?._id === currentUserId ? "Cannot like own post" : "Like this post"}
                      >
                        ❤️ {post.likesCount || post.likes?.length || 0}
                      </button>
                    )}

                    {currentUser && currentUserId === post.author?._id && (
                      <Link to={`/edit-post/${post._id}`} className="btn btn-outline-primary btn-sm modern-btn-sm">
                        Edit Post
                      </Link>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  {post.categories?.map((category) => (
                    <span key={category._id} className="badge me-1" style={{ backgroundColor: category.color }}>
                      {category.name}
                    </span>
                  ))}
                  {post.tags?.map((tag) => (
                    <span key={tag._id} className="badge bg-secondary me-1">
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </header>

              {post.media && post.media.length > 0 && (
                <div className="post-media mb-4">
                  {post.media.map((media, index) => (
                    <div key={index} className="mb-3">
                      {media.type === "image" && (
                        <img
                          src={media.url || "/placeholder.svg?height=400&width=600"}
                          alt={media.alt || post.title}
                          className="img-fluid rounded shadow-sm"
                          style={{ maxWidth: "100%", height: "auto" }}
                          onError={(e) => {
                            e.target.src = "/placeholder.svg?height=400&width=600"
                          }}
                        />
                      )}
                      {media.type === "video" && (
                        <video
                          src={media.url}
                          controls
                          className="w-100 rounded shadow-sm"
                          style={{ maxHeight: "400px" }}
                        >
                          Your browser does not support the video tag.
                        </video>
                      )}
                      {media.caption && <small className="text-muted d-block mt-1">{media.caption}</small>}
                    </div>
                  ))}
                </div>
              )}

              <div className="post-content mb-4" dangerouslySetInnerHTML={{ __html: post.content }} />

              <footer>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Share this post:</strong>
                    <div className="d-inline-flex ms-2">
                      <button
                        className="social-share-btn facebook"
                        onClick={() => sharePost("facebook")}
                        title="Share on Facebook"
                      >
                        f
                      </button>
                      <button
                        className="social-share-btn twitter"
                        onClick={() => sharePost("twitter")}
                        title="Share on Twitter"
                      >
                        t
                      </button>
                      <button
                        className="social-share-btn linkedin"
                        onClick={() => sharePost("linkedin")}
                        title="Share on LinkedIn"
                      >
                        in
                      </button>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </article>

          <div className="card mt-4 post-card">
            <div className="card-header">
              <h5 className="mb-0">Comments ({comments.length})</h5>
            </div>
            <div className="card-body">
              {currentUser ? (
                <form onSubmit={handleCommentSubmit} className="mb-4">
                  <div className="mb-3">
                    <textarea
                      className={`form-control ${validationErrors.content ? "is-invalid" : ""}`}
                      rows="3"
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => {
                        setNewComment(e.target.value)
                        if (validationErrors.content) {
                          setValidationErrors({})
                        }
                      }}
                      required
                      maxLength="1000"
                    />
                    <div className="d-flex justify-content-between">
                      <small className="text-muted">{newComment.length}/1000 characters</small>
                      {validationErrors.content && (
                        <div className="invalid-feedback d-block">{validationErrors.content}</div>
                      )}
                    </div>
                  </div>
                  {validationErrors.submit && <div className="alert alert-danger">{validationErrors.submit}</div>}
                  <button type="submit" className="btn btn-secondary" disabled={commentLoading}>
                    {commentLoading ? "Posting..." : "Post Comment"}
                  </button>
                </form>
              ) : (
                <div className="alert alert-info">
                  <Link to="/login">Login</Link> to post a comment.
                </div>
              )}

              {commentSubmitted && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <strong>Comment posted!</strong> Your comment has been added successfully.
                  <button type="button" className="btn-close" onClick={() => setCommentSubmitted(false)}></button>
                </div>
              )}

              {comments.length > 0 ? (
                <div className="comments-list">
                  {comments.map((comment) => (
                    <CommentItem key={comment._id} comment={comment} />
                  ))}
                </div>
              ) : (
                <p className="text-muted">No comments yet. Be the first to comment!</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {reportingComment && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Report Comment</h5>
                <button type="button" className="btn-close" onClick={() => setReportingComment(null)}></button>
              </div>
              <form onSubmit={handleReportSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">
                      Reason for reporting: <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      required
                    >
                      <option value="">Select a reason</option>
                      <option value="spam">Spam</option>
                      <option value="harassment">Harassment</option>
                      <option value="inappropriate">Inappropriate content</option>
                      <option value="offensive">Offensive language</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Additional details (optional):</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={reportDescription}
                      onChange={(e) => setReportDescription(e.target.value)}
                      placeholder="Provide more details about why you're reporting this comment..."
                      maxLength="500"
                    />
                    <small className="text-muted">{reportDescription.length}/500 characters</small>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setReportingComment(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-warning">
                    Report Comment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
  )
}

export default PostDetail
