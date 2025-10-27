// backend/createAdmin.js

require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

// MongoDB connection using .env
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Could not connect to MongoDB:", err));

// Create default admin
async function createAdmin() {
  const admin = new Admin({
    firstName: "Charitha",
    lastName: "Sri",
    email: "charitha.admin@gmail.com",
    password: "Admin@123", // You can change later
    role: "admin",
  });

  try {
    await admin.save();
    console.log("✅ Admin created successfully");
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
  } finally {
    mongoose.connection.close();
  }
}

createAdmin();
