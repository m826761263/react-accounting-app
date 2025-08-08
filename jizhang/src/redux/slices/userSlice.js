import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUserInfo as fetchUserInfoAPI, updateUserInfo as updateUserInfoAPI } from '../../services/dataService';

/**
 * 异步获取用户信息
 * @function fetchUserInfo
 * @returns {Promise<Object>} 用户信息
 */
export const fetchUserInfo = createAsyncThunk(
  'user/fetchUserInfo',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchUserInfoAPI();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 异步更新用户信息
 * @function updateUserInfo
 * @param {Object} userInfo - 更新的用户信息
 * @returns {Promise<Object>} 更新后的用户信息
 */
export const updateUserInfo = createAsyncThunk(
  'user/updateUserInfo',
  async (userInfo, { rejectWithValue }) => {
    try {
      const data = await updateUserInfoAPI(userInfo);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * 用户信息切片
 * @constant userSlice
 */
const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: null, // 用户信息
    loading: false, // 加载状态
    error: null,    // 错误信息
    isAuthenticated: false, // 认证状态
  },
  reducers: {
    // 登录操作
    login: (state, action) => {
      state.isAuthenticated = true;
      state.userInfo = action.payload;
    },
    // 登出操作
    logout: (state) => {
      state.isAuthenticated = false;
      state.userInfo = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 获取用户信息 - pending状态
      .addCase(fetchUserInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // 获取用户信息 - 成功状态
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
        state.isAuthenticated = true;
      })
      // 获取用户信息 - 失败状态
      .addCase(fetchUserInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      // 更新用户信息 - 成功状态
      .addCase(updateUserInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
      });
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;