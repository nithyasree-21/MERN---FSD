
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = "admin@example.com";
    const adminPassword = "ChangeThisPassword123";

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    await User.create({
      name: "Admin",
      email: adminEmail,
      password: adminPassword,
      role: "ADMIN",
    });

    console.log("Admin created successfully");
  } catch (error) {
    console.error("Error creating admin:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
