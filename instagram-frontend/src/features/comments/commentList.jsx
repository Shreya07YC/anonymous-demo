import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getComments } from './commentSlice'

export default function CommentList({ postId }) {
  const dispatch = useDispatch()
  const { list: comments, loading } = useSelector((state) => state.comments)

  useEffect(() => {
    dispatch(getComments(postId))
  }, [dispatch, postId])

  if (loading) return <div className="loading">Loading comments...</div>

  const postComments = comments.filter(comment => comment.post_id === postId)

  return (
    <div className="comments-list">
      {postComments.length === 0 ? (
        <p className="no-comments">No comments yet.</p>
      ) : (
        postComments.map((comment) => (
          <div key={comment.id} className={`comment ${comment.is_abusive ? 'abusive' : ''}`}>
            <div className="comment-header">
              <strong>@{comment.user?.username || 'Unknown User'}</strong>
              {comment.is_abusive && (
                <span className="abuse-flag">⚠️ Flagged</span>
              )}
            </div>
            <div className="comment-content">
              <p>{comment.comment_text}</p>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
