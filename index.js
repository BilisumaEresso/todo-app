const app=require("./app")

// listen to server
const PORT=process.env.PORT||8000
app.listen(PORT,()=>{
    console.log("running on server 8000")
})

