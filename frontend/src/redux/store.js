import { configureStore } from '@reduxjs/toolkit';
import productListReducer from './slices/product/productList';
import productDetailsReducer from './slices/product/productDetails';
import productSearchReducer from './slices/product/productSearch';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    productList: productListReducer,
    productDetails: productDetailsReducer,
    productSearch: productSearchReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});
