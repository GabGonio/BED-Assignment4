import { Request, Response, NextFunction } from "express";
import * as loanController from "../src/api/v1/controllers/loanApplicationController";
import * as loanService from "../src/api/v1/services/loanApplicationService";
import { LoanApplication } from "../src/api/v1/models/loanApplicationModel";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";

// Mock the service so tests do not access Firestore
jest.mock("../src/api/v1/services/loanApplicationService", () => ({
    getAllLoanApplications: jest.fn(),
    getLoanApplicationById: jest.fn(),
    createLoanApplication: jest.fn(),
    updateLoanApplication: jest.fn(),
    deleteLoanApplication: jest.fn(),
}));

describe("Loan Application Controller", () => {
    let req: Request;
    let res: Response;
    let next: NextFunction;

    const mockLoan = {
        id: "loan-123",
        applicant: "Test Applicant",
        amount: 75000,
        status: "pending",
        createdAt: new Date().toISOString(),
    } as unknown as LoanApplication;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            params: { id: "loan-123" },
            body: {
                applicant: "Test Applicant",
                amount: 75000,
                status: "pending",
            },
        } as unknown as Request;

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as unknown as Response;

        next = jest.fn();
    });

    test("retrieves all loan applications", async () => {
        jest.mocked(loanService.getAllLoanApplications)
            .mockResolvedValue([mockLoan]);

        await loanController.getAllLoanApplications(req, res, next);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith([mockLoan]);
    });

    test("retrieves a loan application by ID", async () => {
        jest.mocked(loanService.getLoanApplicationById)
            .mockResolvedValue(mockLoan);

        await loanController.getLoanApplicationById(
            req as Request<{ id: string }>,
            res,
            next
        );

        expect(loanService.getLoanApplicationById)
            .toHaveBeenCalledWith("loan-123");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockLoan);
    });

    test("creates a new loan application", async () => {
        jest.mocked(loanService.createLoanApplication)
            .mockResolvedValue(mockLoan);

        await loanController.createLoanApplication(req, res, next);

        expect(loanService.createLoanApplication)
            .toHaveBeenCalledWith({
                applicant: "Test Applicant",
                amount: 75000,
                status: "pending",
            });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(mockLoan);
    });

    test("updates a loan application", async () => {
        req.body = { status: "under_review" };

        const updatedLoan = {
            ...mockLoan,
            status: "under_review",
        } as LoanApplication;

        jest.mocked(loanService.updateLoanApplication)
            .mockResolvedValue(updatedLoan);

        await loanController.updateLoanApplication(
            req as Request<{ id: string }>,
            res,
            next
        );

        expect(loanService.updateLoanApplication)
            .toHaveBeenCalledWith("loan-123", {
                status: "under_review",
            });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(updatedLoan);
    });

    test("deletes a loan application", async () => {
        jest.mocked(loanService.deleteLoanApplication)
            .mockResolvedValue(undefined);

        await loanController.deleteLoanApplication(
            req as Request<{ id: string }>,
            res,
            next
        );

        expect(loanService.deleteLoanApplication)
            .toHaveBeenCalledWith("loan-123");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            message: "Loan application deleted successfully",
        });
    });
});
