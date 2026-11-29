import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from '@reduxjs/toolkit';
import { apiRequest, toRequestError } from '../services/api';
import { login, logout, register } from './authSlice';

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await apiRequest('/contacts', {
        token: getState().auth.token,
      });
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const addContact = createAsyncThunk(
  'contacts/addContact',
  async (contact, { getState, rejectWithValue }) => {
    try {
      return await apiRequest('/contacts', {
        method: 'POST',
        body: contact,
        token: getState().auth.token,
      });
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (contactId, { getState, rejectWithValue }) => {
    try {
      await apiRequest(`/contacts/${contactId}`, {
        method: 'DELETE',
        token: getState().auth.token,
      });
      return contactId;
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  }
);

export const contactsAdapter = createEntityAdapter();

const initialState = contactsAdapter.getInitialState({
  isLoading: false,
  error: null,
});

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchContacts.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || action.error.message;
      })
      .addCase(addContact.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.addOne(state, action.payload);
      })
      .addCase(addContact.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || action.error.message;
      })
      .addCase(deleteContact.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.removeOne(state, action.payload);
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || action.error.message;
      })
      .addCase(register.fulfilled, state => {
        state.ids = [];
        state.entities = {};
      })
      .addCase(login.fulfilled, state => {
        state.ids = [];
        state.entities = {};
      })
      .addCase(logout.fulfilled, state => {
        state.ids = [];
        state.entities = {};
      });
  },
});

export default contactsSlice.reducer;
