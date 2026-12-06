import { Router } from "express";
import * as loanController from "../controllers/loanApplicationController";
import authenticate from "../middleware/authenticate";
import { isAuthorized } from "../middleware/authorize";

const router = Router();

// Retrieve all loan applications
router.get(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    loanController.getAllLoanApplications
);

// Retrieve one loan application
router.get(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    loanController.getLoanApplicationById
);

// Create a new loan application
router.post(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["manager"] }),
    loanController.createLoanApplication
);

// Update an existing loan application
router.put(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["manager"] }),
    loanController.updateLoanApplication
);

// Delete a loan application
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    loanController.deleteLoanApplication
);

export default router;
