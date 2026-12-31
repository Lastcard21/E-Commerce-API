import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const jwtKeys = Object.keys(process.env).filter((key) =>
  key.toUpperCase().includes("JWT"),
);

console.log("JWT environment variable names:", jwtKeys);
console.log("JWT_SECRET exists:", Boolean(process.env.JWT_SECRET));
console.log("JWT_SECRET length:", process.env.JWT_SECRET?.length || 0);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
