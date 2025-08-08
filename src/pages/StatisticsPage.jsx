import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactionsThunk } from '../redux/slices/transactionSlice';
import { fetchCategories } from '../redux/slices/categorySlice';
import MonthlyChart from '../components/chart/MonthlyChart';
import CategoryPieChart from '../components/chart/CategoryPieChart';
import './StatisticsPage.css';

/**
 * 统计分析页面组件
 * 显示收支统计图表和分类统计图表
 */
const StatisticsPage = () => {
  const dispatch = useDispatch();
  const { transactions, loading: transactionsLoading } = useSelector(state => state.transactions);
  const { categories, loading: categoriesLoading } = useSelector(state => state.categories);

  // 筛选状态
  const [filters, setFilters] = useState({
    year: new Date().getFullYear(),
    type: 'all'
  });

  // 生成年份选项（近5年）
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 5 }, (_, i) => currentYear - i);

  // 组件加载时获取数据
  useEffect(() => {
    dispatch(fetchTransactionsThunk());
    dispatch(fetchCategories());
  }, [dispatch]);

  // 处理筛选变更
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // 筛选交易记录
  const filteredTransactions = transactions.filter(transaction => {
    // 年份筛选
    const transactionYear = new Date(transaction.date).getFullYear();
    if (transactionYear !== filters.year) {
      return false;
    }

    // 类型筛选
    if (filters.type !== 'all' && transaction.type !== filters.type) {
      return false;
    }

    return true;
  });

  // 加载状态判断
  const isLoading = transactionsLoading || categoriesLoading;

  return (
    <div className="statistics-page">
      <header className="page-header">
        <h1>统计分析</h1>
      </header>

      <section className="filters-container">
        <div className="filter-group">
          <label htmlFor="year-filter">年份:</label>
          <select
            id="year-filter"
            name="year"
            value={filters.year}
            onChange={handleFilterChange}
            className="filter-select"
          >
            {yearOptions.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="type-filter">类型:</label>
          <select
            id="type-filter"
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="filter-select"
          >
            <option value="all">全部</option>
            <option value="income">收入</option>
            <option value="expense">支出</option>
          </select>
        </div>
      </section>

      <div className="charts-container">
        <section className="chart-card">
          <h3>月度收支趋势</h3>
          {!isLoading ? (
            <MonthlyChart transactions={filteredTransactions} type={filters.type} />
          ) : (
            <p>加载中...</p>
          )}
        </section>

        <section className="chart-card">
          <h3>分类占比</h3>
          {!isLoading ? (
            <CategoryPieChart transactions={filteredTransactions} categories={categories} />
          ) : (
            <p>加载中...</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default StatisticsPage;