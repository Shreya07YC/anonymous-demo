import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:3333/api',
})

export const fetchComments = (postId) =>
  API.get(`/posts/${postId}/comments`)

export const createComment = (data) =>
  API.post('/comments', data)
