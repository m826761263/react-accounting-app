import React, { useEffect, useRef } from 'react';
// 修复ESLint警告：'useEffect has a missing dependency'的最佳实践
// 将processChartData函数移到useEffect内部，避免不必要的依赖项
// 使用chart.js的自动注册版本，它会自动注册所有控制器和元素
import 'chart.js/auto';
import { Chart } from 'chart.js';
import './Chart.css';

/**
 * 分类占比饼图组件
 * 显示不同分类的收支占比情况
 */
const CategoryPieChart = ({ transactions, categories }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // 处理图表数据
  useEffect(() => {
    // 销毁旧图表实例
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // 处理图表数据
    const processChartData = (transactions, categories) => {
      if (!transactions || transactions.length === 0 || !categories || categories.length === 0) {
        return null;
      }

      // 按分类分组计算金额
      const categoryMap = {};

      transactions.forEach(transaction => {
        const category = categories.find(cat => cat.id === transaction.categoryId);
        if (category) {
          const categoryName = category.name;
          if (!categoryMap[categoryName]) {
            categoryMap[categoryName] = 0;
          }
          categoryMap[categoryName] += transaction.amount;
        }
      });

      // 准备数据数组
      const labels = Object.keys(categoryMap);
      const values = Object.values(categoryMap);

      // 生成颜色数组
      const colors = generateColors(labels.length);

      return {
        labels,
        values,
        colors
      };
    };

    // 准备数据
    const data = processChartData(transactions, categories);

    // 创建新图表
    if (chartRef.current && data) {
      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: data.labels,
          datasets: [{
            data: data.values,
            backgroundColor: data.colors,
            borderColor: '#fff',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                padding: 20,
                boxWidth: 15
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const label = context.label || '';
                  const value = context.raw || 0;
                  const total = context.dataset.data.reduce((acc, val) => acc + val, 0);
                  const percentage = Math.round((value / total) * 100);
                  return `${label}: ¥${value.toFixed(2)} (${percentage}%)`;
                }
              }
            }
          },
          animation: {
            animateScale: true,
            animateRotate: true
          },
          cutout: '60%'
        }
      });
    }

    // 组件卸载时销毁图表
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [transactions, categories]);

  // 生成颜色数组
  const generateColors = (count) => {
    const baseColors = [
      '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6',
      '#1abc9c', '#e67e22', '#34495e', '#16a085', '#d35400',
      '#8e44ad', '#27ae60', '#c0392b', '#f1c40f', '#7f8c8d'
    ];

    // 如果需要的颜色超过基础颜色数量，则循环使用
    return Array.from({ length: count }, (_, i) => baseColors[i % baseColors.length]);
  };

  return (
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
      {(!transactions || transactions.length === 0 || !categories || categories.length === 0) ? (
        <p className="no-data-message">暂无数据</p>
      ) : null}
    </div>
  );
};

export default CategoryPieChart;