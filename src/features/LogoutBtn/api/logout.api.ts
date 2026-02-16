import { apiQuery, type IErrorResponse, type IAdditionalPropsResponse } from "@/shared";
import Cookies from "js-cookie";

const refreshToken = Cookies.get('refreshToken')

export const logoutApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        logout: build.mutation<IAdditionalPropsResponse, void>({
            query: () => ({
                url: `/auth/logout?refreshToken=${refreshToken}`,
                method: 'POST',
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        })
    })
})

export const { useLogoutMutation } = logoutApi;