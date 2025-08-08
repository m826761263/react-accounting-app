import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTransactionThunk } from '../../redux/slices/transactionSlice';
import { fetchCategories } from '../../redux/slices/categorySlice';
import { useNavigate } from 'react-router-dom';
import './AddTransaction.css';

/**
 * 添加交易记录组件
 * 提供表单用于添加新的交易记录
 */
const AddTransaction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories, loading: categoriesLoading } = useSelector(state => state.categories);
  const { loading: transactionLoading } = useSelector(state => state.transactions);

  // 表单状态
  const [formData, setFormData] = useState({
    type: 'expense',
    categoryId: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [errors, setErrors] = useState({});

  // 组件加载时获取分类数据
  useEffect(() => {
    dispatch(fetchCategories());
    // 添加调试信息
    console.log('加载分类数据');
  }, [dispatch]);

  // 处理表单变更
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 验证表单
  const validateForm = () => {
    const newErrors = {};

    if (!formData.categoryId) {
      newErrors.categoryId = '请选择分类';
    }

    if (!formData.amount) {
      newErrors.amount = '请输入金额';
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = '请输入有效的金额';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      const transaction = {
        ...formData,
        amount: parseFloat(formData.amount)
      };

      // 添加调试信息
      console.log('提交的交易数据:', transaction);
      console.log('分类ID:', transaction.categoryId);

      try {
        await dispatch(addTransactionThunk(transaction));
        navigate('/transactions'); // 添加成功后跳转到交易记录页面
      } catch (error) {
        console.error('添加交易失败:', error);
        setErrors({ submit: '添加交易失败，请重试' });
      }
    }
  };

  return (
    <div className="add-transaction-container">
      <h2>添加交易记录</h2>

      {categoriesLoading ? (
        <p className="loading-message">加载分类中...</p>
      ) : (
        <form onSubmit={handleSubmit} className="transaction-form">
          <div className="form-group">
            <label htmlFor="type">交易类型</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="type"
                  value="expense"
                  checked={formData.type === 'expense'}
                  onChange={handleChange}
                />
                支出
              </label>
              <label>
                <input
                  type="radio"
                  name="type"
                  value="income"
                  checked={formData.type === 'income'}
                  onChange={handleChange}
                />
                收入
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="categoryId">分类</label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className={errors.categoryId ? 'error' : ''}
            >
              <option value="">请选择分类</option>
              {categories
                .filter(category => category.type === formData.type)
                .map(category => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
            </select>
            {errors.categoryId && <span className="error-message">{errors.categoryId}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="amount">金额</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              step="0.01"
              placeholder="请输入金额"
              className={errors.amount ? 'error' : ''}
            />
            {errors.amount && <span className="error-message">{errors.amount}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">描述</label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="请输入描述（可选）"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">日期</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          {errors.submit && <span className="error-message submit-error">{errors.submit}</span>}

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/transactions')} className="cancel-button">
              取消
            </button>
            <button type="submit" disabled={transactionLoading} className="submit-button">
              {transactionLoading ? '提交中...' : '提交'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddTransaction;