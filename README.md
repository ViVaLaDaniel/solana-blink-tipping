# Solana Blink Tipping Service

A Solana Action (Blink) that allows users to send SOL tips directly from their browser, X (Twitter), or any Action-compatible client.

## Features
- **One-click Tipping:** Presets for 0.1, 0.5, and 1 SOL.
- **Action-Compatible:** Fully compliant with the Solana Actions spec.
- **Secure:** Transfers happen directly on-chain via user's preferred wallet.

## Endpoints
- `GET /api/actions/tip`: Returns the Action metadata.
- `POST /api/actions/tip`: Generates the tipping transaction.

## How to test
1. Deploy to Vercel.
2. Paste the deployment URL into [dial.to](https://dial.to) to preview the Blink.
