import React from 'react';
import './Footer.css';

/**
 * 页脚组件
 * 显示应用版权信息和其他链接
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="copyright-info">
          <p>© {currentYear} 记账本应用. 保留所有权利.</p>
        </div>
        <div className="footer-links">
          <button className="footer-link">关于我们</button>
          <button className="footer-link">使用帮助</button>
          <button className="footer-link">隐私政策</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;