const http=require("http");
const fs=require("fs");
const path=require("path");
const bank=require("./bank");

function read(req){
  return new Promise(res=>{
    let d="";
    req.on("data",c=>d+=c);
    req.on("end",()=>res(d?JSON.parse(d):{}));
  });
}

function send(res,data,status=200){
  res.writeHead(status,{"Content-Type":"application/json"});
  res.end(JSON.stringify(data));
}

const server=http.createServer(async(req,res)=>{
  const url=req.url.split("?")[0];
  const m=req.method;

  if(m==="GET"&&url==="/"){
    const html=fs.readFileSync(path.join(__dirname,"index.html"));
    res.writeHead(200,{"Content-Type":"text/html"});
    return res.end(html);
  }

  try{

    if(m==="GET"&&url==="/accounts")
      return send(res,bank.listAccounts());

    if(m==="POST"&&url==="/accounts"){
      const b=await read(req);
      return send(res,bank.createAccount(b),201);
    }

    if(m==="GET"&&url.startsWith("/accounts/")&&!url.includes("transactions")){
      const id=url.split("/")[2];
      return send(res,bank.getAccountById(id));
    }

    if(m==="DELETE"&&url.startsWith("/accounts/")){
      const id=url.split("/")[2];
      return send(res,bank.deleteAccount(id));
    }

    if(m==="POST"&&url.endsWith("/deposit")){
      const id=url.split("/")[2];
      const b=await read(req);
      return send(res,bank.deposit(id,b.amount,b.note));
    }

    if(m==="POST"&&url.endsWith("/withdraw")){
      const id=url.split("/")[2];
      const b=await read(req);
      return send(res,bank.withdraw(id,b.amount,b.note));
    }

    if(m==="POST"&&url==="/transfer"){
      const b=await read(req);
      bank.transfer(b.fromId,b.toId,b.amount,b.note);
      return send(res,{message:"Transferred"});
    }

    if(m==="GET"&&url.endsWith("/transactions")){
      const id=url.split("/")[2];
      return send(res,bank.getTransactions(id));
    }

    send(res,{error:"Not found"},404);

  }catch(e){
    send(res,{error:e.message},400);
  }
});

server.listen(3000,()=>console.log("Vault Bank running http://localhost:3000"));