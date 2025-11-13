const mongoose = require("mongoose");

/**
 * Person Schema Definition
 * Defines the structure and validation rules for Person documents
 */
const personSchema = new mongoose.Schema({
  // name field: required string
  name: {
    type: String,
    required: true,
  },
  // age field: optional number
  age: {
    type: Number,
  },
  // favoriteFoods field: array of strings
  favoriteFoods: {
    type: [String],
    default: [],
  },
});

// Create and export the Person model
const Person = mongoose.model("Person", personSchema);

module.exports = Person;
