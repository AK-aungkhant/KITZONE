
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    club: {
      type: String,
      required: true
    },

    season: {
      type: String,
      default: ""
    },

    type: {
      type: String,
      enum: ["Club", "National Team", "Retro", "Goalkeeper"],
      required: true
    },

    league: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    sizes: {
      type: [String],
      default: ["S", "M", "L", "XL", "XXL"]
    },

    colors: {
      type: [String],
      default: []
    },

    stock: {
      type: Number,
      default: 0,
      min: 0
    },

    image: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
