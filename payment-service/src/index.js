const express = require("express");

const app = express();
const PORT = 8083;

app.use(express.json());

const payments = [];
let nextId = 1;

app.get("/payments", (_req, res) => {
  res.json(payments);
});

app.post("/payments/process", (req, res) => {
  const { orderId, amount, method } = req.body;

  if (typeof orderId !== "number" || typeof amount !== "number" || !method) {
    return res
      .status(400)
      .json({ message: "orderId (number), amount (number), method are required" });
  }

  const payment = {
    id: nextId++,
    orderId,
    amount,
    method,
    status: "SUCCESS"
  };

  payments.push(payment);
  return res.status(201).json(payment);
});

app.get("/payments/:id", (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const payment = payments.find((p) => p.id === id);

  if (!payment) {
    return res.status(404).json({ message: "Payment not found" });
  }

  return res.json(payment);
});

app.listen(PORT, () => {
  console.log(`Payment service running on port ${PORT}`);
});
