import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBudget } from '../../redux/slices/budgetSlice';
import { useNavigate } from 'react-router-dom';
import './AddBudget.css';

/**
 * 添加预算组件
 * 提供表单用于添加新的预算
 */
const AddBudget = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 表单状态
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    period: 'monthly'
  });

  const [errors, setErrors] = useState({});

  // 预算周期选项
  const periodOptions = [
    { value: 'daily', label: '每日' },
    { value: 'weekly', label: '每周' },
    { value: 'monthly', label: '每月' },
    { value: 'yearly', label: '每年' }
  ];

  // 处理表单变更
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 验证表单
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入预算名称';
    } else if (formData.name.length < 2 || formData.name.length > 20) {
      newErrors.name = '预算名称长度应在2-20个字符之间';
    }

    if (!formData.amount.trim()) {
      newErrors.amount = '请输入预算金额';
    } else {
      const amount = parseFloat(formData.amount);
      if (isNaN(amount) || amount <= 0) {
        newErrors.amount = '请输入有效的预算金额';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const budgetData = {
          ...formData,
          amount: parseFloat(formData.amount),
          usedAmount: 0
        };

        await dispatch(addBudget(budgetData));
        navigate('/budgets'); // 添加成功后跳转到预算管理页面
      } catch (error) {
        console.error('添加预算失败:', error);
        setErrors({ submit: '添加预算失败，请重试' });
      }
    }
  };

  return (
    <div className="add-budget-container">
      <h2>添加预算</h2>

      <form onSubmit={handleSubmit} className="budget-form">
        <div className="form-group">
          <label htmlFor="name">预算名称</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="请输入预算名称"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="amount">预算金额</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="请输入预算金额"
            step="0.01"
            min="0.01"
            className={errors.amount ? 'error' : ''}
          />
          {errors.amount && <span className="error-message">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="period">预算周期</label>
          <select
            id="period"
            name="period"
            value={formData.period}
            onChange={handleChange}
            className="form-select"
          >
            {periodOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        {errors.submit && <span className="error-message submit-error">{errors.submit}</span>}

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/budgets')} className="cancel-button">
            取消
          </button>
          <button type="submit" className="submit-button">
            提交
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBudget;