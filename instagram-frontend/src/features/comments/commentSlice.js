import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { commentsAPI } from '../../api/api'

export const getComments = createAsyncThunk(
  'comments/fetchComments',
  async (postId, { rejectWithValue }) => {
    try {
      const response = await commentsAPI.getPostComments(postId)
      return { postId, comments: response.data }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch comments')
    }
  }
)

export const getAllComments = createAsyncThunk(
  'comments/fetchAllComments',
  async (_, { rejectWithValue }) => {
    try {
      const response = await commentsAPI.getAllComments()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch all comments')
    }
  }
)

export const addComment = createAsyncThunk(
  'comments/createComment',
  async (commentData, { rejectWithValue }) => {
    try {
      const response = await commentsAPI.createComment(commentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create comment')
    }
  }
)

export const updateComment = createAsyncThunk(
  'comments/updateComment',
  async ({ id, commentData }, { rejectWithValue }) => {
    try {
      const response = await commentsAPI.updateComment(id, commentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update comment')
    }
  }
)

export const deleteComment = createAsyncThunk(
  'comments/deleteComment',
  async (id, { rejectWithValue }) => {
    try {
      await commentsAPI.deleteComment(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete comment')
    }
  }
)

const commentSlice = createSlice({
  name: 'comments',
  initialState: {
    list: [],
    allComments: [],
    commentsByPost: {},
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    addOptimisticComment: (state, action) => {
      const { postId, comment } = action.payload
      if (!state.commentsByPost[postId]) {
        state.commentsByPost[postId] = []
      }
      state.commentsByPost[postId].push(comment)
      state.list.push(comment)
    },
    removeOptimisticComment: (state, action) => {
      const { postId, tempId } = action.payload
      if (state.commentsByPost[postId]) {
        state.commentsByPost[postId] = state.commentsByPost[postId].filter(
          comment => comment.tempId !== tempId
        )
      }
      state.list = state.list.filter(comment => comment.tempId !== tempId)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getComments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getComments.fulfilled, (state, action) => {
        state.loading = false
        const { postId, comments } = action.payload
        state.commentsByPost[postId] = comments
        const existingIds = new Set(state.list.map(c => c.id))
        const newComments = comments.filter(c => !existingIds.has(c.id))
        state.list.push(...newComments)
      })
      .addCase(getComments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(getAllComments.fulfilled, (state, action) => {
        state.allComments = action.payload
      })
      .addCase(addComment.pending, (state, action) => {
        state.error = null
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const comment = action.payload
        const postId = comment.post_id || comment.postId
        
        if (state.commentsByPost[postId]) {
          const optimisticIndex = state.commentsByPost[postId].findIndex(c => c.tempId)
          if (optimisticIndex !== -1) {
            state.commentsByPost[postId][optimisticIndex] = comment
          } else {
            state.commentsByPost[postId].push(comment)
          }
        } else {
          state.commentsByPost[postId] = [comment]
        }
        
        const listOptimisticIndex = state.list.findIndex(c => c.tempId && (c.post_id === postId || c.postId === postId))
        if (listOptimisticIndex !== -1) {
          state.list[listOptimisticIndex] = comment
        } else {
          state.list.push(comment)
        }
      })
      .addCase(addComment.rejected, (state, action) => {
        state.error = action.payload
        const { postId, tempId } = action.meta.arg
        if (state.commentsByPost[postId] && tempId) {
          state.commentsByPost[postId] = state.commentsByPost[postId].filter(
            c => c.tempId !== tempId
          )
        }
        if (tempId) {
          state.list = state.list.filter(c => c.tempId !== tempId)
        }
      })
      .addCase(updateComment.fulfilled, (state, action) => {
        const updatedComment = action.payload
        const postId = updatedComment.post_id || updatedComment.postId
        
        if (state.commentsByPost[postId]) {
          const index = state.commentsByPost[postId].findIndex(c => c.id === updatedComment.id)
          if (index !== -1) {
            state.commentsByPost[postId][index] = updatedComment
          }
        }
        
        const listIndex = state.list.findIndex(c => c.id === updatedComment.id)
        if (listIndex !== -1) {
          state.list[listIndex] = updatedComment
        }
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        const commentId = action.payload
        
        Object.keys(state.commentsByPost).forEach(postId => {
          state.commentsByPost[postId] = state.commentsByPost[postId].filter(
            c => c.id !== commentId
          )
        })
        
        state.list = state.list.filter(c => c.id !== commentId)
        state.allComments = state.allComments.filter(c => c.id !== commentId)
      })
  },
})

export const { clearError, addOptimisticComment, removeOptimisticComment } = commentSlice.actions
export default commentSlice.reducer
