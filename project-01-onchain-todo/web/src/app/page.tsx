import { WalletButton } from "@/components/WalletButton";
import { TodoApp } from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-12">
      <header className="mb-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-indigo-400">
            Web3 Portfolio · Project 1
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            OnChain Todo
          </h1>
          <p className="mt-2 text-slate-400">
            链上待办 · Sepolia Testnet · Solidity + Next.js
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Solidity", "Hardhat", "Next.js", "wagmi"].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <WalletButton />
      </header>
      <TodoApp />
      <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-600">
        <p>吉林大学 · 通信工程 · Web3 学习项目</p>
        <p className="mt-1 text-xs text-slate-700">
          Jilin University · Telecom Engineering
        </p>
      </footer>
    </main>
  );
}
