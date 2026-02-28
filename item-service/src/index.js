const express = require("express");

const app = express();
const PORT = 8081;

app.use(express.json());

const items = [
  { id: 1, name: "Book" },
  { id: 2, name: "Laptop" },
  { id: 3, name: "Phone" }
];
let nextId = 4;

app.get("/items", (_req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "name is required" });
  }

  const item = { id: nextId++, name: name.trim() };
  items.push(item);
  return res.status(201).json(item);
});

app.get("/items/:id", (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  return res.json(item);
});

app.listen(PORT, () => {
  console.log(`Item service running on port ${PORT}`);
});
