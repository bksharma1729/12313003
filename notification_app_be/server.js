const express=require('express')
const app=express()
app.get('/',(req,res)=>{
    res.send("app is running")
})
app.get('/home',(req,res)=>{
    res.send("Home")
})
app.listen(3005,()=>{
    console.log('app is running on 3005')
})