import { RequestHandler } from "express";
import { AuthorizationError } from "../errors/errors";

type Role = "officer" | "manager" | "admin";

interface AuthorizationOptions {
    hasRole: Role[];
}

// Check whether the authenticated user has an allowed role
export const isAuthorized = (
    options: AuthorizationOptions
): RequestHandler => {
    return (req, res, next): void => {
        const role = res.locals.role;

        if (
            typeof role !== "string" ||
            !options.hasRole.includes(role as Role)
        ) {
            next(
                new AuthorizationError(
                    "Forbidden: Insufficient role",
                    "INSUFFICIENT_ROLE"
                )
            );
            return;
        }

        next();
    };
};