const Person = require('../models/Person');

// Each function returns a promise (Mongoose 6 resolves queries
// as promises), keeping the service free of callback nesting.
// index.js consumes them with async/await.

const createAndSavePerson = () => {
  const person = new Person({
    name: 'John',
    age: 25,
    favoriteFoods: ['pizza', 'pasta']
  });
  return person.save();
};

const createManyPeople = (arrayOfPeople) => {
  return Person.create(arrayOfPeople);
};

const findPeopleByName = (name) => {
  return Person.find({ name });
};

const findOneByFood = (food) => {
  return Person.findOne({ favoriteFoods: food });
};

const findPersonById = (personId) => {
  return Person.findById(personId);
};

// Classic pattern: fetch, mutate in memory, then persist.
const findEditThenSave = async (personId) => {
  const person = await Person.findById(personId);
  person.favoriteFoods.push('hamburger');
  return person.save();
};

// { new: true } returns the updated document instead of the old one.
const findAndUpdate = (name) => {
  return Person.findOneAndUpdate({ name }, { age: 20 }, { new: true });
};

const removeById = (personId) => {
  return Person.findByIdAndRemove(personId);
};

// Returns an outcome object (deletedCount), not the documents.
const removeManyPeople = (name = 'Mary') => {
  return Person.remove({ name });
};

// Burrito lovers, sorted by name, capped at 2, age hidden.
const queryChain = () => {
  return Person.find({ favoriteFoods: 'burrito' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec();
};

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
