import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCategories as fetchCategoriesAPI, addCategory as addCategoryAPI, deleteCategory as deleteCategoryAPI } from '../../services/dataService';

/**
 * 异步获取分类数据
 * @function fetchCategories
 * @returns {Promise<Array>} 分类数据数组
 */
export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchCategoriesAPI();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步添加分类
 * @function addCategory
 * @param {Object} category - 分类数据
 * @returns {Promise<Object>} 添加的分类数据
 */
export const addCategory = createAsyncThunk(
  'categories/addCategory',
  async (category, { rejectWithValue }) => {
    try {
      const data = await addCategoryAPI(category);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步删除分类
 * @function deleteCategory
 * @param {string} id - 分类ID
 * @returns {Promise<string>} 删除的分类ID
 */
export const deleteCategory = createAsyncThunk(
  'categories/deleteCategory',
  async (id, { rejectWithValue }) => {
    try {
      await deleteCategoryAPI(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 分类管理切片
 * @constant categorySlice
 */
const categorySlice = createSlice({
  name: 'categories',
  initialState: {
    categories: [], // 分类数据数组
    loading: false, // 加载状态
    error: null,    // 错误信息
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 获取分类数据 - pending状态
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // 获取分类数据 - 成功状态
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      // 获取分类数据 - 失败状态
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 添加分类 - 成功状态
      .addCase(addCategory.fulfilled, (state, action) => {
        state.categories.push(action.payload);
      })
      // 删除分类 - 成功状态
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(cat => cat.id !== action.payload);
      });
  },
});

export default categorySlice.reducer;