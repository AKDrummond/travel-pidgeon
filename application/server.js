const express = require('express')
const app = express()
const port = 8080

// app.post("/post", (req,res) =>{
//     console.log("Connected to React");
//     res.redirect("localhost://3000");
// });
const PORT = process.env.PORT ||8080;

app.listen(port, () => {
    console.log('Connected to port 8080')
})