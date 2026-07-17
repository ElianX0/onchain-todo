import deployment from "@/contracts/TodoList.json";

export const todoListAbi = deployment.abi;

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export function getContractAddress(): `0x${string}` | null {
  const fromEnv = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;
  if (fromEnv && fromEnv.startsWith("0x") && fromEnv !== ZERO_ADDRESS) {
    return fromEnv as `0x${string}`;
  }
  if (
    deployment.address &&
    deployment.address.startsWith("0x") &&
    deployment.address !== ZERO_ADDRESS
  ) {
    return deployment.address as `0x${string}`;
  }
  return null;
}

export type Todo = {
  id: bigint;
  content: string;
  completed: boolean;
  owner: `0x${string}`;
  createdAt: bigint;
};
