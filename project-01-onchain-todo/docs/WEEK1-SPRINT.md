# 项目 1 · 7 天冲刺计划

> 目标：7 天后有 GitHub + Sepolia 合约 + Vercel Demo，可写进简历。

## 每日任务

| 天 | 任务 | 验收标准 |
|----|------|----------|
| **D1** ✅ | 本地跑通 | 添加 Todo 成功 |
| **D2** | 读懂合约 + 改一行代码 | 能口述 addTodo 流程；改测试并通过 |
| **D3** | 读懂前端 + 改 UI | 能解释 wagmi 读写；改标题/颜色 |
| **D4** | GitHub 上传 | 仓库公开，README 中英各一版 |
| **D5** | 部署 Sepolia | Etherscan 有合约地址 |
| **D6** | Vercel 部署前端 | 有 https://xxx.vercel.app |
| **D7** | 打磨作品集 | 录屏 30s + 填 INTERVIEW.md + 更新简历一行 |

---

## D2 今日（2 小时）

### 1. 读 TodoList.sol（45 min）
对照 `docs/DAY2-SOLIDITY.md`（或 README 里的讲解）

### 2. 小改动练习（30 min）
在 `addTodo` 里加一条 require，拒绝超过 100 字的 Todo：

```solidity
require(bytes(content).length <= 100, "Content too long");
```

然后运行：
```powershell
cd contracts
npm test
```

### 3. 写笔记（15 min）
回答：我点「添加」后，数据存在哪？（`_todos` 数组 + `_userTodoIds`）

---

## D4 GitHub 命令

```powershell
cd D:\cursor-workspace\web3-portfolio
git init
git add .
git commit -m "feat: onchain todo dapp with Hardhat and Next.js"
# 在 GitHub 新建仓库后：
git remote add origin https://github.com/你的用户名/onchain-todo.git
git push -u origin main
```

---

## D5 Sepolia 部署

1. 注册 [Alchemy](https://www.alchemy.com) 拿 Sepolia RPC
2. 复制 `contracts/.env.example` → `.env`，填入 RPC 和私钥
   - ⚠️ 用**自己创建的 MetaMask 账户**，不要用 Hardhat 公用账户
3. MetaMask 切 Sepolia，领测试 ETH：https://sepoliafaucet.com
4. 部署：
```powershell
cd contracts
npm run deploy:sepolia
```
5. 在 https://sepolia.etherscan.io 验证合约

---

## D6 Vercel 部署

1. 把 `web/.env.example` 复制为生产环境变量
2. `NEXT_PUBLIC_CONTRACT_ADDRESS` = Sepolia 合约地址
3. Vercel 导入 GitHub 仓库，Root Directory 选 `project-01-onchain-todo/web`
4. Deploy

---

## D7 简历一行（中英文）

**中文**：基于 Solidity/Hardhat 与 Next.js/wagmi 开发链上 Todo 应用，部署 Sepolia 测试网，含单元测试与 Live Demo。

**English**：Built an on-chain todo DApp with Solidity/Hardhat and Next.js/wagmi, deployed on Sepolia with full test coverage and live demo.

---

## 7 天后交付清单

- [ ] GitHub 链接
- [ ] Live Demo 链接
- [ ] Sepolia 合约 Etherscan 链接
- [ ] 30 秒操作录屏
- [ ] docs/INTERVIEW.md 能答 5 个问题
