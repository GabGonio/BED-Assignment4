import { ErrorRequestHandler } from "express";
import { AppError } from "../errors/errors";
import { errorResponse } from "../models/responseModel";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// Global error handling middleware
export const errorHandler: ErrorRequestHandler = (
    err: unknown,
    req,
    res,
    _next
): void => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json(
            errorResponse(err.message, err.code)
        );
        return;
    }

    // Log unexpected errors
    console.error("Unhandled application error:", err);

    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
        errorResponse(
            "Internal server error",
            "INTERNAL_SERVER_ERROR"
        )
    );
};

