import { LoanApplication } from "../models/loanApplicationModel";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
} from "../repositories/firestoreRepository";
import { ServiceError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const COLLECTION: string = "loanApplications";

// Convert a Firestore document into a loan application
const toLoanApplication = (
    doc: FirebaseFirestore.DocumentSnapshot
): LoanApplication => {
    const data = doc.data();

    if (!data) {
        throw new ServiceError(
            "Loan application not found",
            "LOAN_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }

    return {
        id: doc.id,
        applicant: data.applicant,
        amount: data.amount,
        status: data.status,
        createdAt: data.createdAt.toDate(),
    };
};

// Retrieve all loan applications
export const getAllLoanApplications = async (): Promise<LoanApplication[]> => {
    const snapshot = await getDocuments(COLLECTION);

    return snapshot.docs.map(toLoanApplication);
};

// Create a new loan application
export const createLoanApplication = async (loanData: {
    applicant: string;
    amount: number;
    status: string;
}): Promise<LoanApplication> => {
    const newLoan = {
        ...loanData,
        createdAt: new Date(),
    };

    const id = await createDocument<LoanApplication>(COLLECTION, newLoan);

    return { id, ...newLoan };
};

// Retrieve one loan application by ID
export const getLoanApplicationById = async (
    id: string
): Promise<LoanApplication> => {
    const doc = await getDocumentById(COLLECTION, id);

    if (!doc) {
        throw new ServiceError(
            "Loan application not found",
            "LOAN_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }

    return toLoanApplication(doc);
};

// Update an existing loan application
export const updateLoanApplication = async (
    id: string,
    loanData: Partial<Pick<LoanApplication, "applicant" | "amount" | "status">>
): Promise<LoanApplication> => {
    const existingLoan = await getLoanApplicationById(id);

    await updateDocument<LoanApplication>(COLLECTION, id, loanData);

    return {
        ...existingLoan,
        ...loanData,
    };
};

// Delete a loan application
export const deleteLoanApplication = async (id: string): Promise<void> => {
    await getLoanApplicationById(id);
    await deleteDocument(COLLECTION, id);
};