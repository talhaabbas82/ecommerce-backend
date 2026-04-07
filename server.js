const express = require("express");
const app = express();
const dotenv = require("dotenv");
const  dbCon  = require("./Db/dbConnection");
const router = require("./Routers/route");
const productRoute = require("./Routers/productRoute");
dotenv.config();
const cookieParser = require("cookie-parser");
const PORT = 4000 || process.env.PORT;
const cors = require("cors");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth",router);
app.use("/api/product",productRoute);
app.use(cookieParser());
dbCon();





app.listen(PORT,() =>{
    console.log(`http://localhost:${PORT} is running`)
})