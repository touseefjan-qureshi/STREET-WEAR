



import "dotenv/config";



import express from "express";

import cors from "cors";
import connectDB from "./config/db.js";
import Product from "./models/product.js";


const app = express();


const port = process.env.PORT || 5000;

app.use(express.json());

// app.use(cors());
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://resourceful-presence-production-d9d3cf6c.up.railway.app"
  ]
}));
console.log("CORS CONFIGURATION UPDATED");



// app.use(cors({
//     origin: process.env.FRONTEND_URL || "http://localhost:3000"
// }));


app.get("/",(req , res)=>{
    res.send("welcome to street-wear api");
    
});

// app.listen (port,()=>{
//     console.log(`server is working on ${port}`);
// });

app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.get("/api/products/:slug", async (req, res) => {
    try {
        const slug = req.params.slug;

        const product = await Product.findOne({ slug: slug });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
    
};

startServer();