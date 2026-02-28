# Microservices Lab (Node.js + Express)

## Stack
- Item Service: Node.js + Express (port 8081)
- Order Service: Node.js + Express (port 8082)
- Payment Service: Node.js + Express (port 8083)
- API Gateway: Node.js + Express + http-proxy-middleware (port 8080)

## Run
```bash
docker-compose build
docker-compose up -d
```

## Required Endpoints via Gateway (port 8080)
- GET `/items`
- POST `/items`
- GET `/items/{id}`
- GET `/orders`
- POST `/orders`
- GET `/orders/{id}`
- GET `/payments`
- POST `/payments/process`
- GET `/payments/{id}`

## Sample POST bodies
### POST /items
```json
{ "name": "Headphones" }
```

### POST /orders
```json
{ "item": "Laptop", "quantity": 2, "customerId": "C001" }
```

### POST /payments/process
```json
{ "orderId": 1, "amount": 1299.99, "method": "CARD" }
```

## Stop
```bash
docker-compose down
```
