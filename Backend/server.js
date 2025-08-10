const express = require("express");
const bodyParser = require("body-parser");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
const port = 5000;

// MongoDB connection (without env)
const mongoURI = "mongodb+srv://iVOTE360:iVOTE360%4025@ivote360.ywwj38t.mongodb.net/?retryWrites=true&w=majority&appName=iVOTE360"; // <-- Replace with your actual MongoDB URI if using cloud
const dbName = "registeredVoters";
const collectionName = "voters";

app.use(cors());
app.use(bodyParser.json());

let db;
let userCollection;

// Connect to MongoDB
MongoClient.connect(mongoURI, { useUnifiedTopology: true })
  .then((client) => {
    console.log("✅ Connected to MongoDB");
    db = client.db(dbName);
    userCollection = db.collection(collectionName);
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Function to generate a unique userId
async function generateUserId() {
  const lastUser = await userCollection
    .find()
    .sort({ userId: -1 })
    .limit(1)
    .toArray();

  if (lastUser.length === 0) {
    return "us25001";
  } else {
    const lastId = parseInt(lastUser[0].userId.slice(4)); // remove "us25"
    const newId = lastId + 1;
    return "us25" + newId.toString().padStart(3, "0");
  }
}

// POST /Register endpoint
app.post("/Register", async (req, res) => {
  try {
    const formData = req.body;

    // Generate new userId
    const userId = await generateUserId();

    // Add userId to the formData
    formData.userId = userId;

    // Insert into DB
    await userCollection.insertOne(formData);

    res.status(200).json({ message: "User registered successfully", userId });
  } catch (error) {
    console.error("❌ Error during registration:", error);
    res.status(500).json({ message: "Registration failed" });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});
