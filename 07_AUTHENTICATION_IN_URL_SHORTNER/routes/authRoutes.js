import express from "express";
import { signup, login, logout } from "../controllers/authController.js";

const router = express.Router();

router.get("/signup", (req, res) => res.render("signup", { error: null }));
router.post("/signup", signup);

router.get("/login", (req, res) => res.render("login", { error: null }));
router.post("/login", login);

router.get("/logout", logout);

export default router;
