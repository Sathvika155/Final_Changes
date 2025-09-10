import { Link } from "react-router-dom"

const PostCard = ({ post }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getAuthorName = (author) => {
    if (!author) return "Unknown Author"
    if (author.name && author.name.trim()) return author.name.trim()
    if (author.email) return author.email.split("@")[0]
    return "Unknown Author"
  }

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card post-card h-100">
        {post.media && post.media.length > 0 && (
          <img
            src={post.media[0].url || "/placeholder.svg?height=200&width=300"}
            className="card-img-top"
            alt={post.media[0].alt || post.title}
            style={{ height: "200px", objectFit: "cover" }}
            onError={(e) => {
              e.target.src = "/placeholder.svg?height=200&width=300"
            }}
          />
        )}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{post.title}</h5>
          <p className="card-text flex-grow-1">{post.excerpt || post.content.substring(0, 150) + "..."}</p>
          <div className="mb-2">
            {post.categories &&
              post.categories.map((category) => (
                <span key={category._id} className="badge me-1" style={{ backgroundColor: category.color }}>
                  {category.name}
                </span>
              ))}
          </div>
          <div className="mb-2">
            <small className="text-muted">
              <span className="me-2">👁️ {post.views || 0} views</span>
              <span className="me-2">❤️ {post.likes?.length || 0} likes</span>
            </small>
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              By {getAuthorName(post.author)} • {formatDate(post.publishDate)}
            </small>
            <Link to={`/post/${post._id}`} className="btn btn-secondary btn-sm">
              Read More
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostCard
