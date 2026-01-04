import mongoose from "mongoose";
// const MONGO_URI="mongodb://localhost:27017/crud";
const MONGO_URI="mongodb+srv://ajinlalkallupura_dbs:kallupura2005@cluster0.zyctuta.mongodb.net/crud";
const connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDb is connected");
    } catch (error) {
        console.log(error);
    }
};
export default connectDb;
