# E-Commerce API

A RESTful E-Commerce API built with Node.js, Express.js, and MongoDB.

This API allows users to register, log in, browse products, manage shopping carts, place orders, and cancel eligible orders.

Administrators can manage products and update order statuses.


## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JSON Web Token (JWT)
- bcryptjs
- Swagger (API Documentation)
- Git and GitHub


## Features

### Authentication
- User registration
- User login
- Password hashing with bcryptjs
- JWT-based authentication

### Products
- Create products (Admin only)
- View all products
- View a single product
- Update products (Admin only)
- Delete products (Admin only)

### Shopping Cart
- Add products to cart
- View personal cart
- Update product quantity
- Remove products from cart

### Orders
- Place orders from shopping cart
- Automatically reduce product stock
- View personal order history
- Cancel eligible orders
- Restore product stock when an order is cancelled

### Order Management
- Admin can update order statuses
- Order status transition validation
- MongoDB transactions for order operations


## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Navigate into the project folder

cd E-Commerce-API

### 3. Install dependencies

npm install

### 4. Create a .env file

Add the following environment variables:

PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

### 5. Start the server

node server.js



## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login a user |
| GET | /api/auth/profile | Get authenticated user profile |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get a single product |
| POST | /api/products | Create a product (Admin) |
| PUT | /api/products/:id | Update a product (Admin) |
| DELETE | /api/products/:id | Delete a product (Admin) |

### Shopping Cart

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/cart | Add product to cart |
| GET | /api/cart | Get user's cart |
| PUT | /api/cart/:productId | Update cart quantity |
| DELETE | /api/cart/:productId | Remove product from cart |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/orders | Place an order |
| GET | /api/orders | Get user's orders |
| PATCH | /api/orders/:id | Update order status (Admin) |
| PATCH | /api/orders/:id/cancel | Cancel own order |



## Authentication and Authorization

This API uses JSON Web Tokens (JWT) to authenticate users.

After logging in, users receive an access token that must be included in the Authorization header when accessing protected routes.

Example:

Authorization: Bearer YOUR_TOKEN

### User Roles

- Customer: Can manage their shopping cart, place orders, view their orders, and cancel eligible orders.
- Admin: Can create, update, and delete products, as well as update order statuses.

Protected routes require a valid JWT token.
Admin-only routes require an authenticated user with the admin role.


## API Documentation

This project uses Swagger UI for API documentation.

After starting the server, visit:

http://localhost:5000/api-docs

You can explore the available endpoints and test API requests directly from Swagger UI.