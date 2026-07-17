# 12 周学习打卡表（吉大通信大二 · 零基础版）

## 阶段 0：环境准备（第 1 天，今天）

- [ ] 安装 MetaMask 浏览器插件
- [ ] MetaMask 添加 Sepolia 测试网
- [ ] 领测试 ETH：https://sepoliafaucet.com
- [ ] 跑通本项目：`npm test` + `npm run dev`
- [ ] 注册 GitHub，创建第一个仓库

## 第 1–2 周：项目 1 OnChain Todo

**目标**：有一个 Live Demo 链接可以放进简历。

| 天 | 任务 | 验收 |
|----|------|------|
| D1 | JS 基础速成：变量、函数、async/await（2h） | 能读懂 `web/src/app/page.tsx` |
| D2 | 读 `TodoList.sol`，对照 C 语言理解 struct/mapping | 能口述合约有哪些函数 |
| D3 | 跑 `npm test`，改一个测试用例 | 测试全绿 |
| D4 | 本地链部署，MetaMask 连 localhost:8545 | 能添加一条 Todo |
| D5 | 部署到 Sepolia，Etherscan 验证合约 | 有合约地址 |
| D6 | 前端部署 Vercel，写 README | 有公开 Demo 链接 |
| D7 | 录 30 秒操作视频，更新 GitHub | 简历可写第一行 |

**简历描述模板**：
> 基于 Solidity/Hardhat 与 Next.js/wagmi 开发链上 Todo 应用，部署于 Sepolia 测试网，含完整单元测试与 Live Demo。

## 第 3–5 周：项目 2 ERC-20 Token + Faucet

- OpenZeppelin ERC20
- 转账、授权 approve 流程
- 防刷水龙头（时间锁 mapping）
- 面试题：transfer vs transferFrom

## 第 6–8 周：项目 3 NFT Mint 平台

- ERC-721 + IPFS（Pinata）
- 白名单 Merkle Tree（加分项）
- 作品集封面项目，UI 要好看

## 第 9–12 周：项目 4 Staking DApp（主项目）

- reward-per-token 奖励算法
- ReentrancyGuard 防重入
- Dashboard + 深度测试
- 写一篇技术博客

---

## 每日最低标准（大二课业忙也能坚持）

- **工作日**：30 分钟（读代码 / 改一个小功能）
- **周末**：2–3 小时（推进一个里程碑）

## 面试准备清单（第 12 周）

每个项目准备 3 个问题答案，写入各项目 `docs/INTERVIEW.md`：

1. 为什么这样设计？
2. 有什么安全风险？怎么防？
3. Gas 或性能上做了什么优化？

## 推荐免费资源

| 资源 | 用途 |
|------|------|
| [CryptoZombies](https://cryptozombies.io) | Solidity 游戏化入门 |
| [Solidity by Example](https://solidity-by-example.org) | 查语法 |
| [wagmi 文档](https://wagmi.sh) | 前端连钱包 |
| MDN JavaScript 教程 | JS 基础 |

## 与银行方向的结合点

面试银行科技部 / 金融科技岗时，强调：

- 智能合约测试与安全审计意识
- 分布式账本理解（非炒币）
- 密码学基础（通信专业优势：签名、哈希）
- 合规思维（权限控制、审计日志 Event）
