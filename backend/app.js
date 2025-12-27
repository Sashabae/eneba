const express = require("express");
const cors = require("cors");
const path = require("path");

// Error handling
const AppError = require("./utils/appError");
const errorHandler = require("./middlewares/errorHandler");

const gameRouter = require("./routes/games");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Serve images
app.use("/images", express.static(path.join(__dirname, "images")));

// Routes
app.use("/list", gameRouter);

// Error handling
app.all("/{*any}", (req, res, next) => {
  next(new AppError("Not found", 404));
});

app.use(errorHandler);

module.exports = app;
