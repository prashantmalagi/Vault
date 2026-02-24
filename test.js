/**
 * Quick self-test — runs without a running server.
 * Exercises all bank operations directly.
 */

const bank = require('./src/bank');

function assert(condition, message) {
  if (!condition) throw new Error(`FAIL: ${message}`);
  console.log(`  ✅  ${message}`);
}

console.log('\n🏦  Bank App – Self Test\n');

// Create accounts
console.log('── Account Management ──');
const alice = bank.createAccount({ name: 'Alice', initialDeposit: 1000 });
assert(alice.name === 'Alice', 'Alice account created');
assert(alice.balance === 1000, 'Initial deposit applied');

const bob = bank.createAccount({ name: 'Bob' });
assert(bob.balance === 0, 'Bob account created with zero balance');

const all = bank.listAccounts();
assert(all.length === 2, 'Two accounts listed');

// Deposit
console.log('\n── Deposit ──');
const dep = bank.deposit(bob.id, 500, 'Paycheck');
assert(dep.balance === 500, 'Bob balance after deposit');
assert(dep.transaction.type === 'deposit', 'Transaction type = deposit');

// Withdraw
console.log('\n── Withdrawal ──');
const wdr = bank.withdraw(alice.id, 200, 'ATM');
assert(wdr.balance === 800, 'Alice balance after withdrawal');

try {
  bank.withdraw(bob.id, 9999);
  assert(false, 'Should have thrown insufficient funds');
} catch (e) {
  assert(e.message === 'Insufficient funds', 'Insufficient funds error thrown');
}

// Transfer
console.log('\n── Transfer ──');
const tx = bank.transfer(alice.id, bob.id, 300, 'Rent split');
assert(tx.from.balance === 500, 'Alice balance after transfer');
assert(tx.to.balance === 800, 'Bob balance after transfer');

// Transaction history
console.log('\n── Transaction History ──');
const aliceTx = bank.getTransactions(alice.id);
assert(aliceTx.length === 3, 'Alice has 3 transactions (deposit, withdraw, transfer_out)');
const types = aliceTx.map(t => t.type);
assert(types.includes('deposit'), 'deposit in history');
assert(types.includes('withdrawal'), 'withdrawal in history');
assert(types.includes('transfer_out'), 'transfer_out in history');

// Close account
console.log('\n── Close Account ──');
try {
  bank.deleteAccount(alice.id);
  assert(false, 'Should have thrown non-zero balance error');
} catch (e) {
  assert(e.message.includes('non-zero'), 'Cannot close account with balance');
}

// Create and close empty account
const temp = bank.createAccount({ name: 'Temp' });
bank.deleteAccount(temp.id);
assert(bank.listAccounts().length === 2, 'Temp account deleted');

console.log('\n✅  All tests passed!\n');
