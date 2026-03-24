import api from './api';

const processError = (error) => {
  return error.response && error.response.data.message
    ? error.response.data.message
    : error.message;
};

export const getProducts = async ({ keyword = '', page = 1, category = '', minPrice = '', maxPrice = '' } = {}) => {
  try {
    const { data } = await api.get('/products', {
      params: { keyword, page, category, minPrice, maxPrice }
    });
    return data;
  } catch (error) {
    throw new Error(processError(error));
  }
};

export const getProductById = async (id) => {
  try {
    const { data } = await api.get(`/products/${id}`);
    return data;
  } catch (error) {
    throw new Error(processError(error));
  }
};

export const getCategories = async () => {
  try {
    const { data } = await api.get('/categories');
    return data;
  } catch (error) {
    throw new Error(processError(error));
  }
};
