import React from 'react';
import './BudgetSummary.css';

/**
 * 预算摘要组件
 * 显示预算使用情况和剩余金额
 */
const BudgetSummary = ({ budgets, transactions }) => {
  // 计算每个预算的使用情况
  const calculateBudgetUsage = () => {
    if (!budgets || budgets.length === 0 || !transactions || transactions.length === 0) {
      return [];
    }

    return budgets.map(budget => {
      // 筛选出属于当前预算的交易
      const budgetTransactions = transactions.filter(transaction => {
        // 检查交易类别是否属于预算类别
        if (budget.categoryId && transaction.categoryId !== budget.categoryId) {
          return false;
        }

        // 检查交易日期是否在预算周期内
        const transactionDate = new Date(transaction.date);
        const budgetStartDate = new Date(budget.startDate);
        const budgetEndDate = new Date(budget.endDate);

        return transactionDate >= budgetStartDate && transactionDate <= budgetEndDate;
      });

      // 计算总支出
      const totalSpent = budgetTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      // 计算预算使用百分比
      const usagePercentage = (totalSpent / budget.amount) * 100;

      return {
        ...budget,
        totalSpent,
        remaining: budget.amount - totalSpent,
        usagePercentage: Math.min(usagePercentage, 100)
      };
    });
  };

  const budgetUsageData = calculateBudgetUsage();

  if (budgetUsageData.length === 0) {
    return <div className="budget-summary-empty">暂无预算数据</div>;
  }

  return (
    <div className="budget-summary">
      {budgetUsageData.map((budget, index) => (
        <div key={index} className="budget-item">
          <div className="budget-header">
            <h3>{budget.name}</h3>
            <p className="budget-amount">¥{budget.amount.toFixed(2)}</p>
          </div>
          <div className="budget-progress-container">
            <div
              className={`budget-progress ${
                budget.usagePercentage > 80 ? 'high-usage' : 
                budget.usagePercentage > 50 ? 'medium-usage' : 'low-usage'
              }`}
              style={{ width: `${budget.usagePercentage}%` }}
            ></div>
          </div>
          <div className="budget-details">
            <p className="used">已使用: ¥{budget.totalSpent.toFixed(2)}</p>
            <p className="remaining">剩余: ¥{budget.remaining.toFixed(2)}</p>
            <p className="percentage">{budget.usagePercentage.toFixed(1)}%</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BudgetSummary;