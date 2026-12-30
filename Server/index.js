import express from "express"
import cors from 'cors'
import contactusRouter from "./Routes/route_contact-us.js"
import carrerRouter from "./Routes/route_carrers.js"

const PORT = 8000;

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}))

app.use(express.json())

app.use('/api', contactusRouter, carrerRouter);

app.listen(PORT , () => {
    console.log(`Server connected to port:${PORT}`)
})