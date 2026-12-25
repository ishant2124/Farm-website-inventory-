import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { authenticateToken, adminOnly } from "./middleware/auth.js";
import Order from "./models/Order.js";
import User from "./models/User.js";
import Product from "./models/Product.js";

// ---------------- Environment Variables ----------------
dotenv.config();

// ---------------- App Setup ----------------
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------------- Middleware ----------------
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ---------------- Static Files ----------------
app.use(express.static(path.join(__dirname, "../frontend")));
app.use(express.static(path.join(__dirname, "../public")));
app.use("/images", express.static(path.join(__dirname, "../public/images")));

// ---------------- MongoDB Connection ----------------
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// ---------------- API Routes ----------------

// Create a new order

app.post("/api/orders", authenticateToken, async (req, res) => {
  try {
    const { customer, products, totalAmount } = req.body;

    if (!customer || !products || products.length === 0) {
      return res.status(400).json({
        message: "Customer details and products are required"
      });
    }

    const order = new Order({
      userId: req.user.userId,

      customer,

      products,

      totalAmount,

      paymentStatus: "pending"
    });

    await order.save();

    res.status(201).json({
      message: "✅ Order placed successfully!",
      order
    });

  } catch (error) {
    console.error("Order creation error:", error);

    res.status(400).json({
      message: error.message
    });
  }
});


// Mark an order as paid (pseudo payment)
app.post("/api/orders/:id/pay", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.paymentStatus = "paid";
    await order.save();

    res.json({ message: "✅ Payment successful!", order });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Signup
// Signup
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const userExists = await User.findOne({
      email: normalizedEmail
    });

    if (userExists) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({
      message: "Signup successful!",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.error("Signup error:", err);

    res.status(500).json({
      message: "Server error during signup"
    });
  }
});

// Login
// Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      email: normalizedEmail
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        role: user.role

      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role

      }
    });

  } catch (err) {
    console.error("Login error:", err);

    res.status(500).json({
      message: "Server error during login"
    });
  }
});

// Update order payment status
app.patch("/api/orders/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: req.body.paymentStatus },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Payment status updated!", order });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Protected test route
app.get("/api/me", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      user
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 8, 1), 50);
    const skip = (page - 1) * limit;

    const filter = { available: true };

    const [products, totalItems] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: 1, _id: 1 })
        .skip(skip)
        .limit(limit),

      Product.countDocuments(filter)
    ]);

    res.status(200).json({
      products,
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit)
    });
  } catch (err) {
    console.error("Products fetch error:", err);

    res.status(500).json({
      message: "Server error while fetching products"
    });
  }
});

app.get("/api/my-orders", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      orders
    });

  } catch (error) {
    console.error("My orders error:", error);

    res.status(500).json({
      message: "Server error while fetching orders"
    });
  }
});

// Admin - Get all orders
app.get(
  "/api/admin/orders",
  authenticateToken,
  adminOnly,
  async (req, res) => {
    try {
      const orders = await Order.find()
        .sort({ createdAt: -1 });

      res.status(200).json({
        orders
      });

    } catch (error) {
      console.error("Admin orders error:", error);

      res.status(500).json({
        message: "Server error while fetching all orders"
      });
    }
  }
);

// Admin - Update order status
app.patch(
  "/api/admin/orders/:id/status",
  authenticateToken,
  adminOnly,
  async (req, res) => {
    try {
      const { orderStatus } = req.body;

      const allowedStatuses = [
        "placed",
        "confirmed",
        "preparing",
        "out_for_delivery",
        "delivered",
        "cancelled"
      ];

      if (!allowedStatuses.includes(orderStatus)) {
        return res.status(400).json({
          message: "Invalid order status"
        });
      }

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { new: true }
      );

      if (!order) {
        return res.status(404).json({
          message: "Order not found"
        });
      }

      res.status(200).json({
        message: "Order status updated successfully!",
        order
      });

    } catch (error) {
      console.error("Order status update error:", error);

      res.status(500).json({
        message: "Server error while updating order status"
      });
    }
  }
);


// ---------------- Fallback Route ----------------
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// ---------------- Server ----------------
const PORT = process.env.PORT || 3030;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
