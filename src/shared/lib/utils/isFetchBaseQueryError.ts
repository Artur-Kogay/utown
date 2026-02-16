export function isFetchBaseQueryError(
    error: unknown
): error is { status: number; message: string } {
    return (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        typeof (error as any).status === 'number' &&
        'message' in error &&
        typeof (error as any).message === 'string'
    )
}