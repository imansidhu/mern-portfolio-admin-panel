import mongoose from "mongoose";
import bcrypt from "bcrypt";

await mongoose.connect(
  "mongodb+srv://iman_portfolio:kZR8jhyfutjhj@cluster0.vacnhsx.mongodb.net/NEW_PORTFOLIO"
);

const password = await bcrypt.hash("sardarni", 10);

await mongoose.connection.db.collection("users").insertOne({
  fullName: "Iman Sidhu",
  email: "imansidhu5911@gmail.com",
  phone: "03000000000",
  aboutMe: "Portfolio Owner",
  password,
  portfolioURL: "https://portfolio.com",
  avatar: {
    public_id: "dummy",
    url: "dummy",
  },
  resume: {
    public_id: "dummy",
    url: "dummy",
  },
  createdAt: new Date(),
  updatedAt: new Date(),
});

console.log("Admin Created Successfully");
process.exit();