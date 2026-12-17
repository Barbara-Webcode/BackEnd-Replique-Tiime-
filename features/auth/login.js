// =====================================================================
// auth/login.js : Connexion
// =====================================================================

// ------------------ Les imports --------------------------------------
const bcrypt = require("bcrypt");
const User = require("./../../models/User");

// ------------------ La fonction --------------------------------------
const login = async (req, res) => {
  try {
    // Récupérer les champs envoyés par le formulaire
    const { email, password } = req.body;

    // On vérifie que tous les champs sont présents
    if (!email?.trim() || !password?.trim()) {
      return res
        .status(400)
        .json({ message: "L'email et le mot de passe sont obligatoires" });
    }

    // ------------------ L'email existent-il déja en base ? ------------------
    //  On compare ce qui est comparable : c-a-d sans espaces et en minuscules comme enregistré par le model
    const findUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    // Si NON :
    if (!findUser) {
      return res
        .status(401)
        .json({ message: "E-mail ou mot de passe incorrect" });
    }

    //   Si OUI :
    // on utilise bcrypt.compare (il relit le sel contenu dans le hash, refait le calcul avec le mot de passe saisi, puis répond true ou false
    const isPasswordValid = await bcrypt.compare(
      password,
      findUser.passwordHash,
    );

    //   Si le mot de passe est faux :
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "E-mail ou mot de passe incorrect" });
    }

    return res.status(200).json({ message: "Connexion réussie" });
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    console.log("erreur login:", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = login;
