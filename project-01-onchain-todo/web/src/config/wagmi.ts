import { http, createConfig } from "wagmi";
import { injected } from "@wagmi/core";
import { hardhat, sepolia } from "wagmi/chains";

export const config = createConfig({
  chains: [hardhat, sepolia],
  connectors: [injected()],
  transports: {
    [hardhat.id]: http("http://127.0.0.1:8545"),
    [sepolia.id]: http(),
  },
  ssr: true,
});
