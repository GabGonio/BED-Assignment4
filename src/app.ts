import express, { Express } from "express";
import morgan from "morgan";
import loanApplicationRoutes from "./api/v1/routes/loanApplicationRoutes";

const app: Express = express();

// Middleware
app.use(morgan("combined"));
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

export default app;
