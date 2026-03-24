import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import SessionManager from '../../../../../utils/SessionManager';

export const addCategory = createAsyncThunk(
  'addCategory/add',
  async ({ values }, { rejectWithValue }) => {
    try {
      const token = SessionManager.getCookie('user_token');
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/category`, values, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const addCategorySlice = createSlice({
  name: 'addCategory',
  initialState: { loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addCategory.pending, (state) => { state.loading = true; })
      .addCase(addCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(addCategory.rejected, (state) => { state.loading = false; });
  }
});

export default addCategorySlice.reducer;
