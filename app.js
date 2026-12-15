// import express from 'express'
// const app = express()
// app.get("/home" , (req,res)=>{
//     res.send("mera naam bangad billa hai")
// })
// const PORT = 3000
// app.listen(PORT ,()=>{
//     console.log("Server is running...");
// })

import express from 'express';

const app = express();

app.get("/home", (req, res) => {
    res.send("Mera naam Bangad Billa hai");
});

app.listen(3000, () => {
    console.log("Express server running on port 3000");
});
