import { apiQuery, type IErrorResponse } from "@/shared";
import type { ILogin } from "../models";
import type { IAuthResponse } from "@/entities";

export const loginApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation<IAuthResponse, ILogin>({
            query: (userData) => ({
                url: '/auth/login',
                method: 'POST',
                body: userData,
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        })
    })
})

export const { useLoginMutation } = loginApi;