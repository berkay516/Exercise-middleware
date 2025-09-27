import express from "express";
import {fileURLToPath} from "url";
import { dirname } from "path";
import bodyParser from "body-parser";
let pass=""
const __dirname=dirname(fileURLToPath(import.meta.url));
const app=express();
app.use(bodyParser.urlencoded({extended: true})
);

// Logging
function logger(req, res, next) {
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`);
  });
  next();
}

app.use(logger);


function evaluate(req,res,next){
    if(req.body["password"]===pass){
        res.send("mesaj gösterildi");
    }
    else{
        res.send("<label>parola hatalı! Buton ile ana sayfaya gidin</label><br> <form action='/' method='get'><button>yönlendir</button></form>");
    }
    
    next();
}
app.use("/evaluate",evaluate);


app.get("/",(req,res)=>{
res.sendFile(__dirname+"/index.html");
});

app.post("/evaluate",(req,res)=>{

})

app.listen(3000);