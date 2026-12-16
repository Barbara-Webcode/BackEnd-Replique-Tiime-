// ===============================================================
// auth/routes.js
// La liste des routes d'authentification
// ===============================================================

// ------------------ Les imports -------------------------------
const signup = require("./signup");

const express = require("express");
const router = express.Router();

// ------------------ Les routes --------------------------------

// router.méthode(adresse, [middlewares éventuel], fonction)
router.post("/signup", signup); // POST /auth/signup -> Créer un compte

module.exports = router;
