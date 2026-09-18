const express = require("express");
const router = express.Router();
const prisma = require("../prisma");
const authenticate = require('../middleware/auth');

router.post("", async (req, res) => {
  const { customer_name, customer_number, status, notes, pickup_date, items } =
    req.body;
  const insertedItems = [];

  try {
    for (const item of items) {
      const result = await prisma.cakes.findUnique({
        where: { id: item.cake_id },
      });
      if (!result) {
        return res.status(404).json({ message: "Cake not found" });
      }
      item.price = result.price;
    }

    const result1 = await prisma.orders.create({
      data: { customer_name, customer_number, status, notes, pickup_date },
    });
    const order_id = result1.id;

    for (const item of items) {
      const result2 = await prisma.order_items.create({
        data: {
          order_id: order_id,
          cake_id: item.cake_id,
          quantity: item.quantity,
          price_at_order: item.price,
        },
      });
      insertedItems.push(result2);
    }
    return res.status(200).json({ order: result1, items: insertedItems });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const order = await prisma.orders.findUnique({
      where: { id: parseInt(id) },
      include: {
        order_items: {
          include: {
            cakes: true,
          },
        },
      },
    });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({ order });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("", async (req, res) => {
  try {
    const result = await prisma.orders.findMany();
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.patch("/:id/status", authenticate, async (req, res) => {
  const validStatuses = ["pending", "confirmed", "ready", "delivered"];
  try {
    const id = req.params.id;
    const status = req.body.status;
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const exist = await prisma.orders.findUnique({
      where: { id: parseInt(id) },
    });
    if (!exist) {
      return res.status(404).json({ message: "Order not found" });
    }
    const result = await prisma.orders.update({
      where: { id: parseInt(id) },
      data: { status },
    });
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", authenticate,async (req, res) => {
  const id = req.params.id;
  try {
    const exist = await prisma.orders.findUnique({
      where: { id: parseInt(id) },
    });
    if (!exist) {
      return res.status(404).json({ message: "Order not found" });
    }
    const result = await prisma.orders.delete({ where: { id: parseInt(id) } });
    res.status(200).json({ message: "Order deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
