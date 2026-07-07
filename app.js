const { MongoClient, ObjectId } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("✅ Connected to MongoDB\n");

    const db = client.db("contact");
    const collection = db.collection("contactlist");

    // Clear collection (optional for repeated runs)
    await collection.deleteMany({});

    // Insert documents
    console.log("========== INSERT DOCUMENTS ==========\n");

    const result = await collection.insertMany([
      {
        lastName: "Ben",
        firstName: "Moris",
        email: "ben@gmail.com",
        age: 26,
      },
      {
        lastName: "Kefi",
        firstName: "Seif",
        email: "kefi@gmail.com",
        age: 15,
      },
      {
        lastName: "Emilie",
        firstName: "brouge",
        email: "emilie.b@gmail.com",
        age: 40,
      },
      {
        lastName: "Alex",
        firstName: "brown",
        age: 4,
      },
      {
        lastName: "Denzel",
        firstName: "Washington",
        age: 3,
      },
    ]);

    console.log("Documents inserted successfully!\n");

    // Display all contacts
    console.log("========== ALL CONTACTS ==========\n");

    let contacts = await collection.find().toArray();
    console.table(contacts);

    // Display one contact using ID
    console.log("\n========== CONTACT BY ID ==========\n");

    const firstId = Object.values(result.insertedIds)[0];

    const oneContact = await collection.findOne({
      _id: new ObjectId(firstId),
    });

    console.log(oneContact);

    // Display contacts age > 18
    console.log("\n========== AGE > 18 ==========\n");

    const adults = await collection.find({
      age: { $gt: 18 },
    }).toArray();

    console.table(adults);

    // Display contacts age >18 and name containing "ah"
    console.log('\n========== AGE > 18 & NAME CONTAINS "ah" ==========\n');

    const filtered = await collection.find({
      age: { $gt: 18 },
      $or: [
        { firstName: { $regex: "ah", $options: "i" } },
        { lastName: { $regex: "ah", $options: "i" } },
      ],
    }).toArray();

    if (filtered.length === 0) {
      console.log("No matching contacts found.\n");
    } else {
      console.table(filtered);
    }

    // Update Seif -> Anis
    console.log("\n========== UPDATE CONTACT ==========\n");

    await collection.updateOne(
      {
        lastName: "Kefi",
        firstName: "Seif",
      },
      {
        $set: {
          firstName: "Anis",
        },
      }
    );

    console.log("Contact updated successfully.\n");

    // Delete contacts age < 5
    console.log("========== DELETE AGE < 5 ==========\n");

    const deleted = await collection.deleteMany({
      age: { $lt: 5 },
    });

    console.log(`${deleted.deletedCount} contact(s) deleted.\n`);

    // Display final list
    console.log("========== FINAL CONTACT LIST ==========\n");

    contacts = await collection.find().toArray();
    console.table(contacts);

    console.log("\n✅ CRUD operations completed successfully!");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();