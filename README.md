# Personal Money Manager

A React + Vite starter for tracking money lent, money borrowed, repayments and daily expenses. Includes English/Gujarati interface toggle and ₹0 opening cash/bank balances.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in Firebase web app configuration.
4. Run `npm run dev`.

## Current implementation status
- UI and in-memory entry form are implemented.
- Entries are currently held only in browser memory and are lost on refresh.
- Firebase project ID is prefilled, but Firebase web app credentials, sign-in, Firestore persistence, security rules, hosting deployment and Android packaging still need configuration and testing.
- Cash/bank balance calculations and repayment-to-loan matching are not yet implemented.

Do not use this starter as a production financial ledger until persistent storage, authentication, security rules, backups and balance reconciliation are implemented and tested.