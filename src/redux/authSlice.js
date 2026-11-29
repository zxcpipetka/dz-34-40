import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest, toRequestError } from '../services/api';

const TOKEN_KEY = 'contacts-auth-token';
const storedToken = localStorage.getItem(TOKEN_KEY);

export const register = createAsyncThunk(
  'auth/register',
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await apiRequest('/users/signup', {
        method: 'POST',
        body: credentials,
      });
      localStorage.setItem(TOKEN_KEY, user.token);
      return user;
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await apiRequest('/users/login', {
        method: 'POST',
        body: credentials,
      });
      localStorage.setItem(TOKEN_KEY, user.token);
      return user;
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { getState, rejectWithValue }) => {
    try {
      await apiRequest('/users/logout', {
        method: 'POST',
        token: getState().auth.token,
      });
      localStorage.removeItem(TOKEN_KEY);
      return;
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const refreshCurrentUser = createAsyncThunk(
  'auth/refreshCurrentUser',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await apiRequest('/users/current', {
        token: getState().auth.token,
      });
    } catch (error) {
      if (error?.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
      }
      return rejectWithValue(toRequestError(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { token, hasRequestedUser } = getState().auth;
      return Boolean(token) && !hasRequestedUser;
    },
  }
);

const initialState = {
  user: null,
  token: storedToken,
  isLoggedIn: false,
  isRefreshing: Boolean(storedToken),
  hasRequestedUser: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(register.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || { message: action.error.message };
      })
      .addCase(login.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || { message: action.error.message };
      })
      .addCase(logout.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.isLoggedIn = false;
        state.isLoading = false;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || { message: action.error.message };
      })
      .addCase(refreshCurrentUser.pending, state => {
        state.hasRequestedUser = true;
        state.isRefreshing = true;
        state.error = null;
      })
      .addCase(refreshCurrentUser.fulfilled, (state, action) => {
        state.user = {
          name: action.payload.name,
          email: action.payload.email,
        };
        state.isLoggedIn = true;
        state.isRefreshing = false;
      })
      .addCase(refreshCurrentUser.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.payload || { message: action.error.message };
        if (action.payload?.status === 401) {
          state.user = null;
          state.token = null;
          state.isLoggedIn = false;
        }
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export const selectAuthUser = state => state.auth.user;
export const selectIsLoggedIn = state => state.auth.isLoggedIn;
export const selectIsRefreshing = state => state.auth.isRefreshing;
export const selectAuthIsLoading = state => state.auth.isLoading;
export const selectAuthError = state => state.auth.error?.message || null;

export default authSlice.reducer;
