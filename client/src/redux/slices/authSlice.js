import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authApi } from '../../services/api'

const initialState = {
  token: authApi.getToken(),
  user: null,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
}

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      return await authApi.login({ email, password })
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed')
    }
  },
)

export const registerThunk = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      return await authApi.register({ name, email, password })
    } catch (err) {
      return rejectWithValue(err.message || 'Signup failed')
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateFromStorage(state) {
      state.token = authApi.getToken()
    },
    logout(state) {
      authApi.clearToken()
      state.token = ''
      state.user = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null
        state.token = action.payload.token
        state.user = action.payload.user
        authApi.setToken(action.payload.token)
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Login failed'
      })
      .addCase(registerThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null
        state.token = action.payload.token
        state.user = action.payload.user
        authApi.setToken(action.payload.token)
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Signup failed'
      })
  },
})

export const { logout, hydrateFromStorage } = authSlice.actions
export default authSlice.reducer

