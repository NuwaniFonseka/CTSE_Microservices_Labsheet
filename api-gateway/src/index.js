const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = 8080;

app.use(
  createProxyMiddleware({
    target: "http://item-service:8081",
    changeOrigin: true,
    pathFilter: "/items/**"
  })
);

app.use(
  createProxyMiddleware({
    target: "http://order-service:8082",
    changeOrigin: true,
    pathFilter: "/orders/**"
  })
);

app.use(
  createProxyMiddleware({
    target: "http://payment-service:8083",
    changeOrigin: true,
    pathFilter: "/payments/**"
  })
);

app.get("/", (_req, res) => {
  res.json({
    message: "API Gateway is running",
    routes: ["/items", "/orders", "/payments"]
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
