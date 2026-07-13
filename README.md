# MongoDB & Mongoose Checkpoint

An Express + Mongoose project implementing twelve CRUD operations on a
`Person` model, organized with separated responsibilities.

## Architecture

Each file has a single responsibility, so the code stays readable and
easy to change:

```
mongoose-checkpoint/
├── .env                        ← your MONGO_URI (never commit it)
├── .env.example                ← template
├── index.js                    ← Express server + orchestration
├── package.json
└── src/
    ├── config/
    │   └── database.js          ← MongoDB connection only
    ├── models/
    │   └── Person.js            ← schema + model only
    └── services/
        └── personService.js     ← the 12 CRUD operations only
```

Why split it: `database.js` changes only if the connection changes,
`Person.js` only if the data shape changes, `personService.js` only if
the operations change, and `index.js` only if the app flow changes.
That is the Single Responsibility Principle applied to a small project.

## The Person model

| Field           | Type     | Rule     |
|-----------------|----------|----------|
| `name`          | String   | required |
| `age`           | Number   | optional |
| `favoriteFoods` | [String] | optional |

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and paste your MongoDB Atlas URI:
   ```
   MONGO_URI='mongodb+srv://USER:PASSWORD@yourcluster.mongodb.net/checkpoint?retryWrites=true&w=majority'
   ```
   No space around `=`, value in quotes.
3. In Atlas, allow your IP under **Network Access** (Allow Access from Anywhere works for an exercise).

## Run

```bash
npm start
```

The terminal connects to Atlas and prints each of the twelve operations
in order. Screenshot that output for submission. The server also answers
at `http://localhost:3000`.

## Operations (in `src/services/personService.js`)

1. Connect to the database (`src/config/database.js`)
2. Define the `Person` schema and model (`src/models/Person.js`)
3. `createAndSavePerson` — create and save one document
4. `createManyPeople` — insert several with `Model.create()`
5. `findPeopleByName` — `Model.find()` (array)
6. `findOneByFood` — `Model.findOne()` (single doc)
7. `findPersonById` — `Model.findById()`
8. `findEditThenSave` — find, push `"hamburger"`, then `save()`
9. `findAndUpdate` — `findOneAndUpdate()` with `{ new: true }`
10. `removeById` — `findByIdAndRemove()`
11. `removeManyPeople` — `Model.remove()` for name `"Mary"`
12. `queryChain` — `find().sort().limit().select().exec()`

## Version note

Pins **Mongoose 6** on purpose: the checkpoint relies on
`findByIdAndRemove()` and `Model.remove()`, removed in Mongoose 7+.
On Mongoose 7/8, use `findByIdAndDelete()` and `deleteMany()` instead.
