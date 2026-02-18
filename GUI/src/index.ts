import { join } from "node:path";
import bodyParser from "body-parser";
import express from "express";
import apiRouter from "./routes/apiRouter";
import viewRouter from "./routes/viewRouter";

/************************************************
Initalize
************************************************/
const app = express();
const port = 3000;

/************************************************
Middlewares, etc
************************************************/
app.use(bodyParser.json({ limit: "256Mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("views", join(__dirname, "./views/"));
app.set("view engine", "ejs");

/************************************************
Routers
************************************************/

/* use static routing for common css/js requests*/
app.use(express.static(join(__dirname, "../Public")));

/* use express routing for API/view rendering*/
app.use("/api", apiRouter);
app.use("/", viewRouter);

/************************************************
Start server
************************************************/
const server = app.listen(port, () => {
  console.log(`NodeJS Server listening at http://localhost:${port}`);
});

/* Export server to use in Jest testing*/
export default server;
