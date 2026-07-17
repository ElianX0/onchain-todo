# 今天一天做完：GitHub → Sepolia → Vercel

> 你有 Vercel 经验，Vercel 部分会更快。按 Step 1→6 顺序执行。

---

## Step 1：确认本地还能跑（5 min）

**终端 A**
```powershell
cd D:\cursor-workspace\web3-portfolio\project-01-onchain-todo\contracts
npm run node
```

**终端 B**
```powershell
cd D:\cursor-workspace\web3-portfolio\project-01-onchain-todo\contracts
npm run deploy:local
```

**终端 C**
```powershell
cd D:\cursor-workspace\web3-portfolio\project-01-onchain-todo\web
npm run dev
```

浏览器添加一条 Todo 确认 OK。

---

## Step 2：GitHub 上传（20 min）

### 2.1 在 GitHub 网站创建仓库

1. https://github.com/new
2. Repository name: `onchain-todo`
3. Public
4. **不要**勾选 Add README
5. Create repository

### 2.2 本地推送

```powershell
cd D:\cursor-workspace\web3-portfolio
git init
git add .
git commit -m "feat: onchain todo dapp with Hardhat, wagmi and 6 tests"
git branch -M main
git remote add origin https://github.com/你的用户名/onchain-todo.git
git push -u origin main
```

**作用**：代码公开 → 面试官能看 → Vercel 从 GitHub 导入。

---

## Step 3：Sepolia 准备（15 min）

### 3.1 Alchemy RPC（类似 Cloudflare 的 API 网关）

1. 注册 https://www.alchemy.com
2. Create App → Chain 选 **Ethereum Sepolia**
3. 复制 **HTTPS URL**，形如：
   `https://eth-sepolia.g.alchemy.com/v2/xxxxxxxx`

**作用**：你的脚本通过 RPC 和 Sepolia 测试网通信。

### 3.2 领测试 ETH

1. MetaMask 切换到 **Sepolia** 网络
2. 账户选 **Account 1**（你自己创建的，不是 Imported Hardhat 账户）
3. 打开 https://sepoliafaucet.com 领 0.5 ETH

**作用**：部署合约要 Gas，测试网 ETH 免费。

### 3.3 配置 contracts/.env

```powershell
cd D:\cursor-workspace\web3-portfolio\project-01-onchain-todo\contracts
copy .env.example .env
```

用记事本编辑 `.env`：

```
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/你的KEY
PRIVATE_KEY=你的Account1私钥
```

⚠️ **绝对不要** commit `.env`（已在 .gitignore）

**如何导出 Account 1 私钥**：MetaMask → 账户详情 → 导出私钥

---

## Step 4：部署合约到 Sepolia（10 min）

```powershell
cd D:\cursor-workspace\web3-portfolio\project-01-onchain-todo\contracts
npm run deploy:sepolia
```

成功输出：
```
TodoList deployed to: 0xYOUR_CONTRACT_ADDRESS
```

复制地址，浏览器打开：
`https://sepolia.etherscan.io/address/0xYOUR_CONTRACT_ADDRESS`

**作用**：合约在公网测试链上，关电脑数据也在，可写进简历。

---

## Step 5：Vercel 部署前端（15 min）

> 和你之前部署 Next.js 一样，多一个环境变量。

### 5.1 导入项目

1. https://vercel.com → Add New Project
2. Import Git Repository → 选 `onchain-todo`
3. **Root Directory** 点 Edit → 填：
   ```
   project-01-onchain-todo/web
   ```
4. Framework Preset: **Next.js**（自动检测）

### 5.2 环境变量

在 Environment Variables 添加：

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_CONTRACT_ADDRESS` | Step 4 的 Sepolia 合约地址 |

**作用**：前端知道去 Sepolia 上找哪个合约（和 Cloudflare Pages 的 env 变量一样）。

### 5.3 Deploy

点 Deploy，等 1-2 分钟，得到：
`https://onchain-todo-xxx.vercel.app`

### 5.4 测试 Live Demo

1. MetaMask 切 **Sepolia**
2. 用 **Account 1** 连接网站
3. 添加 Todo → 确认交易
4. 在 Etherscan 能看到 Contract Interaction

---

## Step 6：打磨 README + 简历（30 min）

### 6.1 更新 README 顶部（复制填入真实链接）

```markdown
## Links

- **Live Demo**: https://onchain-todo-xxx.vercel.app
- **Contract (Sepolia)**: https://sepolia.etherscan.io/address/0x...
- **GitHub**: https://github.com/你的用户名/onchain-todo
```

### 6.2 录屏 30 秒

Windows：Win + G 打开 Xbox 录屏，录：连钱包 → 添加 Todo → 切换完成

### 6.3 简历一行

> 基于 Solidity/Hardhat 与 Next.js/wagmi 开发链上 Todo DApp，部署 Sepolia 测试网，6 项单元测试，Live Demo 上线 Vercel。

---

## 和 Cloudflare / Vercel 的对应关系

| 你学过的 | 本项目 |
|----------|--------|
| Vercel 导入 GitHub | 一样 |
| 环境变量 | `NEXT_PUBLIC_CONTRACT_ADDRESS` |
| Root Directory | `project-01-onchain-todo/web` |
| Cloudflare DNS | 今天不需要，Vercel 自带域名 |
| 自定义域名 | 可选，Vercel Settings → Domains |

---

## 完成 checklist

- [ ] GitHub 仓库公开
- [ ] Sepolia 合约 Etherscan 链接
- [ ] Vercel Live Demo 链接
- [ ] Sepolia 上能添加 Todo
- [ ] README 三个链接已填
- [ ] docs/INTERVIEW.md 能答 3 个问题
