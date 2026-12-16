// npm run seed
// Adds a sample product to every known category that has none, and repairs the
// "Big Shaurma" record (misspelled category, broken picture path).
// Safe to run again: existing products are not touched or duplicated.
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const SAMPLES = {
  drink: {
    title: "Cola",
    desc: "Cold cola with ice",
    prices: [2, 3, 4],
    img: "/images/drink.svg",
    extraOptions: [{ text: "Lemon", price: 0.5 }],
  },
  hamburger: {
    title: "Classic Hamburger",
    desc: "Beef, cheese, tomato and fresh lettuce",
    prices: [8, 11, 14],
    img: "/images/humburger.jpg",
    extraOptions: [{ text: "Extra cheese", price: 1.5 }],
  },
  pizza: {
    title: "Delicious Pizza",
    desc: "Tomato sauce, mozzarella and fresh basil",
    prices: [10, 15, 20],
    img: "/images/pizza-delicious.png",
    extraOptions: [{ text: "Extra cheese", price: 2 }],
  },
  shaurma: {
    title: "Chicken Shaurma",
    desc: "Chicken, vegetables and garlic sauce",
    prices: [5, 7, 9],
    img: "/images/shaurma.jpg",
    extraOptions: [{ text: "Ketchup", price: 0.5 }],
  },
};

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env");
await mongoose.connect(process.env.MONGODB_URI);

try {
  const categories = await Category.find();
  const shaurma = categories.find(({ title }) => title.toLowerCase() === "shaurma");

  if (shaurma) {
    const { modifiedCount } = await Product.updateOne(
      { category: "Sahurma", img: "/images/shaurma/jpg" },
      { $set: { category: shaurma.title, img: "/images/shaurma.jpg" } }
    );
    if (modifiedCount) console.log("Repaired: Big Shaurma");
  }

  const products = await Product.find();
  for (const { title } of categories) {
    const key = title.toLowerCase();
    if (!SAMPLES[key] || products.some((p) => p.category.toLowerCase() === key)) continue;
    await Product.create({ ...SAMPLES[key], category: title });
    console.log(`Added: ${SAMPLES[key].title} (${title})`);
  }
  console.log("Done.");
} finally {
  await mongoose.disconnect();
}
