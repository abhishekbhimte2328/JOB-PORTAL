import mongoose from "mongoose";
// import connectDB from "./db.js";

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('mongoDB connected successfully');
    }catch(error)
    
    {
console.log(error)
    }
}
export default connectDB;