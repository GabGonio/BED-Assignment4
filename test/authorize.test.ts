import type { Request, Response } from "express";
import { describe, test, expect, jest } from "@jest/globals";
import { isAuthorized } from "../src/api/v1/middleware/authorize";

describe("Role-Based Authorization", () => {
    test("allows a manager to access manager routes", () => {
        const req = {} as Request;
        const res = {
            locals: { role: "manager" },
        } as unknown as Response;
        const next = jest.fn();

        isAuthorized({ hasRole: ["manager"] })(req, res, next);

        expect(next).toHaveBeenCalledWith();
    });

    test("prevents an officer from accessing manager routes", () => {
        const req = {} as Request;
        const res = {
            locals: { role: "officer" },
        } as unknown as Response;
        const next = jest.fn();

        isAuthorized({ hasRole: ["manager"] })(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                code: "INSUFFICIENT_ROLE",
                statusCode: 403,
            })
        );
    });
});
