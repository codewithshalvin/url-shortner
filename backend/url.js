const express = require("express");
const cors = require("cors");
const app=express();
app.use(cors());
app.use(express.json());
let urls ={};
let cache={};
const CACHE_TIME =5*60*1000;
app.post("/shorten",(req,res)=>{
    const originalurl = req.body.url;
    const shortid = Math.random().toString(36).substring(2,8);
    urls[shortid]=originalurl;
    res.json({shortUrl:`http://localhost:3000/${shortid}`});
});
app.get("/:id",(req,res)=>{
    const id=req.params.id;
    if(cache[id]&&Date.now()-cache[id].time<CACHE_TIME){
        console.log("redirect to cache data");
        return res.redirect(cache[id].url);
    }
    const originalurl=urls[id];
    if(!originalurl){
        return res.status(404).json({message:"url not found"});
    }
    res.redirect(originalurl);
    cache[id]={url:originalurl,time:Date.now()};
    console.log("stored in cache");
});
app.listen(3000,()=>{
    console.log("url shortner service working in port 3000");
});
