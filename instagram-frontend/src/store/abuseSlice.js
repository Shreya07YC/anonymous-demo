import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { abuseAPI } from '../api/api'

export const detectAbuse = createAsyncThunk(
  'abuse/detect',
  async (content, { rejectWithValue }) => {
    try {
      const response = await abuseAPI.detectAbuse(content)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to detect abuse')
    }
  }
)

export const fetchAbuseLogs = createAsyncThunk(
  'abuse/fetchLogs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await abuseAPI.getAbuseLogs()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch abuse logs')
    }
  }
)

const abuseSlice = createSlice({
  name: 'abuse',
  initialState: {
    logs: [],
    detectionResult: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearDetectionResult: (state) => {
      state.detectionResult = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(detectAbuse.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(detectAbuse.fulfilled, (state, action) => {
        state.isLoading = false
        state.detectionResult = action.payload
      })
      .addCase(detectAbuse.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(fetchAbuseLogs.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAbuseLogs.fulfilled, (state, action) => {
        state.isLoading = false
        state.logs = action.payload
      })
      .addCase(fetchAbuseLogs.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearDetectionResult } = abuseSlice.actions
export default abuseSlice.reducer