# 项目 1 面试问答准备

## Q1: 为什么 Todo 要上链？Web2 数据库不够吗？

**参考答案**：
- 本项目是**学习目的**，展示读写链上状态、钱包签名、事件监听等 Web3 核心能力
- 真实场景：需要**不可篡改审计**（如合规记录）、**多组织互信**（无中心化服务器）时才适合上链
- 面试中要体现：不是什么都该上链，要权衡 Gas 成本与去中心化收益

## Q2: 合约有哪些安全风险？你怎么防范的？

**参考答案**：
- **权限控制**：`toggleTodo` 检查 `msg.sender == owner`，防止他人改你的 Todo
- **输入校验**：`addTodo` 拒绝空字符串
- **边界检查**：访问 todo 前检查 `id < _todos.length`
- 进阶可提：重入攻击（本项目无外部调用，风险低）、Gas 优化（`calldata` vs `memory`）

## Q3: storage 和 memory 区别？

**参考答案**（嵌入式背景加分）：
- `storage`：写入区块链状态，持久化，Gas 贵，类似全局变量/Flash
- `memory`：函数内临时变量，调用结束消失，Gas 便宜，类似栈变量
- `getMyTodos` 里 `Todo[] memory result` 是临时数组，组装后返回给调用方

## Q4: 前端如何与链交互？

**参考答案**：
1. wagmi 连接 MetaMask 钱包
2. `useReadContract` 读 `getMyTodos`（view 函数，不花 Gas）
3. `useWriteContract` 调 `addTodo` / `toggleTodo`（需用户签名 + Gas）
4. `useWaitForTransactionReceipt` 等待交易确认后刷新列表

## Q5: 你做了哪些测试？

**参考答案**：
- 正常添加 Todo
- 空内容 revert
- 切换完成状态
- 非 owner 不能 toggle
- `getMyTodos` 按用户隔离

运行 `npm test` 可现场演示。

## 简历一句话

> Built an on-chain todo DApp with Solidity/Hardhat and Next.js/wagmi, featuring wallet auth, CRUD on Sepolia testnet, and full unit test coverage.
