import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteComment, updateComment, getComments } from '../../features/comments/commentSlice'
import ReportModal from '../Reports/ReportModal'

const CommentList = ({ postId }) => {
  const dispatch = useDispatch()
  const { commentsByPost, loading } = useSelector((state) => state.comments)
  const { user } = useSelector((state) => state.auth)
  
  const [editingComment, setEditingComment] = useState(null)
  const [editText, setEditText] = useState('')
  const [reportModal, setReportModal] = useState({ show: false, commentId: null })

  useEffect(() => {
    if (postId && !commentsByPost[postId]) {
      dispatch(getComments(postId))
    }
  }, [dispatch, postId, commentsByPost])

  useEffect(() => {
    if (postId) {
      const interval = setInterval(() => {
        dispatch(getComments(postId))
      }, 30000) 

      return () => clearInterval(interval)
    }
  }, [dispatch, postId])

  const handleDelete = (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      dispatch(deleteComment(commentId))
    }
  }

  const handleEdit = (comment) => {
    setEditingComment(comment.id)
    setEditText(comment.commentText || comment.comment_text)
  }

  const handleSaveEdit = (commentId) => {
    if (editText.trim()) {
      dispatch(updateComment({
        id: commentId,
        commentData: { comment_text: editText.trim() }
      }))
      setEditingComment(null)
      setEditText('')
    }
  }

  const handleCancelEdit = () => {
    setEditingComment(null)
    setEditText('')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading && !commentsByPost[postId]) {
    return <div className="loading">Loading comments...</div>
  }

  const postComments = commentsByPost[postId] || []

  return (
    <div className="comments-list">
      {postComments.length === 0 ? (
        <p className="no-comments">No comments yet. Be the first to comment!</p>
      ) : (
        postComments.map((comment) => (
          <div 
            key={comment.id || comment.tempId} 
            className={`comment ${(comment.is_abusive || comment.isAbusive) ? 'abusive' : ''}`}
          >
            <div className="comment-content">
              {editingComment === comment.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="edit-input"
                  />
                  <div className="edit-actions">
                    <button onClick={() => handleSaveEdit(comment.id)} className="save-button">
                      Save
                    </button>
                    <button onClick={handleCancelEdit} className="cancel-button">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="comment-text">
                  <strong>@{comment.user?.username || 'Unknown User'}</strong>
                  <span className="comment-message">{comment.commentText || comment.comment_text}</span>
                </div>
              )}
            </div>
            
            <div className="comment-meta">
              <span className="comment-date">
                {comment.tempId ? 'Just now' : formatDate(comment.createdAt)}
              </span>
              {(comment.is_abusive || comment.isAbusive) && (
                <span className="abuse-flag">⚠️ Flagged</span>
              )}
            </div>
            
            <div className="comment-actions">
              <button 
                onClick={() => setReportModal({ show: true, commentId: comment.id || comment.tempId })}
                className="report-button"
              >
                Report
              </button>
              
              {user?.id === (comment.user_id || comment.userId) && (
                <>
                  <button onClick={() => handleEdit(comment)} className="edit-button">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(comment.id || comment.tempId)} className="delete-button">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))
      )}
      
      {reportModal.show && (
        <ReportModal
          contentType="comment"
          contentId={reportModal.commentId}
          onClose={() => setReportModal({ show: false, commentId: null })}
        />
      )}
    </div>
  )
}

export default CommentList