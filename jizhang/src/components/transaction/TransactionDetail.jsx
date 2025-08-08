import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTransactionsThunk, deleteTransactionThunk } from '../../redux/slices/transactionSlice';
import { fetchCategories } from '../../redux/slices/categorySlice';
import './TransactionDetail.css';

/**
 * 交易详情组件
 * 显示单个交易记录的详细信息
 */
const TransactionDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { transactions, loading, error } = useSelector(state => state.transactions);
  const { categories } = useSelector(state => state.categories);
  const [transaction, setTransaction] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // 组件加载时获取数据
  useEffect(() => {
    dispatch(fetchTransactionsThunk());
    dispatch(fetchCategories());
  }, [dispatch, id]);

  // 当交易记录数据更新时，查找当前交易
  useEffect(() => {
    if (transactions.length > 0) {
      const foundTransaction = transactions.find(t => t.id === parseInt(id));
      if (foundTransaction) {
        setTransaction(foundTransaction);
      }
    }
  }, [transactions, id]);

  // 获取分类名称
  const getCategoryName = (categoryId) => {
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      console.log('分类数据不是数组');
      return '未分类';
    }
    
    // 查找分类，确保类型匹配
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    
    if (category) {
      return category.name;
    } else {
      console.log('未找到分类ID:', categoryId);
      return '未分类';
    }
  };

  // 获取分类图标
  const getCategoryIcon = (categoryId) => {
    // 确保categories是数组
    if (!Array.isArray(categories)) {
      console.log('分类数据不是数组');
      return '📁';
    }
    
    // 查找分类，确保类型匹配
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    
    return category ? category.icon : '📁';
  };

  // 处理删除交易
  const handleDelete = async () => {
    if (window.confirm('确定要删除这条交易记录吗？')) {
      setIsDeleting(true);
      try {
        await dispatch(deleteTransactionThunk(transaction.id));
        navigate('/transactions');
      } catch (error) {
        console.error('删除交易失败:', error);
        alert('删除交易失败，请重试');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  if (loading) {
    return <div className="loading-container"><p>加载中...</p></div>;
  }

  if (error) {
    return <div className="error-container"><p>错误: {error}</p></div>;
  }

  if (!transaction) {
    return <div className="not-found-container"><p>未找到该交易记录</p></div>;
  }

  return (
    <div className="transaction-detail-container">
      <header className="detail-header">
        <h1>交易详情</h1>
        <div className="header-actions">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="delete-button"
          >
            {isDeleting ? '删除中...' : '删除'}
          </button>
        </div>
      </header>

      <div className="transaction-card">
        <div className="transaction-type-badge" data-type={transaction.type}>
          {transaction.type === 'income' ? '收入' : '支出'}
        </div>

        <div className="transaction-amount">
          {transaction.type === 'income' ? '+' : '-'}
          ¥{transaction.amount.toFixed(2)}
        </div>

        <div className="transaction-info">
          <div className="info-item">
            <span className="info-label">分类:</span>
            <span className="info-value">
              <span className="category-icon">{getCategoryIcon(transaction.categoryId)}</span>
              {getCategoryName(transaction.categoryId)}
            </span>
          </div>

          <div className="info-item">
            <span className="info-label">描述:</span>
            <span className="info-value">{transaction.description || '-'}</span>
          </div>

          <div className="info-item">
            <span className="info-label">日期:</span>
            <span className="info-value">{new Date(transaction.date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button onClick={() => navigate('/transactions')} className="back-button">
          返回列表
        </button>
      </div>
    </div>
  );
};

export default TransactionDetail;