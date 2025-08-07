const express = require("express");
const mongoose = require("mongoose");
const recordsRouter = require("./App/routes/web/AllRoutes");
require('dotenv').config();
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

// Routes

app.use("/website/records", recordsRouter)

// mongoose connections

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connect to Database");
    app.listen(process.env.PORT || 3000, ()=>{
        console.log(`Server Runing on Port ${process.env.PORT || 3000}`);
    })
})
.catch((err)=>{
    console.log(err);
});