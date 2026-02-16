import { apiQuery, type IErrorResponse } from "@/shared";
import type { IRecoverPassword } from "../models";
import type { IAdditionalPropsResponse } from "@/shared";


export const recoverPasswordApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        recoverPassword: build.mutation<IAdditionalPropsResponse, IRecoverPassword>({
            query: (userInfo) => ({
                url: '/auth/password/forgot',
                method: 'POST',
                body: userInfo,
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })

        })
    })
})

export const { useRecoverPasswordMutation } = recoverPasswordApi;