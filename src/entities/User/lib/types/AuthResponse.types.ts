import type { IUser } from "../../models";

export interface IAuthResponse {
    token: string,
    refreshToken: string,
    user: IUser
}

export type IEditUserInfoResponse = IUser