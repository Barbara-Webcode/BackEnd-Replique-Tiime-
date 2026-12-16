// =====================================================================
// auth/signup.js : Création d'un compte
// =====================================================================

const signup = (req, res) => {
  try {
    return res.status(201).json("Route d'inscription");
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    console.log("erreur signup:", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = signup;
