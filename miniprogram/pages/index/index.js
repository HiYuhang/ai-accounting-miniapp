const STORAGE_PREFIX = 'transactions_';

Page({
  data: {
    currentUser: '',
    inputText: '',
    transactions: [],
    monthExpense: '0.00',
    monthIncome: '0.00'
  },

  onLoad() {
    const user = wx.getStorageSync('currentUser');
    if (!user) {
      wx.redirectTo({ url: '/pages/login/login' });
      return;
    }
    this.setData({ currentUser: user });
    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const user = this.data.currentUser;
    const list = wx.getStorageSync(STORAGE_PREFIX + user) || [];
    this.setData({ transactions: list.slice().reverse() });
    this.calcSummary(list);
  },

  calcSummary(list) {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    let expense = 0, income = 0;

    list.forEach(t => {
      const d = new Date(t.date);
      if (d.getMonth() === month && d.getFullYear() === year) {
        if (t.type === 'expense') expense += t.amount;
        else income += t.amount;
      }
    });

    this.setData({
      monthExpense: expense.toFixed(2),
      monthIncome: income.toFixed(2)
    });
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  parseInput(text) {
    const amountMatch = text.match(/(\d+(\.\d+)?)\s*(元|块)?/);
    if (!amountMatch) return null;

    const amount = parseFloat(amountMatch[1]);
    const isIncome = /工资|薪水|收入|到账|收到/.test(text);

    const categories = {
      '餐饮': ['吃', '饭', '午', '晚', '餐', '火锅', '咖啡', '茶', '食', '早餐'],
      '交通': ['打车', '出租', '地铁', '公交', '交通', '油', '加油', '滴滴'],
      '购物': ['买', '衣服', '鞋', '购物', '淘宝', '京东', '拼多多'],
      '娱乐': ['电影', '游戏', '娱乐', 'KTV', '唱歌', '游玩'],
      '生活': ['水费', '电费', '煤气', '房租', '物业', '手机'],
      '工资': ['工资', '薪水', '收入', '到账'],
      '其他': []
    };

    let category = '其他';
    for (const [cat, keywords] of Object.entries(categories)) {
      if (keywords.some(kw => text.includes(kw))) {
        category = cat;
        break;
      }
    }

    const description = text.replace(/\d+(\.\d+)?\s*(元|块)?/g, '').trim() || '记账';

    return {
      id: Date.now(),
      amount,
      type: isIncome ? 'income' : 'expense',
      category,
      description,
      date: new Date().toISOString().slice(0, 10),
      raw: text
    };
  },

  addRecord() {
    const text = this.data.inputText.trim();
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    const parsed = this.parseInput(text);
    if (!parsed) {
      wx.showToast({ title: '未识别到金额，请包含数字', icon: 'none' });
      return;
    }

    const user = this.data.currentUser;
    const key = STORAGE_PREFIX + user;
    const list = wx.getStorageSync(key) || [];
    list.push(parsed);
    wx.setStorageSync(key, list);

    this.setData({ inputText: '' });
    this.loadData();
    wx.showToast({ title: '记账成功', icon: 'success' });
  },

  deleteRecord(e) {
    const id = e.currentTarget.dataset.id;
    const user = this.data.currentUser;
    const key = STORAGE_PREFIX + user;
    let list = wx.getStorageSync(key) || [];
    list = list.filter(t => t.id !== id);
    wx.setStorageSync(key, list);
    this.loadData();
  },

  logout() {
    wx.removeStorageSync('currentUser');
    wx.redirectTo({ url: '/pages/login/login' });
  }
});
