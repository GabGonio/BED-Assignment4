import type { Request, Response } from "express";
import { describe, test, expect, jest, beforeEach } from "@jest/globals";
import authenticate from "../src/api/v1/middleware/authenticate";
import { auth } from "../src/config/firebaseConfig";

jest.mock("../src/config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
    },
}));

const mockVerifyIdToken = jest.mocked(auth.verifyIdToken);

describe("Firebase Authentication Middleware", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("rejects requests without a token", async () => {
        const req = {
            headers: {},
        } as Request;

        const res = {
            locals: {},
        } as Response;

        const next = jest.fn();

        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                code: "TOKEN_NOT_FOUND",
                statusCode: 401,
            })
        );
    });

    test("rejects requests with an invalid token", async () => {
        const req = {
            headers: {
                authorization: "Bearer invalid.token.here",
            },
        } as Request;

        const res = {
            locals: {},
        } as Response;

        const next = jest.fn();

        mockVerifyIdToken.mockRejectedValue(new Error("Invalid token"));

        await authenticate(req, res, next);

        expect(next).toHaveBeenCalledWith(
            expect.objectContaining({
                code: "TOKEN_INVALID",
                statusCode: 401,
            })
        );
    });

    test("accepts requests with a valid token", async () => {
        const req = {
            headers: {
                authorization: "Bearer valid-test-token",
            },
        } as Request;

        const res = {
            locals: {},
        } as Response;

        const next = jest.fn();

        mockVerifyIdToken.mockResolvedValue({
            uid: "test-user",
            role: "manager",
        } as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>);

        await authenticate(req, res, next);

        expect(mockVerifyIdToken).toHaveBeenCalledWith(
            "valid-test-token"
        );
        expect(next).toHaveBeenCalledWith();
    });
});
