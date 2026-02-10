import { useDispatch, useSelector } from 'react-redux'
import { deletePost } from '../../store/postsSlice'
import CommentForm from '../Comments/CommentForm'
import CommentList from '../Comments/CommentList'
import ReportModal from '../Reports/ReportModal'
import { useState } from 'react'

const PostCard = ({ post }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [showReportModal, setShowReportModal] = useState(false)

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(post.id))
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user">
          <strong>@{post.user?.username || 'Unknown User'}</strong>
          <span className="post-date">{formatDate(post.createdAt)}</span>
        </div>
        <div className="post-actions">
          <button 
            onClick={() => setShowReportModal(true)}
            className="report-button"
          >
            Report
          </button>
          {user?.id === post.user_id && (
            <button onClick={handleDelete} className="delete-button">
              Delete
            </button>
          )}
        </div>
      </div>

      {post.media_url && (
        <div className="post-media">
          <img src={post.media_url} alt="Post content" />
        </div>
      )}

      <div className="post-content">
        <p>{post.caption}</p>
      </div>

      <div className="comments-section">
        <CommentForm postId={post.id} />
        <CommentList postId={post.id} />
      </div>

      {showReportModal && (
        <ReportModal
          contentType="post"
          contentId={post.id}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </div>
  )
}

export default PostCard