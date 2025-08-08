import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactionsThunk, deleteTransactionThunk } from '../redux/slices/transactionSlice';
import { fetchCategories } from '../redux/slices/categorySlice';
import { Link } from 'react-router-dom';
import './TransactionPage.css';

/**
 * 交易记录页面组件
 * 显示所有交易记录，并提供筛选和搜索功能
 */
const TransactionPage = () => {
  const dispatch = useDispatch();
  const { transactions, loading, error } = useSelector(state => state.transactions);
  const { categories } = useSelector(state => state.categories);

  // 筛选状态
  const [filters, setFilters] = useState({
    type: 'all',
    categoryId: 'all',
    search: '',
    startDate: '',
    endDate: ''
  });

  // 组件加载时获取数据
  useEffect(() => {
    console.log('TransactionPage组件加载，获取交易和分类数据');
    dispatch(fetchTransactionsThunk());
    dispatch(fetchCategories());
  }, [dispatch]);

  // 监听分类数据变化
  useEffect(() => {
    console.log('分类数据更新:', categories);
  }, [categories]);

  // 处理筛选变更
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // 处理删除交易
  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这条交易记录吗？')) {
      await dispatch(deleteTransactionThunk(id));
      dispatch(fetchTransactionsThunk()); // 重新获取交易记录
    }
  };

  // 筛选交易记录
  const filteredTransactions = transactions.filter(transaction => {
    // 类型筛选
    if (filters.type !== 'all' && transaction.type !== filters.type) {
      return false;
    }

    // 分类筛选
    if (filters.categoryId !== 'all' && transaction.categoryId !== parseInt(filters.categoryId)) {
      return false;
    }

    // 搜索筛选
    if (filters.search && !(
      transaction.description?.toLowerCase().includes(filters.search.toLowerCase()) ||
      transaction.amount.toString().includes(filters.search)
    )) {
      return false;
    }

    // 日期筛选
    const transactionDate = new Date(transaction.date);
    if (filters.startDate && transactionDate < new Date(filters.startDate)) {
      return false;
    }
    if (filters.endDate && transactionDate > new Date(filters.endDate)) {
      return false;
    }

    return true;
  });

  // 根据日期排序，最新的在前
  const sortedTransactions = [...filteredTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  // 获取分类名称
  const getCategoryName = (categoryId) => {
    // 添加调试信息
    console.log('查找分类ID:', categoryId, '类型:', typeof categoryId);
    console.log('可用分类:', categories);
    
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      console.log('分类数据不是数组');
      return '未分类';
    }
    
    // 检查分类是否存在
    const category = categories.find(cat => {
      // 确保cat.id和categoryId类型一致
      const idMatch = String(cat.id) === String(categoryId);
      console.log(`比较分类ID: ${cat.id} (${typeof cat.id}) 和 ${categoryId} (${typeof categoryId}), 结果: ${idMatch}`);
      return idMatch;
    });
    
    if (category) {
      console.log(`找到分类: ${category.name}`);
      return category.name;
    } else {
      console.log('未找到分类');
      return '未分类';
    }
  };

  // 获取分类图标
  const getCategoryIcon = (categoryId) => {
    // 添加调试信息
    console.log('查找图标分类ID:', categoryId);
    
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      console.log('分类数据不是数组');
      return '📁';
    }
    
    // 检查分类是否存在
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    
    return category ? category.icon : '📁';
  };

  return (
    <div className="transaction-page">
      <header className="tp-page-header">
        <h1>交易记录</h1>
        <Link to="/transactions/add" className="tp-add-button">添加交易</Link>
      </header>

      {loading ? (
        <p className="tp-loading-message">加载中...</p>
      ) : error ? (
        <p className="tp-error-message">错误: {error}</p>
      ) : (
        <>:
          <section className="tp-filters-container">
            <div className="tp-filter-group">
              <label htmlFor="type-filter">交易类型:</label>
              <select
                id="type-filter"
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="tp-filter-select"
              >
                <option value="all">全部</option>
                <option value="income">收入</option>
                <option value="expense">支出</option>
              </select>
            </div>

            <div className="tp-filter-group">
              <label htmlFor="category-filter">分类:</label>
              <select
                id="category-filter"
                name="categoryId"
                value={filters.categoryId}
                onChange={handleFilterChange}
                className="tp-filter-select"
              >
                <option value="all">全部</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>

            <div className="tp-filter-group">
              <label htmlFor="search-filter">搜索:</label>
              <input
                type="text"
                id="search-filter"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="输入描述或金额"
                className="tp-filter-input"
              />
            </div>

            <div className="tp-filter-group">
              <label htmlFor="start-date-filter">开始日期:</label>
              <input
                type="date"
                id="start-date-filter"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                className="tp-filter-input"
              />
            </div>

            <div className="tp-filter-group">
              <label htmlFor="end-date-filter">结束日期:</label>
              <input
                type="date"
                id="end-date-filter"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                className="tp-filter-input"
              />
            </div>
          </section>

          <section className="transactions-list">
            {sortedTransactions.length === 0 ? (
              <p className="tp-no-transactions">没有找到匹配的交易记录</p>
            ) : (
              <table className="tp-transactions-table">
                <thead>
                  <tr>
                    <th>分类</th>
                    <th>描述</th>
                    <th>金额</th>
                    <th>日期</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTransactions.map(transaction => (
                    <tr key={transaction.id} className={`tp-${transaction.type}`}>
                      <td className="tp-category-cell">
                        <span className="tp-category-icon">{getCategoryIcon(transaction.categoryId)}</span>
                        <span className="category-name">{getCategoryName(transaction.categoryId)}</span>
                      </td>
                      <td>{transaction.description || '-'}</td>
                      <td className="tp-amount">
                        {transaction.type === 'income' ? '+' : '-'}
                        ¥{transaction.amount && !isNaN(transaction.amount) ? transaction.amount.toFixed(2) : '0.00'}
                      </td>
                      <td>{new Date(transaction.date).toLocaleDateString()}</td>
                      <td className="tp-actions-cell">
                        <Link to={`/transactions/${transaction.id}`} className="tp-action-link tp-view-link">查看</Link>
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="tp-action-link tp-delete-link"
                        >
                          删除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default TransactionPage;