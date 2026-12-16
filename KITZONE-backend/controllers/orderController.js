
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// POST: Customer creates an order
export async function createOrder(req, res) {
  const { items, shippingAddress } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Your order must contain at least one product."
    });
  }

  const requiredAddressFields = [
    "fullName",
    "phone",
    "address",
    "city",
    "postalCode"
  ];

  const missingField = requiredAddressFields.find(
    (field) => !shippingAddress?.[field]?.toString().trim()
  );

  if (missingField) {
    return res.status(400).json({
      success: false,
      message: `Please provide your ${missingField}.`
    });
  }

  for (const item of items) {
    if (!mongoose.Types.ObjectId.isValid(item.product)) {
      return res.status(400).json({
        success: false,
        message: "One of the product IDs is invalid."
      });
    }

    if (
      !Number.isInteger(Number(item.quantity)) ||
      Number(item.quantity) < 1 ||
      !item.size
    ) {
      return res.status(400).json({
        success: false,
        message: "Each item needs a valid size and quantity."
      });
    }
  }

  let session;

  try {
    session = await mongoose.startSession();
    let createdOrder;

    await session.withTransaction(async () => {
      const orderItems = [];
      const quantitiesByProduct = new Map();

      // Combine quantities for the same product
      for (const item of items) {
        const productId = item.product.toString();

        quantitiesByProduct.set(
          productId,
          (quantitiesByProduct.get(productId) || 0) +
            Number(item.quantity)
        );
      }

      const productsById = new Map();

      // Validate products and stock
      for (const productId of quantitiesByProduct.keys()) {
        const product = await Product.findById(productId)
          .session(session);

        if (!product) {
          throw new Error("A product in your cart could not be found.");
        }

        const requestedQuantity =
          quantitiesByProduct.get(productId);

        if (Number(product.stock) < requestedQuantity) {
          throw new Error(
            `Not enough stock available for ${product.name}.`
          );
        }

        productsById.set(productId, product);
      }

      // Prepare order items using database prices
      for (const item of items) {
        const product = productsById.get(
          item.product.toString()
        );

        if (
          Array.isArray(product.sizes) &&
          !product.sizes.includes(item.size)
        ) {
          throw new Error(
            `${item.size} is not available for ${product.name}.`
          );
        }

        orderItems.push({
          product: product._id,
          name: product.name,
          image: product.image,
          price: Number(product.price),
          size: item.size,
          quantity: Number(item.quantity)
        });
      }

      const totalAmount = orderItems.reduce(
        (total, item) =>
          total + item.price * item.quantity,
        0
      );

      // Reduce stock
      for (const [productId, quantity] of
        quantitiesByProduct.entries()) {
        const product = productsById.get(productId);

        product.stock = Number(product.stock) - quantity;

        await product.save({ session });
      }

      // Create order
      const [order] = await Order.create(
        [
          {
            user: req.user._id,
            items: orderItems,
            shippingAddress: {
              fullName: shippingAddress.fullName.trim(),
              phone: shippingAddress.phone.trim(),
              address: shippingAddress.address.trim(),
              city: shippingAddress.city.trim(),
              postalCode: shippingAddress.postalCode.trim()
            },
            totalAmount
          }
        ],
        { session }
      );

      createdOrder = order;
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order: createdOrder
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Unable to create order."
    });

  } finally {
    if (session) {
      await session.endSession();
    }
  }
}


// GET: Customer views their own orders
export async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to retrieve your orders."
    });
  }
}


// GET: Admin views all customer orders
export async function getAllOrders(req, res) {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to retrieve orders."
    });
  }
}


// PATCH: Admin updates an order status
export async function updateOrderStatus(req, res) {
  const allowedStatuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid order status."
    });
  }

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid order ID."
    });
  }

  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate("user", "name email");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      order
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to update order status."
    });
  }
}
