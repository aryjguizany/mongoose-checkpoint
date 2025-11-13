# Mongoose Checkpoint Project

This project demonstrates various Mongoose operations for managing a MongoDB database.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Create a `.env` file in the root directory
   - Add your MongoDB Atlas connection string:
     ```
     MONGO_URI="your-mongodb-atlas-connection-string-here"
     ```
   - Make sure there are no spaces around the `=` sign
   - The URI should be wrapped in quotes

3. **Run the Application**
   ```bash
   npm start
   ```

## Project Structure

- `app.js` - Main application file with all Mongoose operations
- `models/Person.js` - Person schema definition
- `.env` - Environment variables (not tracked in git)
- `package.json` - Project dependencies

## Features Implemented

1. ✅ **Mongoose Setup** - Connection to MongoDB Atlas
2. ✅ **Person Schema** - Schema with name (required), age, and favoriteFoods
3. ✅ **Create and Save** - Single document creation
4. ✅ **Create Many** - Multiple documents creation with Model.create()
5. ✅ **Find by Name** - Search using Model.find()
6. ✅ **Find One by Food** - Single document search with Model.findOne()
7. ✅ **Find by ID** - Search by _id using Model.findById()
8. ✅ **Classic Update** - Find, edit, and save pattern
9. ✅ **Find and Update** - Using Model.findOneAndUpdate()
10. ✅ **Delete One** - Remove document by _id
11. ✅ **Delete Many** - Remove multiple documents with Model.remove()

## Usage

All functions are exported from `app.js` and can be imported and used in other files. See the commented example code in `app.js` for usage patterns.

