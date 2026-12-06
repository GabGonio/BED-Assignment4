import { Request, Response, NextFunction } from "express";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import { auth } from "../src/config/firebaseConfig";
import {
    getUserDetails,
    updateUserRole,
} from "../src/api/v1/controllers/userController";

// Mock Firebase so the tests don't access the real service
jest.mock("../src/config/firebaseConfig", () => ({
    auth: {
        getUser: jest.fn(),
        setCustomUserClaims: jest.fn(),
    },
}));

describe("User Controller", () => {
    let req: Request<{ uid: string }>;
    let res: Response;
    let next: NextFunction;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            params: { uid: "test-user-123" },
            body: {},
        } as Request<{ uid: string }>;

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as unknown as Response;

        next = jest.fn();
    });

    test("retrieves Firebase user details", async () => {
        jest.mocked(auth.getUser).mockResolvedValue({
            uid: "test-user-123",
            email: "test@example.com",
            disabled: false,
            customClaims: { role: "officer" },
        } as unknown as Awaited<ReturnType<typeof auth.getUser>>);

        await getUserDetails(req, res, next);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            uid: "test-user-123",
            email: "test@example.com",
            disabled: false,
            customClaims: { role: "officer" },
        });
    });

    test("updates a user's role", async () => {
        req.body = { role: "manager" };

        jest.mocked(auth.getUser).mockResolvedValue({
            customClaims: { role: "officer" },
        } as unknown as Awaited<ReturnType<typeof auth.getUser>>);

        await updateUserRole(req, res, next);

        expect(auth.setCustomUserClaims).toHaveBeenCalledWith(
            "test-user-123",
            { role: "manager" }
        );
        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("rejects an invalid role", async () => {
        req.body = { role: "customer" };

        await updateUserRole(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            message: "Invalid role",
        });
        expect(auth.setCustomUserClaims).not.toHaveBeenCalled();
    });
});