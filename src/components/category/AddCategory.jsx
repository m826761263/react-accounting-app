import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCategory } from '../../redux/slices/categorySlice';
import { useNavigate } from 'react-router-dom';
import './AddCategory.css';

/**
 * 添加分类组件
 * 提供表单用于添加新的分类
 */
const AddCategory = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 表单状态
  const [formData, setFormData] = useState({
    type: 'expense',
    name: '',
    icon: '📝'
  });

  const [errors, setErrors] = useState({});

  // 预设图标选项
  const iconOptions = [
    '🍔', '🚗', '🏠', '🛍️', '🎮', '🍿', '📚', '💊', '💰', '📈', '🎁', '💼', '📱', '⚡'
  ];

  // 处理表单变更
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 处理图标选择
  const handleIconSelect = (icon) => {
    setFormData(prev => ({ ...prev, icon }));
  };

  // 验证表单
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入分类名称';
    } else if (formData.name.length < 2 || formData.name.length > 20) {
      newErrors.name = '分类名称长度应在2-20个字符之间';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        await dispatch(addCategory(formData));
        navigate('/categories'); // 添加成功后跳转到分类管理页面
      } catch (error) {
        console.error('添加分类失败:', error);
        setErrors({ submit: '添加分类失败，请重试' });
      }
    }
  };

  return (
    <div className="add-category-container">
      <h2>添加分类</h2>

      <form onSubmit={handleSubmit} className="category-form">
        <div className="form-group">
          <label htmlFor="type">分类类型</label>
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
          <label htmlFor="name">分类名称</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="请输入分类名称"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>选择图标</label>
          <div className="icon-selector">
            {iconOptions.map((icon, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleIconSelect(icon)}
                className={formData.icon === icon ? 'selected' : ''}
              >
                {icon}
              </button>
            ))}
          </div>
          <p className="selected-icon">已选图标: {formData.icon}</p>
        </div>

        {errors.submit && <span className="error-message submit-error">{errors.submit}</span>}

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/categories')} className="cancel-button">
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

export default AddCategory;