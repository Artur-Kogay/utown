export interface IUser {
    id: number | null,
    username: string,
    fullName: string,
    isActive: boolean,
    defaultAddress: number | null,
    roles: string[],
    createdAt: string,
    updatedAt: string
}
