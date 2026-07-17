# Day 1 学习笔记 —— 从这里开始

欢迎！今天你的目标：**跑通整个项目**。

## 今日任务清单（约 2 小时）

- [ ] 1. 安装 MetaMask（Chrome/Edge 插件）
- [ ] 2. 在 `contracts/` 运行 `npm install` 和 `npm test`
- [ ] 3. 终端 A 运行 `npm run node`
- [ ] 4. 终端 B 运行 `npm run deploy:local`
- [ ] 5. MetaMask 添加 Hardhat Local 网络（Chain ID 31337）
- [ ] 6. 导入测试账户私钥（node 终端第一个账户）
- [ ] 7. 在 `web/` 运行 `npm install` 和 `npm run dev`
- [ ] 8. 浏览器打开 localhost:3000，添加一条 Todo

## 你需要先懂的 3 个概念

### 1. 智能合约 = 部署在链上的程序

文件：`contracts/contracts/TodoList.sol`

就像嵌入式里烧录到 MCU 的固件，只不过跑在全球节点组成的「计算机」上。

### 2. 钱包 = 你的身份 + 签名器

MetaMask 持有私钥，每笔上链操作需要你「签名确认」，类似身份认证。

### 3. 前端 = 普通网页 + 连链库

文件：`web/src/components/TodoApp.tsx`

用 wagmi 调用合约函数，用户无感知地跟区块链交互。

## 遇到问题时

| 现象 | 解决 |
|------|------|
| `forge not found` | 正常，我们用 Hardhat，不需要 Foundry |
| MetaMask 交易失败 | 检查网络是否为 Hardhat Local 31337 |
| 合约地址未配置 | 先运行 `deploy:local` |
| npm install 慢 | 可试 `npm config set registry https://registry.npmmirror.com` |

## 明天（Day 2）

阅读 `TodoList.sol` 每一行，对照 `docs/INTERVIEW.md` 理解设计原因。
