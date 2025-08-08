import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBudgets, deleteBudget } from '../redux/slices/budgetSlice';
import { Link } from 'react-router-dom';
import './BudgetPage.css';

/**
 * 预算管理页面组件
 * 显示和管理用户的预算信息
 */
const BudgetPage = () => {
  const dispatch = useDispatch();
  const { budgets, loading, error } = useSelector(state => state.budgets);

  // 组件加载时获取预算数据
  useEffect(() => {
    dispatch(fetchBudgets());
  }, [dispatch]);

  // 处理删除预算
  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个预算吗？')) {
      try {
        await dispatch(deleteBudget(id));
      } catch (err) {
        console.error('删除预算失败:', err);
        alert('删除预算失败，请重试');
      }
    }
  };

  // 计算预算使用百分比
  const calculateUsagePercentage = (budget) => {
    if (budget.amount <= 0) return 0;
    return Math.min(100, Math.round((budget.usedAmount / budget.amount) * 100));
  };

  return (
    <div className="budget-page">
      <header className="page-header">
        <h1>预算管理</h1>
        <Link to="/budgets/add" className="add-button">
          添加预算
        </Link>
      </header>

      {loading && <p className="loading-message">加载中...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="budgets-container">
          {budgets.length === 0 ? (
            <div className="no-data-container">
              <p>暂无预算数据</p>
              <Link to="/budgets/add" className="primary-button">
                立即添加
              </Link>
            </div>
          ) : (
            <div className="budget-list">
              {budgets.map(budget => {
                const usagePercentage = calculateUsagePercentage(budget);
                const isOverBudget = usagePercentage >= 100;

                return (
                  <div key={budget.id} className="budget-item">
                    <div className="budget-header">
                      <h3 className="budget-name">{budget.name}</h3>
                      <div className="budget-actions">
                        <button
                          className="delete-button"
                          onClick={() => handleDelete(budget.id)}
                        >
                          删除
                        </button>
                      </div>
                    </div>

                    <div className="budget-details">
                      <div className="budget-amount">
                        <span className="label">预算金额:</span>
                        <span className="value">¥{budget.amount.toFixed(2)}</span>
                      </div>

                      <div className="budget-used">
                        <span className="label">已使用:</span>
                        <span className={`value ${isOverBudget ? 'over-budget' : ''}`}>
                          ¥{budget.usedAmount.toFixed(2)} ({usagePercentage}%)
                        </span>
                      </div>

                      <div className="budget-remaining">
                        <span className="label">剩余:</span>
                        <span className={`value ${isOverBudget ? 'over-budget' : ''}`}>
                          ¥{(budget.amount - budget.usedAmount).toFixed(2)}
                        </span>
                      </div>

                      <div className="budget-period">
                        <span className="label">周期:</span>
                        <span className="value">{budget.period}</span>
                      </div>
                    </div>

                    <div className="progress-bar-container">
                      <div
                        className={`progress-bar ${isOverBudget ? 'over-budget' : ''}`}
                        style={{ width: `${usagePercentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BudgetPage;