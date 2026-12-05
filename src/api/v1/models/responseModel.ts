/**
 * Interface representing a successful API response
 */
export interface ApiResponse<T> {
    message: string;
    data: T;
    count?: number;
}

/**
 * Interface representing an error response
 */
export interface ApiErrorResponse {
    success: false;
    error: {
        message: string;
        code: string;
    };
    timestamp: string;
}

/**
 * Creates a success response object
 */
export const successResponse = <T>(
    data: T,
    message: string
): ApiResponse<T> => ({
    message,
    ...(Array.isArray(data) && { count: data.length }),
    data,
});

/**
 * Creates an error response object
 */
export const errorResponse = (
    message: string,
    code: string
): ApiErrorResponse => ({
    success: false,
    error: {
        message,
        code,
    },
    timestamp: new Date().toISOString(),
});