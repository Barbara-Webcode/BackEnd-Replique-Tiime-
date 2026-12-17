// ===============================================================
// auth/routes.js
// La liste des routes d'authentification
// ===============================================================

// ------------------ Les imports -------------------------------
const express = require("express");
const router = express.Router();

const signup = require("./signup");
const login = require("./login");

// ------------------ Les routes --------------------------------

// router.méthode(adresse, [middlewares éventuel], fonction)
router.post("/signup", signup); //    POST  /auth/signup -> Créer un compte
router.post("/login", login); //      POST   /auth/login -> Se connecter

module.exports = router;
