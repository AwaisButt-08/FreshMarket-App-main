import express from 'express'
import cors from 'cors'
import { connectDB } from './shared/db.js';
import "dotenv/config";
import mongoose from 'mongoose'
import authRoutes from './modules/auth/auth.routes.js'
import storeRoutes from './modules/stores/stores.routes.js'
import productRoutes from './modules/products/product.routes.js'
import cookieParser from 'cookie-parser'
import { configureCloudinary } from './shared/Cloudinary.js';

const app = express();

configureCloudinary();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

connectDB();

app.get("/",(req,res)=>{
    res.status(200).send("Api is Working!!")
    
});
app.get("/health",(req,res)=>{
    const connect = mongoose.connection.readyState === 1;

    if(!connect){
        return res.status(503).json({
            status:"degraded",
            db: "disconnected",
        })
    };

    res.status(200).json({
        status:"Ok!",
        db: "Connected"
    })
});

app.use('/api/auth', authRoutes)
app.use('/api/stores/',storeRoutes)
app.use('/api',productRoutes)
app.use((err, req, res, next) => {
    console.log("ERROR MESSAGE:", err.message);
    console.log("ERROR DETAILS:", err.details);
    console.log("ERROR STATUS:", err.status);
    res.status(err.status || 500).json({
        message: err.message || "Internal server error",
        errors: err.errors || [],
    });
});
// app.get("/health",(req,res)=>{
//     res.status(200).json({
//         message: "OK!"
//     });
    
// });


export default app;