import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333/api',
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  register: (userData) => API.post('/register', userData),
  login: (credentials) => API.post('/login', credentials),
  getUsers: () => API.get('/users'),
}

export const postsAPI = {
  createPost: (postData) => API.post('/posts', postData),
  getPosts: () => API.get('/posts'),
  getPost: (id) => API.get(`/posts/${id}`),
  updatePost: (id, postData) => API.put(`/posts/${id}`, postData),
  deletePost: (id) => API.delete(`/posts/${id}`),
}

export const commentsAPI = {
  createComment: (commentData) => API.post('/comments', commentData),
  getPostComments: (postId) => API.get(`/posts/${postId}/comments`),
  getAllComments: () => API.get('/comments'),
  updateComment: (id, commentData) => API.put(`/comments/${id}`, commentData),
  deleteComment: (id) => API.delete(`/comments/${id}`),
}

export const reportsAPI = {
  createReport: (reportData) => API.post('/reports', reportData),
  getReports: () => API.get('/reports'),
}

export const abuseAPI = {
  detectAbuse: (content) => API.post('/abuse/detect', content),
  getAbuseLogs: () => API.get('/abuse/logs'),
}

export default API