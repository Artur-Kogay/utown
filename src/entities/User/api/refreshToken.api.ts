import type { IAuthResponse } from "../lib";
import { type IErrorResponse } from "@/shared";
import { apiQuery } from "@/shared/api/base.api";


export const refreshTokenApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        refreshToken: build.mutation<IAuthResponse, string>({
            query: (refreshToken) => ({
                url: `/auth/refresh?refreshToken=${refreshToken}`,
                method: 'POST',
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        })
    })
})

export const { useRefreshTokenMutation } = refreshTokenApi;