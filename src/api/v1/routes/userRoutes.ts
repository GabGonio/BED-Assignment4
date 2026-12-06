import { Router } from "express";
import authenticate from "../middleware/authenticate";
import { isAuthorized } from "../middleware/authorize";
import {
    getUserDetails,
    updateUserRole,
} from "../controllers/userController";

const router = Router();

// Retrieve user details - Admin only
router.get(
    "/:uid",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    getUserDetails
);

// Update user role - Admin only
router.put(
    "/:uid/role",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    updateUserRole
);

export default router;