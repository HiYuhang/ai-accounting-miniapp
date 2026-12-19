# AI 记账小程序 (AI Accounting Mini-App)

一个简单的 AI 记账工具，支持自然语言快速记账、自动分类、收支统计。

## 特性

- 📝 **自然语言记账**：输入「今天中午吃饭花了 35 元」即可自动解析金额、分类、描述
- 🤖 **智能分类**：基于关键词自动分类（餐饮、交通、购物、娱乐等），可扩展为真正 LLM 调用
- 📊 **统计概览**：月度收支汇总、分类占比
- 💾 **本地存储**：数据存储在浏览器 localStorage，无需后端
- 📱 **移动端优先**：响应式设计，适合手机使用

## 快速开始

### 方式 1：直接使用（Web 版）

1. 克隆仓库
2. 用浏览器打开 `index.html`
3. 开始记账！

### 方式 2：微信小程序版

项目包含 `miniprogram/` 目录，为微信小程序结构。

1. 下载 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 导入 `miniprogram` 目录
3. 填写你的 AppID（测试号也可）
4. 预览运行

## AI 功能说明

当前使用规则引擎进行自然语言解析（无需 API Key，即开即用）。

如需对接真正 AI（推荐 DeepSeek / Grok / OpenAI）：

1. 在代码中找到 `parseWithAI` 函数
2. 配置你的 API Key 和端点
3. 用云函数或后端代理调用（小程序不能直接调用外部 API）

## 技术栈

- 前端：原生 HTML + CSS + JavaScript（Web 版）
- 小程序：微信原生（WXML + WXSS + JS）
- 存储：localStorage / 微信本地存储
- AI：规则引擎 + 可扩展 LLM 接口

## 使用示例

输入：
- `今天中午吃饭花了 35 元`
- `打车 28 元`
- `工资到账 8000`
- `买了件衣服 299`

## 许可证

MIT

## 后续计划

- [ ] 接入真正 LLM API
- [ ] 图片小票 OCR 识别
- [ ] 云端同步
- [ ] 多账本
- [ ] 导出 Excel

---

由 Grok 协助创建 🚀
