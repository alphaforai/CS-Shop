# Crypto Shop - 加密货币礼品卡商城

基于 Next.js 的礼品卡商城，支持使用 Bitcoin、Ethereum、USDT、USDC、Dogecoin 等加密货币支付（类似 [Bitrefill](https://www.bitrefill.com/)）。

## 功能

- **商品浏览**：电商、游戏、餐饮、旅行、娱乐、零售等分类礼品卡
- **购物车**：多面额、多数量，本地持久化
- **加密货币结账**：选择 BTC/ETH/USDT/USDC/DOGE 支付，显示应付金额与演示支付流程
- **深色主题**：琥珀色强调，适配阅读与长时间使用

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context（购物车状态 + localStorage 持久化）

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 生产构建

```bash
npm run build
npm start
```

## 接入真实加密货币支付

当前结账页为**演示流程**（模拟汇率与支付确认）。要接入真实支付可考虑：

1. **NOWPayments** / **CoinGate**：提供 API 创建支付、查询状态、Webhook 回调
2. 在 `lib/crypto.ts` 中调用其汇率 API 替换 `usdToCrypto`
3. 在结账页调用其「创建支付」API，展示真实收款地址、金额与二维码
4. 通过 Webhook 或轮询确认支付后发放礼品卡（需自建订单与发卡逻辑）

## 项目结构

- `app/` - 页面与布局（首页、商品详情、购物车、结账）
- `components/` - Header、ProductCard
- `context/` - CartContext（购物车状态）
- `lib/` - 类型、商品数据、加密货币工具（汇率等）
