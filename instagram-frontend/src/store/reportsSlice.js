import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { reportsAPI } from '../api/api'

export const createReport = createAsyncThunk(
  'reports/create',
  async (reportData, { rejectWithValue }) => {
    try {
      const response = await reportsAPI.createReport(reportData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create report')
    }
  }
)

export const fetchReports = createAsyncThunk(
  'reports/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await reportsAPI.getReports()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reports')
    }
  }
)

const reportsSlice = createSlice({
  name: 'reports',
  initialState: {
    reports: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createReport.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createReport.fulfilled, (state, action) => {
        state.isLoading = false
        state.reports.unshift(action.payload)
      })
      .addCase(createReport.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(fetchReports.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.isLoading = false
        state.reports = action.payload
      })
      .addCase(fetchReports.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { clearError } = reportsSlice.actions
export default reportsSlice.reducer