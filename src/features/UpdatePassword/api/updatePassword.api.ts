import { apiQuery, type IErrorResponse } from "@/shared";
import type { IUpdate } from "../models";
import type { IAuthResponse } from "@/entities";

export const updatePasswordApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        updatePassword: build.mutation<IAuthResponse, IUpdate>({
            query: (passwordData) => ({
                url: '/auth/password/change',
                method: 'POST',
                body: passwordData,
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        })
    })
})

export const { useUpdatePasswordMutation } = updatePasswordApi;