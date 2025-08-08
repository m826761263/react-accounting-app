import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, deleteCategory } from '../redux/slices/categorySlice';
import { Link } from 'react-router-dom';
import './CategoryPage.css';

/**
 * 分类管理页面组件
 * 显示所有分类，并提供添加、编辑和删除功能
 */
const CategoryPage = () => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(state => state.categories);

  // 组件加载时获取分类数据
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // 处理删除分类
  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个分类吗？删除后，该分类下的交易记录将变为未分类。')) {
      await dispatch(deleteCategory(id));
      dispatch(fetchCategories()); // 重新获取分类
    }
  };

  // 按类型分组显示分类
  const expenseCategories = categories.filter(category => category.type === 'expense');
  const incomeCategories = categories.filter(category => category.type === 'income');

  // 查看分类数据
  const handleViewCategories = () => {
    console.log('当前分类数据:', categories);
    alert(JSON.stringify(categories, null, 2));
  };

  return (
    <div className="category-page">
      <header className="page-header">
        <h1>分类管理</h1>
        <Link to="/categories/add" className="add-button">添加分类</Link>
        <button onClick={handleViewCategories} className="view-categories-btn">
          查看分类数据
        </button>
      </header>

      {loading ? (
        <p className="loading-message">加载中...</p>
      ) : error ? (
        <p className="error-message">错误: {error}</p>
      ) : (
        <div className="categories-container">
          <section className="category-group">
            <h2 className="group-title expense-title">支出分类</h2>
            {expenseCategories.length === 0 ? (
              <p className="no-categories">暂无支出分类</p>
            ) : (
              <ul className="category-list">
                {expenseCategories.map(category => (
                  <li key={category.id} className="category-item">
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                    <div className="category-actions">
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="delete-button"
                      >
                        删除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="category-group">
            <h2 className="group-title income-title">收入分类</h2>
            {incomeCategories.length === 0 ? (
              <p className="no-categories">暂无收入分类</p>
            ) : (
              <ul className="category-list">
                {incomeCategories.map(category => (
                  <li key={category.id} className="category-item">
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                    <div className="category-actions">
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="delete-button"
                      >
                        删除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;