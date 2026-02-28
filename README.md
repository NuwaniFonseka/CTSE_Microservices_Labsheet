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

## Evidence
Docker is running and all four containers are up (`api-gateway`, `item-service`, `order-service`, `payment-service`).

- Docker status (`docker compose ps`): [docker-compose-ps.png](evidence/docker-compose-ps.png)
- Collection endpoints list: [endpoints.png](evidence/endpoints.png)

### API Testing Evidence (via API Gateway on port 8080)
- GET `/items`: [Get All Items.png](evidence/Get%20All%20Items.png)
- POST `/items`: [Create Item.png](evidence/Create%20Item.png)
- GET `/items/{id}`: [Get Item By ID.png](evidence/Get%20Item%20By%20ID.png)
- GET `/orders`: [Get All Orders.png](evidence/Get%20All%20Orders.png)
- POST `/orders`: [Create Order.png](evidence/Create%20Order.png)
- GET `/orders/{id}`: [Get Order By ID.png](evidence/Get%20Order%20By%20ID.png)
- GET `/payments`: [Get All Payments.png](evidence/Get%20All%20Payments.png)
- POST `/payments/process`: [Process Payment.png](evidence/Process%20Payment.png)
- GET `/payments/{id}`: [Get Payment By ID.png](evidence/Get%20Payment%20By%20ID.png)
