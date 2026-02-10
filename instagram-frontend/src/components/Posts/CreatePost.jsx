import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createPost } from '../../store/postsSlice'

const CreatePost = () => {
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((state) => state.posts)
  const { user } = useSelector((state) => state.auth)
  
  const [formData, setFormData] = useState({
    caption: '',
    media_url: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const postData = {
      ...formData,
      user_id: user.id,
    }
    
    dispatch(createPost(postData)).then((result) => {
      if (result.type === 'posts/create/fulfilled') {
        setFormData({ caption: '', media_url: '' })
        alert('Post created successfully!')
      }
    })
  }

  return (
    <div className="create-post-container">
      <div className="create-post-form">
        <h2>Create New Post</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="media_url">Image URL</label>
            <input
              type="url"
              id="media_url"
              name="media_url"
              placeholder="https://example.com/image.jpg"
              value={formData.media_url}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="caption">Caption</label>
            <textarea
              id="caption"
              name="caption"
              placeholder="Write a caption..."
              value={formData.caption}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>
          
          <button type="submit" disabled={isLoading} className="submit-button">
            {isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreatePost