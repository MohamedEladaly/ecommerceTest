import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export const dbConnection = ()=>{
    mongoose.connect("mongodb://localhost:27017/E-commerce2").
    then((conn) => {
        console.log(`DB Connection Connected: ${conn.connection.host}`);
    }).catch((err) => {
        console.log(`DB Connection Error: ${err}`);
        process.exit(1);
    })
}