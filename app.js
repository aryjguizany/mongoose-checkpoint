require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/Person');

/**
 * Connect to MongoDB Atlas database
 * Uses the MONGO_URI from environment variables
 */
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB Atlas');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

/**
 * Create and Save a Record of a Model
 * Creates a document instance using the Person constructor
 * and saves it to the database
 */
function createAndSavePerson(done) {
  // Create a new Person document instance
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["pizza", "pasta", "ice cream"]
  });

  // Save the document to the database
  person.save(function(err, data) {
    if (err) {
      console.error('Error saving person:', err);
      return done(err);
    }
    console.log('Person saved successfully:', data);
    done(null, data);
  });
}

/**
 * Create Many Records with model.create()
 * Creates multiple Person documents at once
 * @param {Array} arrayOfPeople - Array of person objects to create
 */
function createManyPeople(arrayOfPeople, done) {
  // Use Model.create() to create multiple documents
  Person.create(arrayOfPeople, function(err, people) {
    if (err) {
      console.error('Error creating people:', err);
      return done(err);
    }
    console.log('People created successfully:', people);
    done(null, people);
  });
}

/**
 * Use model.find() to Search Your Database
 * Finds all people with a given name
 * @param {String} personName - The name to search for
 */
function findPeopleByName(personName, done) {
  // Find all people with the specified name
  Person.find({ name: personName }, function(err, people) {
    if (err) {
      console.error('Error finding people:', err);
      return done(err);
    }
    console.log('People found:', people);
    done(null, people);
  });
}

/**
 * Use model.findOne() to Return a Single Matching Document
 * Finds one person with a certain food in their favorites
 * @param {String} food - The food to search for in favoriteFoods
 */
function findOneByFood(food, done) {
  // Find one person with the specified food in favoriteFoods
  Person.findOne({ favoriteFoods: food }, function(err, person) {
    if (err) {
      console.error('Error finding person:', err);
      return done(err);
    }
    console.log('Person found:', person);
    done(null, person);
  });
}

/**
 * Use model.findById() to Search Your Database By _id
 * Finds a person by their MongoDB _id
 * @param {String} personId - The _id of the person to find
 */
function findPersonById(personId, done) {
  // Find person by _id
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person by ID:', err);
      return done(err);
    }
    console.log('Person found by ID:', person);
    done(null, person);
  });
}

/**
 * Perform Classic Updates by Running Find, Edit, then Save
 * Finds a person by _id, adds "hamburger" to favoriteFoods, and saves
 * @param {String} personId - The _id of the person to update
 */
function findEditThenSave(personId, done) {
  // Find person by _id
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person:', err);
      return done(err);
    }
    
    if (!person) {
      return done(new Error('Person not found'));
    }

    // Add "hamburger" to favoriteFoods array
    person.favoriteFoods.push("hamburger");
    
    // Mark the array as modified (important for Mongoose)
    person.markModified('favoriteFoods');
    
    // Save the updated person
    person.save(function(err, updatedPerson) {
      if (err) {
        console.error('Error saving updated person:', err);
        return done(err);
      }
      console.log('Person updated successfully:', updatedPerson);
      done(null, updatedPerson);
    });
  });
}

/**
 * Perform New Updates on a Document Using model.findOneAndUpdate()
 * Finds a person by name and sets their age to 20
 * @param {String} personName - The name of the person to update
 */
function findAndUpdate(personName, done) {
  // Find person by name and update age to 20
  // { new: true } returns the updated document instead of the original
  Person.findOneAndUpdate(
    { name: personName },           // Search criteria
    { age: 20 },                    // Update data
    { new: true },                   // Options: return updated document
    function(err, updatedPerson) {
      if (err) {
        console.error('Error updating person:', err);
        return done(err);
      }
      console.log('Person updated with findOneAndUpdate:', updatedPerson);
      done(null, updatedPerson);
    }
  );
}

/**
 * Delete One Document Using model.findByIdAndRemove
 * Deletes a person by their _id
 * @param {String} personId - The _id of the person to delete
 */
function removeById(personId, done) {
  // Find and remove person by _id
  Person.findByIdAndRemove(personId, function(err, removedPerson) {
    if (err) {
      console.error('Error removing person:', err);
      return done(err);
    }
    console.log('Person removed:', removedPerson);
    done(null, removedPerson);
  });
}

/**
 * MongoDB and Mongoose - Delete Many Documents with model.remove()
 * Deletes all people with the name "Mary"
 */
function removeManyPeople(done) {
  // Remove all people named "Mary"
  Person.remove({ name: "Mary" }, function(err, result) {
    if (err) {
      console.error('Error removing people:', err);
      return done(err);
    }
    console.log('People removed. Result:', result);
    done(null, result);
  });
}

// Example usage (commented out - uncomment to test)
/*
// Test the functions
createAndSavePerson((err, data) => {
  if (err) return console.error(err);
  
  const arrayOfPeople = [
    { name: "Alice", age: 25, favoriteFoods: ["sushi", "ramen"] },
    { name: "Bob", age: 35, favoriteFoods: ["burger", "fries"] },
    { name: "Mary", age: 28, favoriteFoods: ["salad", "soup"] }
  ];
  
  createManyPeople(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    
    findPeopleByName("Alice", (err, people) => {
      if (err) return console.error(err);
      
      findOneByFood("sushi", (err, person) => {
        if (err) return console.error(err);
        
        if (person) {
          findEditThenSave(person._id, (err, updated) => {
            if (err) return console.error(err);
            
            findAndUpdate("Bob", (err, updated) => {
              if (err) return console.error(err);
              
              // Close connection after operations
              mongoose.connection.close();
            });
          });
        }
      });
    });
  });
});
*/

// Export functions for use in other files
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople
};

