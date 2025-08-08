import React from 'react';
import { Link } from 'react-router-dom';
import './RecentTransactions.css';

/**
 * 最近交易记录组件
 * 显示最近的交易记录列表
 * @param {Object} props - 组件属性
 * @param {Array} props.transactions - 交易记录数组
 * @param {Array} props.categories - 分类数组
 */
const RecentTransactions = ({ transactions, categories }) => {
  // 根据日期排序，最新的在前
  const sortedTransactions = [...(transactions || [])].sort((a, b) => new Date(b.date) - new Date(a.date));

  // 获取分类名称
  const getCategoryName = (categoryId) => {
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      return '未分类';
    }
    
    // 检查分类是否存在，考虑类型匹配问题
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    return category ? category.name : '未分类';
  };

  // 获取分类图标
  const getCategoryIcon = (categoryId) => {
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      return '📁';
    }
    
    // 检查分类是否存在，考虑类型匹配问题
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    return category ? category.icon : '📁';
  };

  return (
    <div className="recent-transactions-container">
      {sortedTransactions.length === 0 ? (
        <p className="rt-no-transactions">暂无交易记录</p>
      ) : (
        <table className="rt-transactions-table">
          <thead>
            <tr>
              <th>分类</th>
              <th>描述</th>
              <th>金额</th>
              <th>日期</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.map(transaction => (
              <tr key={transaction.id} className={`rt-${transaction.type}`}> 
                <td className="rt-category-cell">
                  <span className="rt-category-icon">{getCategoryIcon(transaction.categoryId)}</span>
                  <span className="category-name">{getCategoryName(transaction.categoryId)}</span>
                </td>
                <td>{transaction.description || '-'}</td>
                <td className="rt-amount">
                  {transaction.type === 'income' ? '+' : '-'} 
                  ¥{transaction.amount.toFixed(2)}
                </td>
                <td>{new Date(transaction.date).toLocaleDateString()}</td>
                <td className="rt-action-cell">
                  <Link to={`/transactions/${transaction.id}`} className="rt-view-link">查看</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="rt-view-all-link-container">
        <Link to="/transactions" className="rt-view-all-link">查看全部</Link>
      </div>
    </div>
  );
};

export default RecentTransactions;