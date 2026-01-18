import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";
import cors from "cors";


const app = express();
app.use(
    cors({
        origin: "http://localhost:5173",  // only allow requests from your frontend
        methods: ["GET", "POST", "PUT", "DELETE"], // optional
        credentials: true, // if you use cookies or authentication headers
    })
);
app.use(bodyParser.json());

dotenv.config();

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;


mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log(`mongo db connected successsfully...`);
        app.listen(PORT, () => {
            console.log(`server is successfully running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.log(err);
    });

app.use('/api', route);