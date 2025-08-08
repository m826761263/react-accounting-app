import { configureStore } from '@reduxjs/toolkit';
import transactionReducer from './slices/transactionSlice';
import categoryReducer from './slices/categorySlice';
import budgetReducer from './slices/budgetSlice';
import userReducer from './slices/userSlice';

/**
 * Redux存储配置
 * 集成各个功能模块的reducer
 */
const store = configureStore({
  reducer: {
    // 交易记录模块
    transactions: transactionReducer,
    // 分类管理模块
    categories: categoryReducer,
    // 预算管理模块
    budgets: budgetReducer,
    // 用户信息模块
    user: userReducer,
  },
  // 中间件配置
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;