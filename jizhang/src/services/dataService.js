import { openDB } from 'idb';

// 数据库名称和版本
const DB_NAME = 'AccountingDB';
const DB_VERSION = 1;

/**
 * 打开数据库
 * @function openDatabase
 * @returns {Promise<IDBDatabase>} 数据库实例
 */
const openDatabase = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 创建交易记录表
      if (!db.objectStoreNames.contains('transactions')) {
        db.createObjectStore('transactions', { keyPath: 'id', autoIncrement: true });
      }
      // 创建分类表
      if (!db.objectStoreNames.contains('categories')) {
        db.createObjectStore('categories', { keyPath: 'id', autoIncrement: true });
      }
      // 创建预算表
      if (!db.objectStoreNames.contains('budgets')) {
        db.createObjectStore('budgets', { keyPath: 'id', autoIncrement: true });
      }
      // 创建用户表
      if (!db.objectStoreNames.contains('user')) {
        db.createObjectStore('user', { keyPath: 'id' });
      }
    },
  });
};

/**
 * 交易记录相关操作
 */
// 获取所有交易记录
export const fetchTransactions = async () => {
  const db = await openDatabase();
  return db.getAll('transactions');
};

// 添加交易记录
export const addTransaction = async (transaction) => {
  const db = await openDatabase();
  const newTransaction = {
    ...transaction,
    date: transaction.date || new Date().toISOString(),
  };
  return db.add('transactions', newTransaction);
};

// 更新交易记录
export const updateTransaction = async (transaction) => {
  const db = await openDatabase();
  return db.put('transactions', transaction);
};

// 删除交易记录
export const deleteTransaction = async (id) => {
  const db = await openDatabase();
  return db.delete('transactions', id);
};

/**
 * 分类相关操作
 */
// 获取所有分类
export const fetchCategories = async () => {
  console.log('获取所有分类');
  const db = await openDatabase();
  let categories = await db.getAll('categories');
  console.log('获取到的分类:', categories);

  // 如果没有分类，初始化默认分类
  if (categories.length === 0) {
    const defaultCategories = [
      { name: '餐饮', type: 'expense', icon: '🍔' },
      { name: '交通', type: 'expense', icon: '🚗' },
      { name: '住房', type: 'expense', icon: '🏠' },
      { name: '购物', type: 'expense', icon: '🛍️' },
      { name: '娱乐', type: 'expense', icon: '🎮' },
      { name: '工资', type: 'income', icon: '💰' },
      { name: '投资', type: 'income', icon: '📈' },
      { name: '礼金', type: 'income', icon: '🎁' },
    ];

    console.log('没有分类，初始化默认分类');
    // 添加默认分类
    for (const category of defaultCategories) {
      await db.add('categories', category);
    }

    categories = defaultCategories;
    console.log('初始化默认分类完成:', categories);
  }

  return categories;
};

// 添加分类
export const addCategory = async (category) => {
  const db = await openDatabase();
  return db.add('categories', category);
};

// 更新分类
export const updateCategory = async (category) => {
  const db = await openDatabase();
  return db.put('categories', category);
};

// 删除分类
export const deleteCategory = async (id) => {
  const db = await openDatabase();
  return db.delete('categories', id);
};

/**
 * 预算相关操作
 */
// 获取所有预算
export const fetchBudgets = async () => {
  const db = await openDatabase();
  return db.getAll('budgets');
};

// 添加预算
export const addBudget = async (budget) => {
  const db = await openDatabase();
  return db.add('budgets', budget);
};

// 更新预算
export const updateBudget = async (budget) => {
  const db = await openDatabase();
  return db.put('budgets', budget);
};

// 删除预算
export const deleteBudget = async (id) => {
  const db = await openDatabase();
  return db.delete('budgets', id);
};

/**
 * 用户相关操作
 */
// 获取用户信息
export const fetchUserInfo = async () => {
  const db = await openDatabase();
  return db.get('user', 1); // 假设只有一个用户，ID为1
};

// 更新用户信息
export const updateUserInfo = async (userInfo) => {
  const db = await openDatabase();
  return db.put('user', { ...userInfo, id: 1 }); // 确保ID为1
};