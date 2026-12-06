import { Request, Response, NextFunction } from "express";
import * as loanService from "../services/loanApplicationService";
import { LoanApplication } from "../models/loanApplicationModel";

// Retrieve all loan applications
export const getAllLoanApplications = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const loans: LoanApplication[] =
            await loanService.getAllLoanApplications();

        res.status(200).json(loans);
    } catch (error: unknown) {
        next(error);
    }
};

// Retrieve a single loan application
export const getLoanApplicationById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        const loan: LoanApplication =
            await loanService.getLoanApplicationById(id);

        res.status(200).json(loan);
    } catch (error: unknown) {
        next(error);
    }
};

// Create a new loan application
export const createLoanApplication = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { applicant, amount, status } = req.body;

        const newLoan: LoanApplication =
            await loanService.createLoanApplication({
                applicant,
                amount,
                status,
            });

        res.status(201).json(newLoan);
    } catch (error: unknown) {
        next(error);
    }
};

// Update an existing loan application
export const updateLoanApplication = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const { applicant, amount, status } = req.body;

        const updateData = {
            ...(applicant !== undefined && { applicant }),
            ...(amount !== undefined && { amount }),
            ...(status !== undefined && { status }),
        };

        const updatedLoan: LoanApplication =
            await loanService.updateLoanApplication(id, updateData);

        res.status(200).json(updatedLoan);
    } catch (error: unknown) {
        next(error);
    }
};

// Delete a loan application
export const deleteLoanApplication = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        await loanService.deleteLoanApplication(id);

        res.status(200).json({
            message: "Loan application deleted successfully",
        });
    } catch (error: unknown) {
        next(error);
    }
};