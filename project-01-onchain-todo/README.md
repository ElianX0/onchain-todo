# Project 1: OnChain Todo

链上待办事项 DApp —— Web3 作品集第一个项目。

## Links

| | URL |
|---|-----|
| Live Demo | _部署 Vercel 后填入_ |
| Contract (Sepolia) | _部署 Sepolia 后填入_ |
| GitHub | _推送 GitHub 后填入_ |

## 功能

- MetaMask 钱包连接
- 添加 Todo 上链
- 切换完成状态
- 仅显示当前钱包的 Todo

## 技术栈

| 部分 | 技术 |
|------|------|
| 合约 | Solidity 0.8.24 + Hardhat |
| 前端 | Next.js 15 + TypeScript + Tailwind |
| 连链 | wagmi + viem |
| 测试 | Hardhat + Chai |

## 快速开始

### 第一步：合约

```powershell
cd contracts
npm install
npm test
```

### 第二步：本地链部署

**终端 A** — 启动本地区块链：

```powershell
npm run node
```

**终端 B** — 部署合约：

```powershell
npm run deploy:local
```

部署脚本会自动把合约地址和 ABI 写入 `../web/src/contracts/TodoList.json`。

### 第三步：配置 MetaMask

1. 添加网络：Hardhat Local
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - 货币符号: ETH
2. 导入 Hardhat 测试账户（`npm run node` 终端会显示私钥，选第一个账户即可）

### 第四步：前端

```powershell
cd ../web
npm install
npm run dev
```

浏览器打开 http://localhost:3000 ，连接 MetaMask，开始使用。

## 部署到 Sepolia 测试网

1. 复制 `contracts/.env.example` 为 `.env`，填入 RPC URL 和私钥
2. `npm run deploy:sepolia`
3. 在 [Sepolia Etherscan](https://sepolia.etherscan.io) 验证合约
4. 前端部署到 [Vercel](https://vercel.com)

## 目录结构

```
project-01-onchain-todo/
├── contracts/
│   ├── contracts/TodoList.sol   # 智能合约
│   ├── test/TodoList.test.js    # 单元测试
│   └── scripts/deploy.js        # 部署脚本
└── web/
    └── src/
        ├── app/page.tsx          # 主页面
        ├── components/           # UI 组件
        └── lib/contract.ts       # 合约交互封装
```

## 学习要点（嵌入式类比）

| Solidity | C / 嵌入式 |
|----------|-----------|
| `struct Todo` | 结构体 |
| `mapping` | 哈希表 |
| `storage` | 全局/静态存储 |
| `memory` | 栈上临时变量 |
| `event` | 中断/回调通知 |
| `msg.sender` | 调用者标识 |

## 面试准备

见 [docs/INTERVIEW.md](./docs/INTERVIEW.md)
