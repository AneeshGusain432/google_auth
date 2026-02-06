import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    const response = await mongoose.connect(`${process.env.DB_URI}/oAuth`);
    console.log(`MongoDB connected successfully${response.connection.host}`);
  } catch (error) {
    console.log(error, "MongoDB connection failed");
  }
};
