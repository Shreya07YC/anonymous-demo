import { useDispatch, useSelector } from 'react-redux'
import { addComment } from './commentSlice'
import { useState } from 'react'

export default function CommentForm({ postId }) {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { error } = useSelector((state) => state.comments)
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return

    const commentData = {
      user_id: user?.id || 1,
      post_id: postId,
      comment_text: text.trim(),
    }

    dispatch(addComment(commentData))
    setText('')
  }

  return (
    <div className="comment-form">
      <form onSubmit={handleSubmit}>
        <div className="comment-input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            className="comment-input"
          />
          <button type="submit" className="comment-submit">Post</button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}
    </div>
  )
}
