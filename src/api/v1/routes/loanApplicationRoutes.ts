import { Router } from "express";
import * as loanController from "../controllers/loanApplicationController";

const router = Router();

// Retrieve all loan applications
router.get("/", loanController.getAllLoanApplications);

// Retrieve one loan application
router.get("/:id", loanController.getLoanApplicationById);

// Create a new loan application
router.post("/", loanController.createLoanApplication);

// Update an existing loan application
router.put("/:id", loanController.updateLoanApplication);

// Delete a loan application
router.delete("/:id", loanController.deleteLoanApplication);

export default router;