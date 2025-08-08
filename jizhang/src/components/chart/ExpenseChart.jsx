import React, { useEffect, useRef } from 'react';
// 使用chart.js的自动注册版本，它会自动注册所有控制器和元素
import 'chart.js/auto';
import { Chart } from 'chart.js';
import './Chart.css';

/**
 * 支出趋势图表组件
 * 显示各月份的支出趋势
 */
const ExpenseChart = ({ transactions, categories }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // 处理图表数据
  useEffect(() => {
    // 销毁旧图表实例
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // 准备数据
    const data = processChartData(transactions);

    // 创建新图表
    if (chartRef.current && data) {
      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '支出',
            data: data.values,
            borderColor: '#e74c3c',
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              callbacks: {
                label: function(context) {
                  return `支出: ¥${context.raw.toFixed(2)}`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return '¥' + value.toFixed(2);
                }
              }
            }
          },
          animation: {
            duration: 1000
          }
        }
      });
    }

    // 组件卸载时销毁图表
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [transactions]);

  // 处理图表数据
  const processChartData = (transactions) => {
    if (!transactions || transactions.length === 0) {
      return null;
    }

    // 月份标签
    const labels = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

    // 初始化月度数据
    const expenseData = new Array(12).fill(0);

    // 填充数据
    transactions
      .filter(transaction => transaction.type === 'expense')
      .forEach(transaction => {
        const month = new Date(transaction.date).getMonth();
        expenseData[month] += transaction.amount;
      });

    return {
      labels,
      values: expenseData
    };
  };

  return (
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default ExpenseChart;