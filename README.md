# Web3 作品集 — 吉大通信工程学习路线

> 目标：12 周内做出 4 个可演示项目，用于 Web3 / 金融科技方向实习与校招面试。

## 你的优势（嵌入式背景）

| 嵌入式经验 | Web3 对应 |
|-----------|-----------|
| C 语言 | Solidity 语法非常接近 |
| 内存/指针 | 合约 storage vs memory |
| 中断/回调 | 事件 Event + 前端监听 |
| 状态机 | 合约状态变量 |

## 项目清单

| # | 项目 | 状态 | 目录 |
|---|------|------|------|
| 1 | OnChain Todo | **进行中** | `project-01-onchain-todo/` |
| 2 | ERC-20 Token + Faucet | 待做 | — |
| 3 | NFT Mint 平台 | 待做 | — |
| 4 | Staking DApp | 待做 | — |

## 技术栈（全程统一）

- **合约**: Solidity + Hardhat（Windows 友好，后期可学 Foundry）
- **前端**: Next.js + TypeScript + Tailwind + wagmi
- **链**: Sepolia 测试网（免费）
- **部署**: Vercel（前端）+ Etherscan（合约验证）

## 快速开始 — 项目 1

```powershell
# 1. 合约：编译 & 测试
cd project-01-onchain-todo/contracts
npm install
npm test

# 2. 本地链 + 部署（开两个终端）
npm run node          # 终端 A：启动本地链
npm run deploy:local  # 终端 B：部署合约

# 3. 前端
cd ../web
npm install
copy .env.example .env.local
npm run dev
# 浏览器打开 http://localhost:3000
```

## 银行 vs Web3 双线准备

- **银行/金融科技**：重点项目 2（Token）+ 项目 4（Staking），突出安全测试与合规意识
- **Web3 原生**：四个项目全做，项目 3 NFT 作视觉封面，项目 4 作技术深挖

详细周计划见 [ROADMAP.md](./ROADMAP.md)。
