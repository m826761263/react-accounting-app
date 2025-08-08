import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchBudgets as fetchBudgetsAPI, addBudget as addBudgetAPI, deleteBudget as deleteBudgetAPI } from '../../services/dataService';

/**
 * 异步获取预算数据
 * @function fetchBudgets
 * @returns {Promise<Array>} 预算数据数组
 */
export const fetchBudgets = createAsyncThunk(
  'budgets/fetchBudgets',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchBudgetsAPI();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步添加预算
 * @function addBudget
 * @param {Object} budget - 预算数据
 * @returns {Promise<Object>} 添加的预算数据
 */
export const addBudget = createAsyncThunk(
  'budgets/addBudget',
  async (budget, { rejectWithValue }) => {
    try {
      const data = await addBudgetAPI(budget);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步删除预算
 * @function deleteBudget
 * @param {string} id - 预算ID
 * @returns {Promise<string>} 删除的预算ID
 */
export const deleteBudget = createAsyncThunk(
  'budgets/deleteBudget',
  async (id, { rejectWithValue }) => {
    try {
      await deleteBudgetAPI(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 预算管理切片
 * @constant budgetSlice
 */
const budgetSlice = createSlice({
  name: 'budgets',
  initialState: {
    budgets: [],    // 预算数据数组
    loading: false, // 加载状态
    error: null,    // 错误信息
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 获取预算数据 - pending状态
      .addCase(fetchBudgets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // 获取预算数据 - 成功状态
      .addCase(fetchBudgets.fulfilled, (state, action) => {
        state.loading = false;
        state.budgets = action.payload;
      })
      // 获取预算数据 - 失败状态
      .addCase(fetchBudgets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 添加预算 - 成功状态
      .addCase(addBudget.fulfilled, (state, action) => {
        state.budgets.push(action.payload);
      })
      // 删除预算 - 成功状态
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.budgets = state.budgets.filter(budget => budget.id !== action.payload);
      });
  },
});

export default budgetSlice.reducer;