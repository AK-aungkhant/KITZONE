
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import seedProducts from "../KITZONE-frontend/src/data.js";

dotenv.config();

const importProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for product import.");

    const operations = seedProducts.map((product) => {
      const { id, ...productData } = product;

      return {
        updateOne: {
          filter: { name: product.name },
          update: { $set: productData },
          upsert: true
        }
      };
    });

    const result = await Product.bulkWrite(operations);

    console.log("Product import completed!");
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);

    const total = await Product.countDocuments();
    console.log("Total products in database:", total);

  } catch (error) {
    console.error("Import failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

importProducts();
