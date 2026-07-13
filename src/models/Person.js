const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  // Typed as [String] (not a bare Array) so edits are tracked
  // automatically and markModified() is never needed.
  favoriteFoods: [String]
});

module.exports = mongoose.model('Person', personSchema);
