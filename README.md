# ProofPay

**Onchain payroll with GitHub-verified proof of work on Arc Testnet.**

ProofPay lets an employer connect an EVM wallet, register employees with GitHub usernames and wallet addresses, verify real GitHub activity, and pay salaries in USDC on Arc — all from a single dashboard.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Wallet | wagmi + viem + RainbowKit |
| Blockchain | Arc Testnet (Chain ID 5042002) |
| Token | USDC ERC-20 (6 decimals) |
| Activity | GitHub REST API v3 |
| Proof | Local threshold + Rialo adapter boundary |
| Persistence | localStorage (employees & payment history) |

---

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd proofpay
npm install
```

### 2. Environment Variables

Copy the example env and fill in at minimum the WalletConnect project ID:

```bash
cp .env.example .env.local
```

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | **Yes** | Obtain from [cloud.walletconnect.com](https://cloud.walletconnect.com). Create a project, copy the Project ID. |
| `GITHUB_TOKEN` | Recommended | A GitHub Personal Access Token (classic, `public_repo` scope) increases rate limits from 60→5000 req/hr. Generate at [github.com/settings/tokens](https://github.com/settings/tokens). |
| `NEXT_PUBLIC_ARC_CHAIN_ID` | Pre-filled | `5042002` |
| `NEXT_PUBLIC_ARC_RPC_URL` | Pre-filled | `https://rpc.testnet.arc.network` |
| `NEXT_PUBLIC_ARC_EXPLORER_URL` | Pre-filled | `https://testnet.arcscan.app` |
| `NEXT_PUBLIC_ARC_USDC_TOKEN_ADDRESS` | Pre-filled | `0x3600000000000000000000000000000000000000` |

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Add Arc Testnet to Your Wallet

RainbowKit will prompt you to add the network automatically. If it doesn't, add it manually:

| Field | Value |
|---|---|
| Network Name | Arc Testnet |
| RPC URL | `https://rpc.testnet.arc.network` |
| Chain ID | `5042002` |
| Currency Symbol | USDC |
| Block Explorer | `https://testnet.arcscan.app` |

### 5. Get Testnet USDC

Obtain testnet USDC on Arc Testnet from the Arc faucet or bridge. The employer wallet must hold USDC at the ERC-20 contract address above to execute payments.

---

## Core Flow

1. **Connect Wallet** — employer connects an EVM-compatible wallet via RainbowKit.
2. **View Funding Wallet** — displays connected address and USDC balance on Arc.
3. **Add Employee** — name, wallet address, GitHub username, salary (USDC), minimum activity threshold.
4. **Fetch GitHub Activity** — real GitHub API call returns current-month push events, PRs, and a composite activity score.
5. **Run Proof Verification** — proof engine checks the activity score against the threshold (and calls Rialo if configured).
6. **Execute Payment** — submits a real `ERC20.transfer()` to the Arc Testnet USDC contract from the employer's wallet.
7. **View Result** — tx hash, sender, recipient, amount, timestamp, and a direct link to ArcScan.

---

## Rialo Integration

The Rialo integration boundary is fully prepared in two files:

| File | Purpose |
|---|---|
| `lib/rialo-client.ts` | Network adapter — configuration, `submitVerification()`, `subscribeToJob()` |
| `lib/proof-engine.ts` | Orchestrator — calls GitHub check, local threshold, then Rialo attestation |

### Where to Insert Rialo Credentials

Open **`lib/rialo-client.ts`** and replace:

```typescript
const RIALO_BASE_URL: string | null = null;   // ← your Rialo endpoint
const RIALO_API_KEY: string | null = null;     // ← your Rialo API key
```

Then implement the body of `submitVerification()` following the TODO comments. The function accepts a `RialoVerifyRequest` and must return a `RialoVerifyResponse`.

When `isRialoConfigured()` returns `true`, the proof engine will automatically include Rialo attestation in the verification pipeline.

### Reactive Jobs

`subscribeToJob()` is a stub for Rialo's reactive execution / WebSocket streams. Implement it once Rialo reactive docs are available.

---

## Arc Payment Details

- Payments use the standard ERC-20 `transfer(address,uint256)` interface.
- USDC decimals: **6** (e.g., 3000 USDC = `3000000000` raw).
- Gas is surfaced in the UI. Recommended `maxFeePerGas`: 2.5 gwei.
- The employer's connected wallet signs and funds the transaction — there is no custodial or developer-controlled wallet flow.
- If Arc config is missing or the wallet has insufficient balance, payment is **blocked** with a clear error.

---

## Project Structure

```
proofpay/
├── app/
│   ├── api/github/route.ts      # Server-side GitHub proxy (protects token)
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                  # Main dashboard
│   └── providers.tsx             # wagmi + RainbowKit + React Query
├── components/
│   ├── activity-card.tsx         # GitHub activity display
│   ├── architecture-card.tsx     # System integration status
│   ├── connect-wallet.tsx        # RainbowKit connect button
│   ├── employee-form.tsx         # Add employee form
│   ├── employee-table.tsx        # Employee roster list
│   ├── funding-wallet-card.tsx   # Employer wallet + balance
│   ├── payment-card.tsx          # ERC-20 transfer execution
│   ├── proof-card.tsx            # Proof verification UI
│   └── ui.tsx                    # Shared UI primitives
├── lib/
│   ├── arc.ts                    # Arc chain definition + helpers
│   ├── config.ts                 # Environment config + validation
│   ├── erc20.ts                  # ERC-20 ABI + USDC conversion
│   ├── github.ts                 # GitHub API client
│   ├── proof-engine.ts           # Verification orchestrator
│   ├── rialo-client.ts           # Rialo adapter boundary
│   └── types.ts                  # Shared TypeScript types
├── .env.example
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## What This Is Not

- **Not a sandbox or simulation.** Transactions hit real Arc Testnet infrastructure.
- **No mock tx hashes.** If a transaction fails, the error is shown honestly.
- **No email/password auth.** Wallet connection is the only authentication.
- **No fake Rialo SDK.** The adapter is a real integration boundary with explicit TODO markers.

---

## License

MIT
