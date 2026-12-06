import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";

type UserRole = "officer" | "manager" | "admin";

// Retrieve Firebase user details
export const getUserDetails = async (
    req: Request<{ uid: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { uid } = req.params;

        const user = await auth.getUser(uid);

        res.status(200).json({
            uid: user.uid,
            email: user.email,
            disabled: user.disabled,
            customClaims: user.customClaims ?? {},
        });
    } catch (error: unknown) {
        next(error);
    }
};

// Assign or update a Firebase user's role
export const updateUserRole = async (
    req: Request<{ uid: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { uid } = req.params;
        const role: unknown = req.body?.role;

        const allowedRoles: UserRole[] = [
            "officer",
            "manager",
            "admin",
        ];

        if (
            typeof role !== "string" ||
            !allowedRoles.includes(role as UserRole)
        ) {
            res.status(400).json({
                message: "Invalid role",
            });
            return;
        }

        const user = await auth.getUser(uid);

        await auth.setCustomUserClaims(uid, {
            ...(user.customClaims ?? {}),
            role,
        });

        res.status(200).json({
            message: "User role updated successfully",
            uid,
            role,
        });
    } catch (error: unknown) {
        next(error);
    }
};