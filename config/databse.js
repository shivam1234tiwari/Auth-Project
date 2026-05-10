import mongoose from "mongoose";
// database setup in local or driven using atlas
const connectDB = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

    } catch (error) {

        console.log("MongoDB connection error:", error);

        process.exit(1);
    }
};

export default connectDB;