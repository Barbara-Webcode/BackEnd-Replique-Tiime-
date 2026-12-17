// =====================================================================
// auth/signup.js : Création d'un compte
// =====================================================================

const User = require("./../../models/User");

const signup = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    return res.status(201).json(newUser);
    //     {
    //     "firstName": "barbara",
    //     "lastName": "test",
    //     "email": "test@mail.com",
    //     "phone": "0600000000",
    //     "passwordHash": "faux-hash",
    //     "_id": "6b23b61a337e8dd0e2a036c8",
    //     "createdAt": "2026-12-17T10:14:50.823Z",
    //     "updatedAt": "2026-12-17T10:14:50.823Z",
    //     "__v": 0
    // }
  } catch (error) {
    // status 500 = l'erreur vient du serveur
    console.log("erreur signup:", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = signup;
