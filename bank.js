const { randomUUID } = require("crypto");

const accounts = new Map();

function createTx(type, amount, note=""){
  return {
    id: randomUUID(),
    type,
    amount,
    note,
    date: new Date().toISOString()
  };
}

function getAcc(id){
  const a = accounts.get(id);
  if(!a) throw new Error("Account not found");
  return a;
}

exports.createAccount = ({name, initialDeposit=0})=>{
  const id=randomUUID();
  const acc={
    id,
    name,
    balance:0,
    createdAt:new Date().toISOString(),
    transactions:[]
  };

  if(initialDeposit>0){
    acc.balance=initialDeposit;
    acc.transactions.push(createTx("deposit",initialDeposit,"Initial deposit"));
  }

  accounts.set(id,acc);
  return acc;
};

exports.listAccounts=()=>Array.from(accounts.values()).map(a=>({
  id:a.id,name:a.name,balance:a.balance,createdAt:a.createdAt
}));

exports.getAccountById=id=>getAcc(id);

exports.deposit=(id,amount,note)=>{
  const a=getAcc(id);
  if(amount<=0) throw new Error("Invalid amount");
  a.balance+=amount;
  const tx=createTx("deposit",amount,note);
  a.transactions.push(tx);
  return {balance:a.balance,transaction:tx};
};

exports.withdraw=(id,amount,note)=>{
  const a=getAcc(id);
  if(a.balance<amount) throw new Error("Insufficient funds");
  a.balance-=amount;
  const tx=createTx("withdrawal",amount,note);
  a.transactions.push(tx);
  return {balance:a.balance,transaction:tx};
};

exports.transfer=(fromId,toId,amount,note)=>{
  const f=getAcc(fromId);
  const t=getAcc(toId);

  if(f.balance<amount) throw new Error("Insufficient funds");

  f.balance-=amount;
  t.balance+=amount;

  f.transactions.push(createTx("transfer_out",amount,note));
  t.transactions.push(createTx("transfer_in",amount,note));
};

exports.getTransactions=id=>getAcc(id).transactions;

exports.deleteAccount=id=>{
  const a=getAcc(id);
  if(a.balance!==0) throw new Error("Balance must be zero");
  accounts.delete(id);
  return {message:"Account closed"};
};