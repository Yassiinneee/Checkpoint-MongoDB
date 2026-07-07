/*
============================================================
 Author : Yassine Kalthoum
 MongoDB CRUD Operations
 Database   : contact
 Collection : contactlist
 Description: Complete CRUD script for the MongoDB checkpoint
============================================================
*/

// ----------------------------------------------------------
// Select Database
// ----------------------------------------------------------
use("contact");

// ----------------------------------------------------------
// Reset Collection (Optional)
// ----------------------------------------------------------
db.contactlist.drop();

// ----------------------------------------------------------
// Insert Documents
// ----------------------------------------------------------
db.contactlist.insertMany([
  {
    lastName: "Ben",
    firstName: "Moris",
    email: "ben@gmail.com",
    age: 26
  },
  {
    lastName: "Kefi",
    firstName: "Seif",
    email: "kefi@gmail.com",
    age: 15
  },
  {
    lastName: "Emilie",
    firstName: "brouge",
    email: "emilie.b@gmail.com",
    age: 40
  },
  {
    lastName: "Alex",
    firstName: "brown",
    age: 4
  },
  {
    lastName: "Denzel",
    firstName: "Washington",
    age: 3
  }
]);

// ----------------------------------------------------------
// Display All Contacts
// ----------------------------------------------------------
print("\n========== ALL CONTACTS ==========\n");

db.contactlist.find().forEach(doc => printjson(doc));

// ----------------------------------------------------------
// Display One Contact Using Its ID
// ----------------------------------------------------------
print("\n========== CONTACT BY ID ==========\n");

const firstContact = db.contactlist.findOne();

db.contactlist.find({
    _id: firstContact._id
}).forEach(doc => printjson(doc));

// ----------------------------------------------------------
// Display Contacts with Age > 18
// ----------------------------------------------------------
print("\n========== AGE > 18 ==========\n");

db.contactlist.find({
    age: { $gt: 18 }
}).forEach(doc => printjson(doc));

// ----------------------------------------------------------
// Display Contacts with Age > 18
// and Name Containing "ah"
// ----------------------------------------------------------
print('\n========== AGE > 18 & NAME CONTAINS "ah" ==========\n');

db.contactlist.find({
    age: { $gt: 18 },
    $or: [
        { firstName: /ah/i },
        { lastName: /ah/i }
    ]
}).forEach(doc => printjson(doc));

// ----------------------------------------------------------
// Update Contact
// ----------------------------------------------------------
print("\n========== UPDATE CONTACT ==========\n");

db.contactlist.updateOne(
    {
        lastName: "Kefi",
        firstName: "Seif"
    },
    {
        $set: {
            firstName: "Anis"
        }
    }
);

db.contactlist.find({
    lastName: "Kefi"
}).forEach(doc => printjson(doc));

// ----------------------------------------------------------
// Delete Contacts Younger Than 5
// ----------------------------------------------------------
print("\n========== DELETE CONTACTS AGE < 5 ==========\n");

const deleteResult = db.contactlist.deleteMany({
    age: { $lt: 5 }
});

print("Deleted Contacts : " + deleteResult.deletedCount);
print("Status           : Success\n");

// ----------------------------------------------------------
// Display Final Contact List
// ----------------------------------------------------------
print("\n========== FINAL CONTACT LIST ==========\n");

db.contactlist.find().forEach(doc => printjson(doc));

print("\nCRUD Operations Completed Successfully.");