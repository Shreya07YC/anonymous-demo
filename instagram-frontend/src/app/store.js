import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../store/authSlice'
import postsReducer from '../store/postsSlice'
import commentsReducer from '../features/comments/commentSlice'
import reportsReducer from '../store/reportsSlice'
import abuseReducer from '../store/abuseSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    comments: commentsReducer,
    reports: reportsReducer,
    abuse: abuseReducer,
  },
})
