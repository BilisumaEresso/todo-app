const path = require("path");
const bodyParser = require("body-parser");
const express = require("express");
const connectMongo = require("./init/mongoDB");
const todoRouter = require("./routes/todo");
const dotenv=require("dotenv")
// environment variable
dotenv.config()
// init app
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
connectMongo();
app.locals.moment = require("moment");
// set view engine
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use("/", todoRouter);


module.exports=app