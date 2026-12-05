import express, { Express } from "express";
import {
    accessLogger,
    errorLogger,
    consoleLogger,
} from "./api/v1/middleware/logger";
import loanApplicationRoutes from "./api/v1/routes/loanApplicationRoutes";
import { errorHandler } from "./api/v1/middleware/errorHandler";

const app: Express = express();

// Logging middleware
app.use(accessLogger);
app.use(errorLogger);

if (process.env.NODE_ENV !== "production") {
    app.use(consoleLogger);
}

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
    res.send("Hello World");
});

// Health check route
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// Loan application routes
app.use("/api/v1/loans", loanApplicationRoutes);

// Global error handler
app.use(errorHandler);

export default app;
