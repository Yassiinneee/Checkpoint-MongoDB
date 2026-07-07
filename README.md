<div align="center">

# 📇 MongoDB CRUD Operations

A professional Node.js application demonstrating **MongoDB CRUD (Create, Read, Update, Delete)** operations using the official MongoDB Node.js Driver.

This project was developed as part of a MongoDB checkpoint to practice creating databases, manipulating collections, and performing CRUD operations programmatically.

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

# 📖 Project Overview

This project connects a **Node.js** application to a **MongoDB** server and demonstrates the complete CRUD lifecycle.

The application automatically:

- Creates a MongoDB database named **contact**
- Creates a collection named **contactlist**
- Inserts multiple contact documents
- Retrieves documents using different queries
- Updates an existing document
- Deletes selected documents
- Displays the final state of the collection

Everything is executed automatically from a single JavaScript file.

---

# 📂 Project Structure

```
Checkpoint-MongoDB/
│
├── app.js                 # Main application
├── contact.js             # (Optional model/helper file)
├── package.json
├── package-lock.json
│
├── Screenshots/
│   ├── app-execution.png
│   ├── app-execution2.png
│   ├── CRUD operation completed successfully 1.png
│   ├── CRUD operation completed successfully 2.png
│   ├── CRUD operation completed successfully 3.png
│   └── CRUD operation completed successfully 4.png
│
└── README.md
```

---

# 🚀 Technologies Used

- Node.js
- JavaScript (ES6)
- MongoDB
- MongoDB Node.js Driver

---

# ⚙️ Prerequisites

Before running the project, install:

- Node.js
- MongoDB Community Server

Verify installations:

```bash
node -v
npm -v
mongod --version
```

---

# 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd Checkpoint-MongoDB
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Running the Project

Start the MongoDB server.

Then execute:

```bash
node app.js
```

or

```bash
npm start
```

For development:

```bash
npm run dev
```

---

# 🗄️ Database Information

## Database

```
contact
```

## Collection

```
contactlist
```

---

# 📄 Initial Documents

The application inserts the following contacts:

| First Name | Last Name | Email | Age |
|------------|-----------|-------|----:|
| Moris | Ben | ben@gmail.com | 26 |
| Seif | Kefi | kefi@gmail.com | 15 |
| brouge | Emilie | emilie.b@gmail.com | 40 |
| brown | Alex | — | 4 |
| Washington | Denzel | — | 3 |

---

# 🔄 CRUD Operations Performed

## ✅ Create

Creates the database and inserts multiple contact documents.

```javascript
insertMany([...])
```

---

## 🔍 Read

The application performs several queries:

- Display all contacts
- Display one contact using its ObjectId
- Display contacts with age greater than 18
- Display contacts older than 18 whose first or last name contains **"ah"**

Examples:

```javascript
find()

findOne()

find({ age: { $gt: 18 } })
```

---

## ✏️ Update

Updates the contact:

```
Seif Kefi
```

to

```
Anis Kefi
```

using

```javascript
updateOne()
```

---

## 🗑 Delete

Deletes every contact whose age is less than **5**.

```javascript
deleteMany({
    age: { $lt: 5 }
})
```

The application then displays the number of deleted documents and prints the remaining contacts.

---

# 📸 Sample Output

The console displays:

- MongoDB connection status
- Inserted contacts
- All contacts
- Contact by ID
- Adults only
- Filtered contacts
- Updated contact
- Deleted contacts count
- Final contact list
- CRUD completion message

Example:

```
✅ Connected to MongoDB

========== INSERT DOCUMENTS ==========

Documents inserted successfully!

========== ALL CONTACTS ==========

┌─────────┬────────────┬────────────┬─────┐

...

========== UPDATE CONTACT ==========

Contact updated successfully.

========== DELETE AGE < 5 ==========

2 contact(s) deleted.

========== FINAL CONTACT LIST ==========

...

✅ CRUD operations completed successfully!
```

---

# 📸 Screenshots

The project includes execution screenshots inside the **Screenshots/** folder illustrating:

- Successful MongoDB connection
- Insert operations
- Read queries
- Update operation
- Delete operation
- Final collection state

---

# 🎯 Learning Objectives

This project demonstrates how to:

- Connect Node.js to MongoDB
- Create databases and collections
- Insert documents
- Retrieve documents with filters
- Query using ObjectId
- Update existing documents
- Delete documents
- Handle asynchronous MongoDB operations using async/await

---

# 🛠️ Future Improvements

Possible enhancements include:

- Express.js REST API
- Mongoose integration
- Input validation
- Error handling middleware
- Environment variables (.env)
- Modular MVC architecture

---

# 👨‍💻 Author

**Yassine Kalthoum**
Developed as part of a MongoDB CRUD Operations checkpoint using **Node.js** and **MongoDB**.

---
```
