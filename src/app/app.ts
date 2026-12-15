import express from "express";
import morgan from "morgan";

const app = express();

app.use(morgan("dev"));

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Hello India"
    })
})
app.get("/api/help",(req,res)=>{
    res.status(200).json({
        message:"Status done."
    })
})

console.log("app is working fine...");


export default app;