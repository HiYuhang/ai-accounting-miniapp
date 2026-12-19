Page({
  data: {
    username: '',
    password: ''
  },

  onUsername(e) {
    this.setData({ username: e.detail.value.trim() });
  },

  onPassword(e) {
    this.setData({ password: e.detail.value });
  },

  login() {
    const { username, password } = this.data;
    if (!username || !password) {
      wx.showToast({ title: '请输入用户名和密码', icon: 'none' });
      return;
    }

    const users = wx.getStorageSync('users') || {};
    if (users[username] && users[username].password === password) {
      wx.setStorageSync('currentUser', username);
      wx.switchTab ? wx.switchTab({ url: '/pages/index/index' }) : wx.redirectTo({ url: '/pages/index/index' });
    } else {
      wx.showToast({ title: '用户名或密码错误', icon: 'none' });
    }
  },

  register() {
    const { username, password } = this.data;
    if (!username || !password) {
      wx.showToast({ title: '请输入用户名和密码', icon: 'none' });
      return;
    }
    if (username.length < 2) {
      wx.showToast({ title: '用户名至少2位', icon: 'none' });
      return;
    }

    const users = wx.getStorageSync('users') || {};
    if (users[username]) {
      wx.showToast({ title: '用户名已存在', icon: 'none' });
      return;
    }

    users[username] = { password, createdAt: Date.now() };
    wx.setStorageSync('users', users);
    wx.setStorageSync('currentUser', username);
    wx.showToast({ title: '注册成功', icon: 'success' });
    setTimeout(() => {
      wx.redirectTo({ url: '/pages/index/index' });
    }, 800);
  }
});
