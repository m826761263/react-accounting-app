import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactionsThunk } from '../redux/slices/transactionSlice';
import { fetchCategories } from '../redux/slices/categorySlice';
import { fetchBudgets } from '../redux/slices/budgetSlice';
import { fetchUserInfo } from '../redux/slices/userSlice';
import RecentTransactions from '../components/transaction/RecentTransactions';
import ExpenseChart from '../components/chart/ExpenseChart';
import IncomeChart from '../components/chart/IncomeChart';
import BudgetSummary from '../components/budget/BudgetSummary';
import './HomePage.css';

/**
 * 首页组件
 * 显示账户总览、最近交易、收支统计和预算摘要
 */
const HomePage = () => {
  const dispatch = useDispatch();
  const { transactions, loading: transactionsLoading } = useSelector(state => state.transactions);
  const { categories, loading: categoriesLoading } = useSelector(state => state.categories);
  const { budgets, loading: budgetsLoading } = useSelector(state => state.budgets);
  const { userInfo, loading: userLoading } = useSelector(state => state.user);

  // 组件加载时获取数据
  useEffect(() => {
    dispatch(fetchTransactionsThunk());
    dispatch(fetchCategories());
    dispatch(fetchBudgets());
    dispatch(fetchUserInfo());
  }, [dispatch]);

  // 计算总收入和总支出
  const totalIncome = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpense = transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = totalIncome - totalExpense;

  // 加载状态判断
  const isLoading = transactionsLoading || categoriesLoading || budgetsLoading || userLoading;

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>记账应用</h1>
        {userInfo && <h2>欢迎回来，{userInfo.name || '用户'}</h2>}
      </header>

      <section className="account-summary">
        <div className="summary-card balance">
          <h3>账户余额</h3>
          <p className="amount">¥{balance.toFixed(2)}</p>
        </div>
        <div className="summary-card income">
          <h3>总收入</h3>
          <p className="amount">¥{totalIncome.toFixed(2)}</p>
        </div>
        <div className="summary-card expense">
          <h3>总支出</h3>
          <p className="amount">¥{totalExpense.toFixed(2)}</p>
        </div>
      </section>

      <div className="charts-container">
        <section className="chart-card">
          <h3>支出统计</h3>
          {!isLoading ? <ExpenseChart transactions={transactions} categories={categories} /> : <p>加载中...</p>}
        </section>
        <section className="chart-card">
          <h3>收入统计</h3>
          {!isLoading ? <IncomeChart transactions={transactions} categories={categories} /> : <p>加载中...</p>}
        </section>
      </div>

      <section className="recent-transactions">
        <h3>最近交易</h3>
        {!isLoading ? (
          <RecentTransactions transactions={transactions.slice(0, 5)} categories={categories} />
        ) : (
          <p>加载中...</p>
        )}
      </section>

      <section className="budget-summary">
        <h3>预算摘要</h3>
        {!isLoading ? <BudgetSummary budgets={budgets} transactions={transactions} /> : <p>加载中...</p>}
      </section>
    </div>
  );
};

export default HomePage;