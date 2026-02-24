# 🏦 Simple Bank API (Node.js)

A lightweight REST API for a bank — no external dependencies, pure Node.js.

## Features

- ✅ Create & manage accounts
- ✅ Deposit & withdraw funds
- ✅ Transfer money between accounts
- ✅ Full transaction history per account

---

## Getting Started

```bash
node index.js
# 🏦  Bank API running on http://localhost:3000
```

---

## API Reference

### Accounts

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/accounts` | List all accounts |
| POST | `/accounts` | Create a new account |
| GET | `/accounts/:id` | Get account details |
| DELETE | `/accounts/:id` | Close account (must have $0 balance) |

**Create account:**
```bash
curl -X POST http://localhost:3000/accounts \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "initialDeposit": 1000}'
```

---

### Transactions

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/accounts/:id/deposit` | Deposit money |
| POST | `/accounts/:id/withdraw` | Withdraw money |
| POST | `/transfer` | Transfer between accounts |
| GET | `/accounts/:id/transactions` | View transaction history |

**Deposit:**
```bash
curl -X POST http://localhost:3000/accounts/{id}/deposit \
  -H "Content-Type: application/json" \
  -d '{"amount": 500, "note": "Paycheck"}'
```

**Withdraw:**
```bash
curl -X POST http://localhost:3000/accounts/{id}/withdraw \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "note": "ATM"}'
```

**Transfer:**
```bash
curl -X POST http://localhost:3000/transfer \
  -H "Content-Type: application/json" \
  -d '{"fromId": "...", "toId": "...", "amount": 250, "note": "Rent split"}'
```

**Transaction history:**
```bash
curl http://localhost:3000/accounts/{id}/transactions
```

---

## Run Tests

```bash
node test.js
```

---

## Project Structure

```
bank-app/
├── index.js          # Entry point
├── src/
│   ├── bank.js       # Core banking logic
│   └── server.js     # HTTP server & routing
└── test.js           # Self-contained test suite
```
