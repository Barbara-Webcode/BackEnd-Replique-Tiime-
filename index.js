// ===============================================================
// Index.js
// Son rôle: brancher les routes, démarrer le server ,
// se connecter à la base de données
// ===============================================================

// ------------------ Les imports -------------------------------
const express = require("express");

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
// ------------------ Démarrage du server------------------------------

app.listen(3000, () => {
  console.log("Server is started 👌");
});
