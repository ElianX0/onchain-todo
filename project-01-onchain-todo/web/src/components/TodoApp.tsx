"use client";

import { useState } from "react";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { getContractAddress, todoListAbi, type Todo } from "@/lib/contract";

export function TodoApp() {
  const { isConnected } = useAccount();
  const [content, setContent] = useState("");
  const contractAddress = getContractAddress();

  const { data: todos, refetch, isLoading } = useReadContract({
    address: contractAddress ?? undefined,
    abi: todoListAbi,
    functionName: "getMyTodos",
    query: { enabled: isConnected && !!contractAddress },
  });

  const { writeContract, data: txHash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash: txHash });

  const isBusy = isPending || isConfirming;

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || !contractAddress) return;

    writeContract(
      {
        address: contractAddress,
        abi: todoListAbi,
        functionName: "addTodo",
        args: [content.trim()],
      },
      { onSuccess: () => { setContent(""); refetch(); } }
    );
  }

  function handleToggle(id: bigint) {
    if (!contractAddress) return;
    writeContract(
      {
        address: contractAddress,
        abi: todoListAbi,
        functionName: "toggleTodo",
        args: [id],
      },
      { onSuccess: () => refetch() }
    );
  }

  if (!contractAddress) {
    return (
      <div className="rounded-xl border border-amber-700/50 bg-amber-900/20 p-8">
        <h2 className="font-semibold text-amber-300">合约尚未部署</h2>
        <p className="mt-2 text-sm text-slate-400">请按顺序执行：</p>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-slate-300">
          <li>
            终端 A：<code className="text-emerald-400">cd contracts &amp;&amp; npm run node</code>
          </li>
          <li>
            终端 B：<code className="text-emerald-400">cd contracts &amp;&amp; npm run deploy:local</code>
          </li>
          <li>刷新本页面</li>
        </ol>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-8 text-center">
        <p className="text-slate-400">请先连接 MetaMask 钱包</p>
        <p className="mt-2 text-sm text-slate-500">
          本地开发：MetaMask 网络选 Hardhat Local (Chain ID 31337)
        </p>
      </div>
    );
  }

  const todoList = (todos as Todo[] | undefined) ?? [];

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="flex gap-3">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="输入待办事项，上链存储..."
          className="flex-1 rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 outline-none focus:border-indigo-500"
          disabled={isBusy}
        />
        <button
          type="submit"
          disabled={isBusy || !content.trim()}
          className="rounded-lg bg-emerald-600 px-6 py-3 font-medium hover:bg-emerald-500 disabled:opacity-50"
        >
          {isBusy ? "上链中..." : "添加"}
        </button>
      </form>

      {error && (
        <p className="rounded-lg bg-red-900/30 p-3 text-sm text-red-400">
          交易失败: {error.message}
        </p>
      )}

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-300">
          我的链上 Todo ({todoList.length})
        </h2>

        {isLoading && <p className="text-slate-500">加载中...</p>}

        {!isLoading && todoList.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-500">
            还没有 Todo，添加第一条吧
          </p>
        )}

        {todoList.map((todo) => (
          <div
            key={todo.id.toString()}
            className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/50 p-4"
          >
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleToggle(todo.id)}
                disabled={isBusy}
                className={`flex h-6 w-6 items-center justify-center rounded-md border ${
                  todo.completed
                    ? "border-emerald-500 bg-emerald-500/20 text-emerald-400"
                    : "border-slate-500 hover:border-indigo-400"
                }`}
              >
                {todo.completed ? "✓" : ""}
              </button>
              <span
                className={
                  todo.completed ? "text-slate-500 line-through" : "text-slate-200"
                }
              >
                {todo.content}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-600">#{todo.id.toString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
