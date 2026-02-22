import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia, hardhat } from 'wagmi/chains';

export const config = getDefaultConfig({
    appName: 'Decentralized Kickstarter',
    projectId: 'YOUR_PROJECT_ID',
    chains: [hardhat, sepolia],
    ssr: false,
});
