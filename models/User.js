// =====================================================================
// models/User.js
// Son rôle : Décrire à quoi ressemble UN utilisateur en base
// =====================================================================

// ------------------ Les imports -------------------------------
const mongoose = require("mongoose");

// ------------------ Le schéma -------------------------------
const userSchema = new mongoose.Schema(
  {
    // 1er objet : on définit les champs
    firstName: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      unique: true, //Deux utilisateurs ne peuvent pas avoir le même email
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      trim: true,
    },
  },
  // 2em objet : il contient les options
  // Pour que mongoose ajoute automatiquement la date de création (createdAt) et la date de derniere modification (updatedAt)
  {
    timestamps: true,
  },
);

// On créer le model User grace au shéma et on l'exporte
module.exports = mongoose.model("User", userSchema);
