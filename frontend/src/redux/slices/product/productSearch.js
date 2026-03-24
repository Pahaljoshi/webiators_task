import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  keyword: '',
  category: '',
  minPrice: '',
  maxPrice: '',
};

const productSearchSlice = createSlice({
  name: 'productSearch',
  initialState,
  reducers: {
    setSearchKeyword: (state, action) => {
      state.keyword = action.payload;
    },
    setCategoryFilter: (state, action) => {
      state.category = action.payload;
    },
    setPriceFilter: (state, action) => {
      state.minPrice = action.payload.minPrice;
      state.maxPrice = action.payload.maxPrice;
    },
    clearFilters: (state) => {
      state.keyword = '';
      state.category = '';
      state.minPrice = '';
      state.maxPrice = '';
    }
  },
});

export const { setSearchKeyword, setCategoryFilter, setPriceFilter, clearFilters } = productSearchSlice.actions;
export default productSearchSlice.reducer;
