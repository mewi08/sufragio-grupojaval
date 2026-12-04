const express = require("express");
const routes = require("./routes");
const { apiLimiter } = require("../shared/middlewares/rate-limit");
const { notFound, errorHandler } = require("../shared/middlewares/error-handler");

const app = express();

app.use(express.json());
app.use("/api", apiLimiter, routes);
app.use("/api", notFound);
app.use(errorHandler);

module.exports = app;
