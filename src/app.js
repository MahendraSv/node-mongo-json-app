
const express = require("express");
const recordRoutes = require("./routes/record.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

app.use("/records", recordRoutes);

app.use(errorMiddleware);

module.exports = app;
