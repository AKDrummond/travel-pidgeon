// import express from 'express'
// import React from 'react'
// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// import App from "./App";

// const rootElement = document.getElementById("root");
// const root = createRoot(rootElement);

// // root.render(
// //   <StrictMode>
// //     <App />
// //   </StrictMode>
// // );

const express = require('express')
const app = express()
const port = 3000
const path = require('path')

app.get('/', (req,res) => {
    res.sendFile(path.join(__dirname,'client/src/pages', 'Team.js'))
    // res.send('Hello World!')
})

app.listen(port, () => {
    console.log('Connected to port ${port}')
})