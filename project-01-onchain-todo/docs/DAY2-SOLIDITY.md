# Day 2：TodoList.sol 逐行精读（嵌入式类比版）

## 整体结构（30 秒版）

```
contract TodoList = 一个「固件程序」，烧录在链上
├── 状态变量 = 全局 Flash 存储
├── 函数     = 对外 API
└── event    = 中断通知（给前端监听）
```

---

## 第 1 段：文件头

```solidity
pragma solidity ^0.8.24;
```
= 指定编译器版本，类似 `#pragma GCC`.

```solidity
contract TodoList { ... }
```
= 定义一个合约，类似 C 里的一个 `.c` 文件模块。

---

## 第 2 段：结构体

```solidity
struct Todo {
    uint256 id;        // 编号
    string content;    // 内容
    bool completed;    // 是否完成
    address owner;     // 所有者地址（20字节，类似 MAC 地址）
    uint256 createdAt; // 创建时间戳
}
```

= C 语言 struct，打包一条 Todo 的所有字段。

---

## 第 3 段：存储（最重要）

```solidity
Todo[] private _todos;
mapping(address => uint256[]) private _userTodoIds;
```

| 变量 | 类型 | 类比 | 作用 |
|------|------|------|------|
| `_todos` | 动态数组 | Flash 里的记录表 | 存**所有** Todo，按 id 索引 |
| `_userTodoIds` | mapping | 哈希表 | 地址 → 该用户的 Todo id 列表 |

**为什么两个都要？**
- 数组：Todo 实体存这里
- mapping：快速查「我的 Todo 有哪些 id」

你点「添加 Web3 Day1」后：
1. `_todos.push(...)` → 在数组末尾加一条，id=0
2. `_userTodoIds[你的地址].push(0)` → 记录「这个 Todo 属于你」

---

## 第 4 段：addTodo（你刚才用的）

```solidity
function addTodo(string calldata content) external {
    require(bytes(content).length > 0, "Content cannot be empty");
```
- `external`：只能从外部调用（网页/MetaMask）
- `require`：条件不满足就 revert，类似 `assert()` 退回

```solidity
    uint256 id = _todos.length;  // 新 id = 当前长度（0,1,2...）
    _todos.push(Todo({ ... owner: msg.sender ... }));
```
- `msg.sender`：调用者钱包地址，谁签名就是谁

```solidity
    emit TodoAdded(id, msg.sender, content);
}
```
- `emit`：发事件，前端可以监听（本项目用 refetch 代替）

---

## 第 5 段：toggleTodo

```solidity
require(_todos[id].owner == msg.sender, "Not your todo");
_todos[id].completed = !_todos[id].completed;
```

= 权限检查：只有 owner 能改自己的 Todo。  
面试常问：**怎么防止别人改你的 Todo？** → 答这行 require。

---

## 第 6 段：getMyTodos（前端读列表）

```solidity
function getMyTodos() external view returns (Todo[] memory) {
    uint256[] storage ids = _userTodoIds[msg.sender];
    Todo[] memory result = new Todo[](ids.length);
    for (uint256 i = 0; i < ids.length; i++) {
        result[i] = _todos[ids[i]];
    }
    return result;
}
```

- `view`：只读，不花 Gas（前端免费查）
- `memory`：临时数组，函数结束就销毁
- `storage`：读链上持久数据

流程：查你的 id 列表 → 循环从 `_todos` 取完整数据 → 返回给前端。

---

## 前端怎么连（3 行理解）

| 操作 | wagmi 函数 | 合约函数 | 花 Gas？ |
|------|-----------|----------|---------|
| 读列表 | `useReadContract` | `getMyTodos()` | 否 |
| 添加 | `useWriteContract` | `addTodo()` | 是 |
| 切换 | `useWriteContract` | `toggleTodo()` | 是 |

---

## D2 动手作业

1. 加 `require(bytes(content).length <= 100, "Content too long");`
2. 在 `test/TodoList.test.js` 加一个测试：超过 100 字应 revert
3. 运行 `npm test`，5 个变 6 个全绿

---

## 面试 3 问 3 答（背下来）

**Q：数据存在哪？**  
A：`_todos` 数组存实体，`_userTodoIds` mapping 按地址索引 id。

**Q：怎么防别人改我的 Todo？**  
A：`toggleTodo` 里 `require(owner == msg.sender)`。

**Q：view 和 普通函数区别？**  
A：view 只读链上状态，不上链改数据，前端调用不花 Gas。
