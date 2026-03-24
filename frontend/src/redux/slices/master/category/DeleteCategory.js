import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import SessionManager from '../../../../../utils/SessionManager';

export const deleteCategory = createAsyncThunk(
  'deleteCategory/delete',
  async (id, { rejectWithValue }) => {
    try {
      const token = SessionManager.getCookie('user_token');
      const response = await axios.delete(`${process.env.REACT_APP_API_URL}/category/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const deleteCategorySlice = createSlice({
  name: 'deleteCategory',
  initialState: { loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteCategory.pending, (state) => { state.loading = true; })
      .addCase(deleteCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(deleteCategory.rejected, (state) => { state.loading = false; });
  }
});

export default deleteCategorySlice.reducer;
