// 简单 AI 记账 Web 版逻辑
const STORAGE_KEY = 'ai_accounting_transactions';

let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

const categories = {
  '餐饮': ['吃', '饭', '午', '晚', '餐', '火锅', '咖啡', '茶', '食'],
  '交通': ['打车', '出租', '地铁', '公交', '交通', '油', '加油'],
  '购物': ['买', '衣服', '鞋', '购物', '淘宝', '京东'],
  '娱乐': ['电影', '游戏', '娱乐', 'KTV', '唱歌'],
  '生活': ['水费', '电费', '煤气', '房租', '物业'],
  '工资': ['工资', '薪水', '收入', '到账'],
  '其他': []
};

function parseInput(text) {
  const amountMatch = text.match(/(\d+(\.\d+)?)\s*(元|块)?/);
  if (!amountMatch) return null;

  const amount = parseFloat(amountMatch[1]);
  const isIncome = /工资|薪水|收入|到账/.test(text);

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
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function render() {
  const list = document.getElementById('list');
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  let monthExpense = 0, monthIncome = 0;
  transactions.forEach(t => {
    const d = new Date(t.date);
    if (d.getMonth() === month && d.getFullYear() === year) {
      if (t.type === 'expense') monthExpense += t.amount;
      else monthIncome += t.amount;
    }
  });

  document.getElementById('monthExpense').textContent = monthExpense.toFixed(2);
  document.getElementById('monthIncome').textContent = monthIncome.toFixed(2);

  if (transactions.length === 0) {
    list.innerHTML = '<div class="empty">还没有记录，快去记一笔吧～</div>';
    return;
  }

  list.innerHTML = transactions.slice().reverse().map(t => `
    <div class="item">
      <div class="item-left">
        <div class="item-desc">${t.description}</div>
        <div class="item-meta">${t.date} · ${t.category}</div>
      </div>
      <div class="item-amount ${t.type}">${t.type === 'expense' ? '-' : '+'}${t.amount.toFixed(2)}</div>
      <div class="delete" onclick="deleteItem(${t.id})">×</div>
    </div>
  `).join('');
}

function deleteItem(id) {
  transactions = transactions.filter(t => t.id !== id);
  save();
  render();
}

document.getElementById('addBtn').onclick = () => {
  const input = document.getElementById('input');
  const text = input.value.trim();
  if (!text) return;

  const parsed = parseInput(text);
  if (!parsed) {
    alert('未识别到金额，请包含数字，例如：吃饭 35 元');
    return;
  }

  transactions.push(parsed);
  save();
  input.value = '';
  render();
};

document.getElementById('input').onkeypress = (e) => {
  if (e.key === 'Enter') document.getElementById('addBtn').click();
};

render();
