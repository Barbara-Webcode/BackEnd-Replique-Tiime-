// =====================================================================
// auth/signup.js : Création d'un compte
// =====================================================================

// ------------------ Les imports --------------------------------------
const User = require("./../../models/User");
// validator : une boite à outils de vérifications (isEmail, isNumeric, no_symbols)
const validator = require("validator");
// bcrypt : hache les mots de passe (bcrypt.hash) et les compare (bcrypt.compare)
const bcrypt = require("bcrypt");

// ------------------ La fonction --------------------------------------
const signup = async (req, res) => {
  try {
    // Récupérer les champs envoyés par le formulaire
    const { firstName, lastName, email, phone, password } = req.body;

    // ------------------ Les vérifications -----------------------------
    // On vérifie que tous les champs sont présents
    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !password?.trim()
    ) {
      return res
        .status(400)
        .json({ message: "Tous les champs sont obligatoires" });
    }

    // ---- L'email ----
    // Est-il de forme valide ? validator.isEmail renvoie true ou false.
    if (!validator.isEmail(email.trim())) {
      return res.status(400).json({ message: "Adresse e-mail invalide" });
    }

    // ---- Le mot de passe ----
    // Longueur minimal de 8
    if (password.length < 8) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 8 caractères",
      });
    }

    // Au moins 1 majuscule
    // .test = password contient-il ce motif ? renvoie true ou false.
    // /[A-Z]/ = une majuscule. Le "!" devant : "il n'en contient PAS".
    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 1 majuscule",
      });
    }

    // Au moins une minuscule
    if (!/[a-z]/.test(password)) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 1 minuscule",
      });
    }

    // Au moins 1 chiffre
    // /\d/ = un chiffre (\d = "digit")
    if (!/\d/.test(password)) {
      return res
        .status(400)
        .json({ message: "Le mot de passe doit contenir au moins 1 chiffre" });
    }

    // ---- Le téléphone ----
    // cleanPhone : retire les séparateurs et vérifie le format, renvoie un numéro nettoyés ou null si invalide
    const cleanPhone = (phone) => {
      const clean = phone
        .replaceAll("-", "")
        .replaceAll(".", "")
        .replaceAll("/", "")
        .replaceAll(" ", "");

      if (
        clean.length !== 10 ||
        // isNumeric : ce texte est-il un nombres? renvoie true ou false (no_symbols refuse les symbols)
        !validator.isNumeric(clean, { no_symbols: true }) ||
        clean[0] !== "0" ||
        clean[1] === "0"
      ) {
        return null;
      }
      return clean;
    };

    const cleanedPhone = cleanPhone(phone);
    if (!cleanedPhone) {
      return res
        .status(400)
        .json({ message: "Le numéro de téléphone est invalide" });
    }

    // ------------------ L'email existent-il déja en base ? ------------------

    // On compare ce qui est comparable : c-a-d sans espaces et en minuscules comme enregistré par le model
    const existingUserMail = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    // Si OUI :
    if (existingUserMail) {
      return res
        .status(409)
        .json({ message: "Un compte existe déjà avec cette adresse e-mail" });
    }

    // Si NON :
    // On hache le mot de passe avec bcrypt.hash (fabrique et range le sel tout seul).
    // Le 10 est le "coût" : plus il est élevé, plus le calcul est lent (donc plus sûr).
    const passwordHash = await bcrypt.hash(password, 10);

    // Puis on enregistrer l'utilisateur en base :
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      phone: cleanedPhone,
      passwordHash,
    });

    return res.status(201).json({ message: "Compte créé" });
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    console.log("erreur signup:", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = signup;
