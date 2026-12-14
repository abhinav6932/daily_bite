import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const emailToPromote = process.argv[2];

if (!emailToPromote) {
  console.log("❌ Please provide an email address.");
  console.log("Usage: node make-admin.js <your-email@example.com>");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const user = await User.findOneAndUpdate(
      { email: emailToPromote },
      { role: "admin" },
      { new: true }
    );
    
    if (user) {
      console.log(`✅ Successfully promoted ${user.name} (${user.email}) to Admin!`);
    } else {
      console.log(`❌ User with email ${emailToPromote} not found.`);
    }
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Database Error:", err);
    process.exit(1);
  });
