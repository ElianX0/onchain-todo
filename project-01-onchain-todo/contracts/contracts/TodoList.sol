// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title TodoList
 * @notice 链上待办事项 —— 作品集项目 1
 *
 * 嵌入式类比：
 * - struct Todo     ≈ C 结构体
 * - mapping         ≈ 哈希表
 * - event           ≈ 中断回调通知
 * - msg.sender      ≈ 调用者身份（类似进程 ID）
 * - storage/memory  ≈ 全局变量 vs 栈上临时变量
 */
contract TodoList {
    struct Todo {
        uint256 id;
        string content;
        bool completed;
        address owner;
        uint256 createdAt;
    }

    Todo[] private _todos;
    mapping(address => uint256[]) private _userTodoIds;

    event TodoAdded(uint256 indexed id, address indexed owner, string content);
    event TodoToggled(uint256 indexed id, bool completed);

    function addTodo(string calldata content) external {
        require(bytes(content).length > 0, "Content cannot be empty");
        require(bytes(content).length <= 100, "Content too long");

        uint256 id = _todos.length;
        _todos.push(
            Todo({
                id: id,
                content: content,
                completed: false,
                owner: msg.sender,
                createdAt: block.timestamp
            })
        );
        _userTodoIds[msg.sender].push(id);

        emit TodoAdded(id, msg.sender, content);
    }

    function toggleTodo(uint256 id) external {
        require(id < _todos.length, "Todo does not exist");
        require(_todos[id].owner == msg.sender, "Not your todo");

        _todos[id].completed = !_todos[id].completed;
        emit TodoToggled(id, _todos[id].completed);
    }

    function getTodoCount() external view returns (uint256) {
        return _todos.length;
    }

    function getTodo(uint256 id) external view returns (Todo memory) {
        require(id < _todos.length, "Todo does not exist");
        return _todos[id];
    }

    function getMyTodos() external view returns (Todo[] memory) {
        uint256[] storage ids = _userTodoIds[msg.sender];
        Todo[] memory result = new Todo[](ids.length);
        for (uint256 i = 0; i < ids.length; i++) {
            result[i] = _todos[ids[i]];
        }
        return result;
    }
}
