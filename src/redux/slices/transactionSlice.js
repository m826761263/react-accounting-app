import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTransactions, addTransaction, updateTransaction, deleteTransaction } from '../../services/dataService';

/**
 * 异步获取交易数据
 * @function fetchTransactions
 * @returns {Promise<Array>} 交易数据数组
 */
export const fetchTransactionsThunk = createAsyncThunk(
  'transactions/fetchTransactions',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchTransactions();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步添加交易
 * @function addTransaction
 * @param {Object} transaction - 交易数据
 * @returns {Promise<Object>} 添加的交易数据
 */
export const addTransactionThunk = createAsyncThunk(
  'transactions/addTransaction',
  async (transaction, { rejectWithValue }) => {
    try {
      const data = await addTransaction(transaction);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步删除交易
 * @function deleteTransaction
 * @param {string} id - 交易ID
 * @returns {Promise<string>} 删除的交易ID
 */
export const deleteTransactionThunk = createAsyncThunk(
  'transactions/deleteTransaction',
  async (id, { rejectWithValue }) => {
    try {
      await deleteTransaction(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步更新交易
 * @function updateTransaction
 * @param {Object} transaction - 交易数据，包含ID
 * @returns {Promise<Object>} 更新后的交易数据
 */
export const updateTransactionThunk = createAsyncThunk(
  'transactions/updateTransaction',
  async (transaction, { rejectWithValue }) => {
    try {
      const data = await updateTransaction(transaction);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 交易记录切片
 * @constant transactionSlice
 */
const transactionSlice = createSlice({
  name: 'transactions',
  initialState: {
    transactions: [], // 交易数据数组
    loading: false,   // 加载状态
    error: null,      // 错误信息
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 获取交易数据 -  pending状态
      .addCase(fetchTransactionsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // 获取交易数据 - 成功状态
      .addCase(fetchTransactionsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.transactions = action.payload;
      })
      // 获取交易数据 - 失败状态
      .addCase(fetchTransactionsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 添加交易 - 成功状态
      .addCase(addTransactionThunk.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
      })
      // 删除交易 - 成功状态
      .addCase(deleteTransactionThunk.fulfilled, (state, action) => {
        state.transactions = state.transactions.filter(t => t.id !== action.payload);
      })
      // 更新交易 - 成功状态
      .addCase(updateTransactionThunk.fulfilled, (state, action) => {
        const index = state.transactions.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.transactions[index] = action.payload;
        }
      });
  },
});

// 函数已通过export const方式导出，无需重复导出
export default transactionSlice.reducer;