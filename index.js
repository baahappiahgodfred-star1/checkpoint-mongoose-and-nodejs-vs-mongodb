require('dotenv').config();

const express = require('express');
const connectDB = require('./src/config/database');
const personService = require('./src/services/personService');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Mongoose checkpoint server is running. Check the terminal for results.');
});

// Runs the twelve operations in order. Written with async/await
// so the sequence reads top-to-bottom instead of nested callbacks.
async function runAllOperations() {
  console.log('\n========== MONGOOSE CHECKPOINT START ==========\n');

  const saved = await personService.createAndSavePerson();
  console.log('3) createAndSavePerson ->', saved.name);

  const people = await personService.createManyPeople([
    { name: 'Mary', age: 30, favoriteFoods: ['burrito', 'salad'] },
    { name: 'Mary', age: 45, favoriteFoods: ['burrito', 'soup'] },
    { name: 'Alex', age: 22, favoriteFoods: ['burrito', 'sushi'] },
    { name: 'John', age: 40, favoriteFoods: ['tacos'] }
  ]);
  console.log('4) createManyPeople ->', people.length, 'people created');

  const marys = await personService.findPeopleByName('Mary');
  console.log('5) findPeopleByName("Mary") ->', marys.length, 'found');

  const sushiLover = await personService.findOneByFood('sushi');
  console.log('6) findOneByFood("sushi") ->', sushiLover && sushiLover.name);

  const byId = await personService.findPersonById(saved._id);
  console.log('7) findPersonById ->', byId && byId.name);

  const edited = await personService.findEditThenSave(saved._id);
  console.log('8) findEditThenSave -> favoriteFoods:', edited.favoriteFoods);

  const updated = await personService.findAndUpdate('Alex');
  console.log('9) findAndUpdate("Alex") -> age is now', updated.age);

  const removed = await personService.removeById(saved._id);
  console.log('10) removeById -> removed', removed && removed.name);

  const result = await personService.removeManyPeople('Mary');
  console.log('11) removeManyPeople("Mary") -> deleted count:', result.deletedCount);

  const burritoLovers = await personService.queryChain();
  console.log('12) queryChain -> found', burritoLovers.length, 'burrito lovers');

  console.log('\n========== MONGOOSE CHECKPOINT DONE ==========\n');
}

// Connect first, then start the server and run the demo.
connectDB()
  .then(() => {
    console.log('Connected to MongoDB Atlas.');
    app.listen(PORT, () => console.log('Express server listening on port', PORT));
    return runAllOperations();
  })
  .catch((err) => console.error('Error:', err.message));
