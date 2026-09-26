import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Kaju (Cashew Nuts)",
    slug: "kaju",
    price: 13000,
    unit: "kg",
    image: "/images/kaju.jpeg",
    description: "Premium quality cashew nuts suitable for snacks, cooking and traditional preparations.",
    details: [
      "Premium quality cashew nuts.",
      "Carefully selected for consistent quality.",
      "Rich and creamy natural taste.",
      "Suitable for everyday snacking.",
      "Can be enjoyed directly as a snack.",
      "Useful for sweets and desserts.",
      "Can be added to savoury dishes.",
      "Suitable for traditional recipes.",
      "Convenient ingredient for home cooking.",
      "Store in a cool and dry place.",
      "Keep properly sealed after opening.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Dry Fruits",
    available: true
  },

  {
    name: "Turmeric Powder",
    slug: "turmeric-powder",
    price: 300,
    unit: "kg",
    image: "/images/turmeric.webp",
    description: "Quality turmeric powder suitable for everyday cooking and traditional recipes.",
    details: [
      "Quality turmeric powder.",
      "Suitable for everyday cooking.",
      "Useful as a cooking spice.",
      "Can be used in traditional recipes.",
      "Suitable for curries and gravies.",
      "Can be added to vegetable preparations.",
      "Useful in various home-cooked dishes.",
      "Convenient ingredient for regular kitchens.",
      "Store in a cool and dry place.",
      "Keep the package tightly sealed.",
      "Protect from moisture during storage.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Spices",
    available: true
  },

  {
    name: "Mango",
    slug: "mango",
    price: 3000,
    unit: "dozen",
    image: "/images/mango.webp",
    description: "Fresh mangoes suitable for direct consumption and a variety of preparations.",
    details: [
      "Fresh farm-product mangoes.",
      "Selected for quality and appearance.",
      "Naturally sweet and enjoyable.",
      "Suitable for direct consumption.",
      "Can be served as a fresh fruit.",
      "Useful for juices and beverages.",
      "Can be used in desserts.",
      "Suitable for traditional mango preparations.",
      "Best handled carefully after purchase.",
      "Store according to the fruit's ripeness.",
      "Keep away from excessive heat.",
      "Sold at a fixed price per dozen."
    ],
    category: "Fruits",
    available: true
  },

  {
    name: "Jackfruit",
    slug: "jackfruit",
    price: 300,
    unit: "piece",
    image: "/images/jackfruit.webp",
    description: "Fresh jackfruit suitable for traditional recipes, snacks and everyday cooking.",
    details: [
      "Fresh jackfruit.",
      "Selected for good overall quality.",
      "Distinctive natural taste and aroma.",
      "Suitable for direct consumption when ripe.",
      "Can be used in traditional recipes.",
      "Useful for sweet preparations.",
      "Can be used in savoury dishes.",
      "Suitable for home cooking.",
      "Handle carefully because of its size and texture.",
      "Store appropriately after purchase.",
      "Keep prepared fruit properly covered.",
      "Sold at a fixed price per piece."
    ],
    category: "Fruits",
    available: true
  },

  {
    name: "Kokam",
    slug: "kokam",
    price: 350,
    unit: "kg",
    image: "/images/kokam1.webp",
    description: "Quality kokam suitable for traditional cooking and beverage preparations.",
    details: [
      "Quality kokam product.",
      "Suitable for traditional cooking.",
      "Known for its distinctive tangy flavour.",
      "Useful in various regional recipes.",
      "Can be used in curries.",
      "Suitable for traditional preparations.",
      "Can be used for beverage preparation.",
      "Useful as a cooking ingredient.",
      "Store in a cool and dry place.",
      "Keep protected from moisture.",
      "Use clean and dry storage containers.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Farm Products",
    available: true
  },

  {
    name: "Aagri Koli Masala",
    slug: "aagri-koli-masala",
    price: 600,
    unit: "kg",
    image: "/images/masala.jpeg",
    description: "Traditional Aagri Koli masala suitable for a variety of home-cooked dishes.",
    details: [
      "Traditional Aagri Koli masala.",
      "Prepared as a versatile cooking spice.",
      "Suitable for everyday cooking.",
      "Useful in traditional recipes.",
      "Can be used with vegetable dishes.",
      "Suitable for savoury preparations.",
      "Can be used in regional recipes.",
      "Adds a distinctive masala flavour to dishes.",
      "Store in a cool and dry place.",
      "Keep protected from moisture.",
      "Keep the package sealed after use.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Spices",
    available: true
  },

  {
    name: "Salted Kaju",
    slug: "salted-kaju",
    price: 900,
    unit: "kg",
    image: "/images/masala.webp",
    description: "Salted cashew nuts suitable for snacking and serving.",
    details: [
      "Quality salted cashew nuts.",
      "Prepared as a convenient snack.",
      "Crunchy and enjoyable texture.",
      "Suitable for direct consumption.",
      "Convenient for serving to guests.",
      "Suitable for everyday snacking.",
      "Can be served during gatherings.",
      "Easy to include in snack selections.",
      "Store in a cool and dry place.",
      "Keep properly sealed after opening.",
      "Protect from moisture during storage.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Dry Fruits",
    available: true
  },

  {
    name: "Masala Kaju",
    slug: "masala-kaju",
    price: 10000,
    unit: "kg",
    image: "/images/masala.webp",
    description: "Masala-flavoured cashew nuts suitable for snacking and serving.",
    details: [
      "Quality masala-flavoured cashew nuts.",
      "Prepared as a convenient snack.",
      "Rich and savoury flavour.",
      "Suitable for direct consumption.",
      "Convenient for serving to guests.",
      "Suitable for everyday snacking.",
      "Can be served during gatherings.",
      "Useful as a ready-to-eat snack.",
      "Store in a cool and dry place.",
      "Keep properly sealed after opening.",
      "Protect from moisture during storage.",
      "Sold at a fixed price per kilogram."
    ],
    category: "Dry Fruits",
    available: true
  },

  {
    name: "Kokam Juice",
    slug: "kokam-juice",
    price: 500,
    unit: "L",
    image: "/images/juice.jpeg",
    description: "Refreshing kokam juice suitable for serving chilled.",
    details: [
      "Refreshing kokam-based beverage.",
      "Distinctive kokam flavour.",
      "Suitable for serving chilled.",
      "Convenient beverage for meals.",
      "Can be served during gatherings.",
      "Suitable for everyday refreshment.",
      "Can be enjoyed as a cooling drink.",
      "Serve according to personal preference.",
      "Keep refrigerated when required.",
      "Follow appropriate storage instructions.",
      "Keep the container properly closed.",
      "Sold at a fixed price per litre."
    ],
    category: "Beverages",
    available: true
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");
    console.log("📦 Database:", mongoose.connection.name);

    for (const product of products) {
      const updatedProduct = await Product.findOneAndUpdate(
        { slug: product.slug },
        product,
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true
        }
      );

      console.log(
        `✅ Updated: ${updatedProduct.name} → ₹${updatedProduct.price}/${updatedProduct.unit}`
      );
    }

    console.log("\n🌱 Products seeded successfully!");
    console.log(`📦 Total products: ${products.length}`);

  } catch (error) {
    console.error("❌ Product seed error:", error);

  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB connection closed");
  }
}

seedProducts();