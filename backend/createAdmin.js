import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await User.findOne({
      email: "admin2124@gmail.com"
    });

    if (existingAdmin) {
      console.log("❌ Admin account already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin@226", 10);

    const admin = new User({
      name: "Admin",
      email: "admin2124@gmail.com",
      password: hashedPassword,
      role: "admin"
    });

    await admin.save();

    console.log("✅ Admin account created successfully!");
    console.log("📧 Email: admin2124@gmail.com");
    console.log("🔐 Role: admin");

    process.exit(0);

  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();