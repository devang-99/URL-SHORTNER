import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import MongoStore from "connect-mongo";

import urlRoutes from "./routes/urlRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Session setup
app.use(
  session({
    secret: "supersecretkey", 
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/urlshortener_auth" }),
  })
);

// EJS
app.set("view engine", "ejs");

// Routes
app.use("/", authRoutes);   // signup, login, logout
app.use("/", urlRoutes);    // urls

// DB + Server
mongoose
  .connect("mongodb://127.0.0.1:27017/urlshortener_auth")
  .then(() => {
    app.listen(3000, () => console.log("🚀 Server at http://localhost:3000"));
  });
