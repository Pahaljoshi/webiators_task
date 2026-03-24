import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import SessionManager from '../../../../../utils/SessionManager';

export const categoryList = createAsyncThunk(
  'categoryList/fetch',
  async ({ pageSize, pageNo, search }, { rejectWithValue }) => {
    try {
      const token = SessionManager.getCookie('user_token');
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/category`, {
        params: { pageSize, pageNo, search },
        headers: { Authorization: `Bearer ${token}` }
      });
      return {
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      if (error.response?.status === 401) {
        // showTokenExpiredAlert()
      } else if (error.response?.status === 403) {
        // showAccessDeniedAlert()
      }
      return rejectWithValue(error.response?.data);
    }
  }
);

const categoryListSlice = createSlice({
  name: 'categoryList',
  initialState: { data: [], loading: false, headers: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(categoryList.pending, (state) => { state.loading = true; })
      .addCase(categoryList.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.headers = action.payload.headers;
      })
      .addCase(categoryList.rejected, (state) => { state.loading = false; });
  }
});

export default categoryListSlice.reducer;
