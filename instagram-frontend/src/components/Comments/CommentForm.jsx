import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addComment, addOptimisticComment } from '../../features/comments/commentSlice'

const CommentForm = ({ postId }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { error } = useSelector((state) => state.comments)
  
  const [commentText, setCommentText] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!commentText.trim()) return
    
    const currentComment = commentText.trim()
    const tempId = `temp_${Date.now()}_${Math.random()}`
    
    const optimisticComment = {
      id: tempId, 
      tempId, 
      post_id: postId,
      postId: postId,
      user_id: user.id,
      userId: user.id,
      comment_text: currentComment,
      commentText: currentComment,
      user: {
        id: user.id,
        username: user.username
      },
      createdAt: new Date().toISOString(),
      is_abusive: false,
      isAbusive: false
    }
    
    setCommentText('') 
    dispatch(addOptimisticComment({ postId, comment: optimisticComment })) 
    
    const commentData = {
      post_id: postId,
      user_id: user.id,
      comment_text: currentComment,
      tempId
    }
    
    dispatch(addComment(commentData)).catch((error) => {
      setCommentText(currentComment)
      console.error('Failed to post comment:', error)
    })
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="comment-form">
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="comment-input-group">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="comment-input"
            autoComplete="off"
          />
          <button 
            type="submit" 
            className="comment-submit"
            disabled={!commentText.trim()}
          >
            Post
          </button>
        </div>
      </form>
    </div>
  )
}

export default CommentForm