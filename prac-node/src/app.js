import express from "express"
import helmet from "helmet";

import { productSchema } from "../zod.js";
import userRoutes from "../routes/userRoutes.js"
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());
app.use(logger)
app.use(helmet());
app.use(errorHandler);

app.use("/users", userRoutes)
app.use("/api/v1/products", userRoutes)

function logger(req, res, next) {
    console.log(
        req.method,
        req.url,
        new Date().toISOString()
    );
    next()
}

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "Route not found"
    }
  });
})

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running"
  });
});



export default app