# Decentralized Kickstarter

A Web3 crowdfunding platform where users can create campaigns, donate ETH, and withdraw funds, all powered by a smart contract on the Ethereum network.

## 🌟 Features

- **Create Campaigns**: Users can start their own fundraising campaigns with a Title, Story, Target (ETH), and Deadline.
- **Donate**: Supporters can back campaigns with ETH and see real-time progress updates.
- **Withdraw**: Campaign owners can withdraw raised funds once their target is met.
- **Refund**: Donors can claim refunds if a campaign fails to meet its target by the deadline.
- **Real-time Updates**: The UI updates instantly when transactions occur on the blockchain.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Web3**: Wagmi v2, RainbowKit v2, Viem
- **Smart Contract**: Solidity, Hardhat
- **Network**: Localhost (Hardhat), Sepolia (Ready)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MetaMask](https://metamask.io/) or any Web3 Wallet
- [Git](https://git-scm.com/)

### 1. Installation

Clone the repository and install dependencies for both the root (backend) and client (frontend).

```bash
# 1. Install root dependencies (Hardhat)
npm install

# 2. Install client dependencies (React)
cd client
npm install
cd ..
```

---

## ⛓️ Local Development Guide

Follow these steps to run the application on your local machine.

### Step 1: Start Local Blockchain

This spins up a local Ethereum network with 20 test accounts (each with 10,000 ETH).

```bash
npx hardhat node
```

*Keep this terminal open! It is your "Backend".*

### Step 2: Deploy Smart Contract

In a **new terminal**, deploy the contract to your local network.

```bash
npx hardhat run scripts/deploy.js --network localhost
```

*Copy the address derived from this command if you need to debug, but the app should pick it up if you updated `context/constants.js`.*

### Step 3: Start Frontend

Navigate to the client folder and start the React app.

```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎮 Usage Guide

### 1. Connect Wallet

- Click the **Connect Wallet** button.
- Select **MetaMask** (or Rabby/Rainbow).
- **Important**: You must connect to **Localhost 8545**.
  - RPC URL: `http://127.0.0.1:8545`
  - Chain ID: `31337`
  - Symbol: `ETH`

### 2. Get Funds (Import Test Account)

Your default wallet account has 0 ETH on this local network. You must import a test account.

1. Look at the `npx hardhat node` terminal.
2. Copy the **Private Key** of Account #0.
   (e.g., `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`)
3. In MetaMask: Click Account Icon -> **Import Account** -> Paste Private Key.
4. You now have **10,000 ETH** to test with.

### 3. Create a Campaign

- Click the **Campaign Icon** (Folder) in the sidebar.
- Fill out the form.
- **Image URL**: Use a direct link to an image (e.g., from Unsplash).
- Click **Submit**. Confirm the transaction in your wallet.

### 4. Donate

- Click on any campaign on the Home page.
- Enter an amount (e.g., `0.1`).
- Click **Fund Campaign**.
- Watch the progress bar update instantly!

### 5. Withdraw (Owner Only)

- If you are the campaign owner and the target is met, a **Withdraw Funds** button will appear in the "Fund" box.

---

## ⚠️ Troubleshooting

### White Screen / "Buffer not defined"

If the app fails to load, ensuring you have the correct Polyfills.

1. `client/vite.config.js` should alias `process`, `stream`, `util`.
2. `client/index.html` should satisfy `window.Buffer` and `window.process`.
*(This project is already configured with these fixes).*

### "Funds already claimed"

This error means you have already withdrawn the money for this campaign. The UI should now hide the button after withdrawal.

### "Nonce too high" / Transaction Failures

If you restart `npx hardhat node`, the blockchain resets.

- **Fix**: Open MetaMask -> Settings -> Advanced -> **Clear Activity Tab Data** (or "Reset Account"). This defaults the "Nonce" counter in your wallet to match the fresh blockchain.

---

## 🌐 Deploying to Public Testnet (Sepolia)

When you are ready to show the world:

1. Get a **Sepolia RPC URL** (Alchemy/Infura) and your **Private Key**.
2. Create a `.env` file in the root:

   ```
   SEPOLIA_RPC_URL=https://...
   PRIVATE_KEY=0x...
   ```

3. Run deployment:

   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

4. Update `client/src/context/constants.js` with the new Contract Address.
5. Restart Frontend.
