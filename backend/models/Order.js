
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    // Logged-in user who placed the order
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    customer: {
      name: String,
      email: String,
      phone: String,
      address: String
    },

    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product"
        },

        slug: String,
        name: String,
        quantity: Number,
        price: Number,
        unit: String
      }
    ],

    totalAmount: Number,

    paymentStatus: {
      type: String,
      default: "pending"
    },

    orderStatus: {
  type: String,
  enum: [
    "placed",
    "confirmed",
    "preparing",
    "out_for_delivery",
    "delivered",
    "cancelled"
  ],
  default: "placed"
},

    createdAt: {
      type: Date,
      default: Date.now
    }
  }
);

export default mongoose.model("Order", orderSchema);
