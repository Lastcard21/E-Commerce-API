import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const placeOrder = async (req, res) => {
  let session;
  try {
    session = await mongoose.startSession();
    session.startTransaction();
    const cart = await Cart.findOne({
      user: req.user._id,
    })
      .populate("items.product")
      .session(session);

    if (!cart) {
      await session.abortTransaction();
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    if (cart.items.length === 0) {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    const orderItems = [];

    let totalPrice = 0;

    for (const item of cart.items) {
      const product = item.product;

      if (!product) {
        await session.abortTransaction();
        return res.status(400).json({
          message: "Product not found",
        });
      }

      if (item.quantity > product.stock) {
        await session.abortTransaction();
        return res.status(400).json({
          message: `Not enough stock for ${product.name}`,
        });
      }

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });

      totalPrice += product.price * item.quantity;
    }

    const order = new Order({
      user: req.user._id,
      items: orderItems,
      totalPrice,
    });

    await order.save({ session });

    for (const item of cart.items) {
      const product = item.product;
      product.stock -= item.quantity;

      await product.save({ session });
    }

    cart.items = [];
    await cart.save({ session });
    await session.commitTransaction();

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }

    return res.status(500).json({
      message: "Failed to place order",
      error: error.message,
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });

    return res.status(200).json({
      message: "Orders retrieved successfully",
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve orders",
      error: error.message,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const status = req.body.status;
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    const allowedStatuses = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const statusTransitions = {
      pending: ["processing", "cancelled"],
      processing: ["shipped", "cancelled"],
      shipped: ["delivered"],
      delivered: [],
      cancelled: [],
    };

    if (!statusTransitions[order.status].includes(status)) {
      return res.status(400).json({
        message: `Cannot change order status from ${order.status} to ${status}`,
      });
    }

    order.status = status;
    await order.save();

    return res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
};



export const cancelMyOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();
    const orderId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id,
    }).session(session);

    if (!order) {
      await session.abortTransaction();
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.status === "shipped") {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Shipped orders cannot be cancelled",
      });
    }

    if (order.status === "delivered") {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Delivered orders cannot be cancelled",
      });
    }

    if (order.status === "cancelled") {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Order is already cancelled",
      });
    }

    const productsToRestore = [];

    for (const item of order.items) {
      const product = await Product.findById(item.product).session(session);
      if (!product) {
        await session.abortTransaction();
        return res.status(404).json({
          message: "Product not found",
        });
      }

      productsToRestore.push({
        product,
        quantity: item.quantity,
      });
    }

    for (const item of productsToRestore) {
      item.product.stock += item.quantity;
      await item.product.save({ session });
    }

    order.status = "cancelled";
    await order.save({ session });
    await session.commitTransaction();

    return res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    await session.abortTransaction();
    return res.status(500).json({
      message: "Failed to cancel order",
      error: error.message,
    });
  } finally {
    await session.endSession();
  }
};
