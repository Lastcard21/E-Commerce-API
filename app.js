import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cors from "cors";


const app = express();
app.use(cors());

//Middleware
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Product routes
app.use("/api/products", productRoutes);
// Authentication route
app.use("/api/auth", authRoutes);
// Cart route
app.use("/api/cart", cartRoutes);
// Order route
app.use("/api/orders", orderRoutes);


//Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to E-commerce API"
    })
})

export default app;

