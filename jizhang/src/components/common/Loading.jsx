import React from 'react';
import './Loading.css';

/**
 * 加载中动画组件
 * 用于路由懒加载或数据加载时显示加载状态
 */
const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="loading-text">加载中...</p>
    </div>
  );
};

export default Loading;