// ===============================================================
// Index.js
// Son rôle: brancher les routes, démarrer le server ,
// se connecter à la base de données
// ===============================================================

// ------------------ Les imports -------------------------------
const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");

// ------------------ Création de l'application ----------------
const app = express();

// ------------------ Les middlewares ---------------------------
app.use(express.json());
// ------------------ Les routes --------------------------------

// Route de test
app.get("/", (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur la route de test");
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    return res.status(500).json({ message: error.message });
  }
});
app.get("/invoicing", (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur la route de test");
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    return res.status(500).json({ message: error.message });
  }
});
// Route d'authentification : inscription, login, déconnexion
app.use("/auth", require("./features/auth/routes"));

// app.get("/", (req, res) => {
//   try {
//     return res.status(200).json("Bienvenue sur la route de test");
//   } catch (error) {
//     // status 500 = l'erreur vient du serveur
//     return res.status(500).json({ message: error.message });
//   }
// });

// Route 404
app.all(/.*/, (req, res) => {
  // status 404 = route introuvable
  return res.status(404).json("Not Found !");
});
// ------------------ Connexion à la base de données et démarrage du serveur------------------------------

const startBDD = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Base de données MongoDB connecté!");

    app.listen(process.env.PORT, () => {
      console.log("Server is started 👌");
    });
  } catch (error) {
    console.log(error.message);
  }
};
startBDD();
