import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: "NEW_PORTFOLIO",
      serverSelectionTimeoutMS: 10000,
      family: 4
    });

    console.log("Connected to database.");
  } catch (error) {
    console.error("FULL DB ERROR:");
    console.error(error);
  }
};

export default dbConnection;