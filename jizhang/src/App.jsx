import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Routes from './routes';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import './App.css';

/**
 * 主应用组件
 * 负责配置Redux、路由和应用布局
 */
function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app-container">
          {/* 页面头部导航 */}
          <Header />
          {/* 主要内容区域 */}
          <main className="main-content">
            <Routes />
          </main>
          {/* 页面底部 */}
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;