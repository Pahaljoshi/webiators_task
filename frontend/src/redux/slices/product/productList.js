import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts } from '../../../services/productService';

export const fetchProducts = createAsyncThunk(
  'productList/fetchProducts',
  async (params, { rejectWithValue }) => {
    try {
      const data = await getProducts(params);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  products: [],
  page: 1,
  pages: 1,
  total: 0,
  loading: false,
  error: null,
};

const productListSlice = createSlice({
  name: 'productList',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productListSlice.reducer;
