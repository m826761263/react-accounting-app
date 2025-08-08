import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import './Header.css';

/**
 * 头部导航组件
 * 显示应用标题和导航菜单
 */
const Header = () => {
  const location = useLocation();
  const { userInfo, isAuthenticated } = useSelector(state => state.user);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 切换移动菜单的显示状态
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // 关闭移动菜单
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // 监听路由变化，关闭移动菜单
  useEffect(() => {
    closeMobileMenu();
  }, [location]);

  // 导航菜单数据
  const navItems = [
    { path: '/', label: '首页' },
    { path: '/transactions', label: '交易记录' },
    { path: '/categories', label: '分类管理' },
    { path: '/statistics', label: '统计分析' },
    { path: '/budgets', label: '预算管理' },
  ];

  return (
    <header className="header-container">
      <div className="header-content">
        <div className="logo-container">
          <Link to="/" className="logo">
            <span className="logo-icon">💰</span>
            <span className="logo-text">记账本</span>
          </Link>
        </div>

        <nav className="nav-container">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 移动菜单按钮 */}
        <button
          className="mobile-menu-button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* 移动菜单 */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.path} className="mobile-nav-item">
                <Link
                  to={item.path}
                  className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="user-container">
          {isAuthenticated ? (
            <div className="user-info">
              <span className="user-name">{userInfo?.name || '用户'}</span>
              <button className="logout-button">退出登录</button>
            </div>
          ) : (
            <Link to="/login" className="login-button">
              登录
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;