import { createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

const filterSlice = createSlice({
  name: 'filter',
  initialState: '',
  reducers: {
    setFilter: (_, action) => action.payload,
  },
  extraReducers: builder => {
    builder.addCase(logout.fulfilled, () => '');
  },
});

export const { setFilter } = filterSlice.actions;
export default filterSlice.reducer;
