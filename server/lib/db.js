import mongoose, { mongo } from "mongoose";

export const connectDB=async()=>{
    try{
        mongoose.connection.on("connected",()=>{
            console.log("DB Connected");
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`)
    }
    catch(err){
        console.log(err)
    }
}