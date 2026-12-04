import mongoose from "mongoose";
import "dotenv/config";

import connectDB from "../config/db.js";
import Product from "../models/product.js";
import products from "../data/products.js";

const seedProducts = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        console.log("Starting product seeding...");

        // Insert or update each product
        for (const product of products) {
            const { id, ...productData } = product;

            await Product.updateOne(
                { slug: productData.slug },
                { $set: productData },
                { upsert: true }
            );
        }

        console.log("Products seeded successfully!");

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
        console.log("Database connection closed.");
    }
};

seedProducts();