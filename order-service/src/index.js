const express = require("express");

const app = express();
const PORT = 8082;

app.use(express.json());

const orders = [];
let nextId = 1;

app.get("/orders", (_req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const { item, quantity, customerId } = req.body;

  if (!item || typeof quantity !== "number" || !customerId) {
    return res.status(400).json({
      message: "item, quantity (number), customerId are required"
    });
  }

  const order = {
    id: nextId++,
    item,
    quantity,
    customerId,
    status: "PENDING"
  };

  orders.push(order);
  return res.status(201).json(order);
});

app.get("/orders/:id", (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  return res.json(order);
});

app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
});
