import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import SessionManager from '../../../../../utils/SessionManager';

export const updateCategory = createAsyncThunk(
  'updateCategory/update',
  async ({ id, values }, { rejectWithValue }) => {
    try {
      const token = SessionManager.getCookie('user_token');
      const response = await axios.put(`${process.env.REACT_APP_API_URL}/category/${id}`, values, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const updateCategorySlice = createSlice({
  name: 'updateCategory',
  initialState: { loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateCategory.pending, (state) => { state.loading = true; })
      .addCase(updateCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(updateCategory.rejected, (state) => { state.loading = false; });
  }
});

export default updateCategorySlice.reducer;
