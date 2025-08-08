import React, { lazy, Suspense } from 'react';
import { Routes as ReactRoutes, Route } from 'react-router-dom';
import Loading from './components/common/Loading';

// 使用React.lazy懒加载组件
const HomePage = lazy(() => import('./pages/HomePage'));
const TransactionPage = lazy(() => import('./pages/TransactionPage'));
const AddTransaction = lazy(() => import('./components/transaction/AddTransaction'));
const TransactionDetail = lazy(() => import('./components/transaction/TransactionDetail'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const AddCategory = lazy(() => import('./components/category/AddCategory'));
const StatisticsPage = lazy(() => import('./pages/StatisticsPage'));
const BudgetPage = lazy(() => import('./pages/BudgetPage'));
const AddBudget = lazy(() => import('./components/budget/AddBudget'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

/**
 * 路由配置组件
 * 使用React.lazy和Suspense实现组件懒加载
 */
const Routes = () => {
  return (
    <Suspense fallback={<Loading />}>
      <ReactRoutes>
        {/* 首页路由 */}
        <Route path="/" element={<HomePage />} />

        {/* 交易记录相关路由 */}
        <Route path="/transactions" element={<TransactionPage />} />
        <Route path="/transactions/add" element={<AddTransaction />} />
        <Route path="/transactions/:id" element={<TransactionDetail />} />

        {/* 分类管理相关路由 */}
        <Route path="/categories" element={<CategoryPage />} />
        <Route path="/categories/add" element={<AddCategory />} />

        {/* 统计分析相关路由 */}
        <Route path="/statistics" element={<StatisticsPage />} />

        {/* 预算管理相关路由 */}
        <Route path="/budgets" element={<BudgetPage />} />
        <Route path="/budgets/add" element={<AddBudget />} />

        {/* 设置页面路由 */}
        <Route path="/settings" element={<SettingsPage />} />
      </ReactRoutes>
    </Suspense>
  );
};

export default Routes;