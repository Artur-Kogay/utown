import { apiQuery, type IErrorResponse } from "@/shared";
import type { IEdit } from "../models";
import type { IEditUserInfoResponse } from "@/entities";

export const userEditInfoApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        userEdit: build.mutation<IEditUserInfoResponse, IEdit>({
            query: (userData) => ({
                url: '/users/profile',
                method: 'PUT',
                body: userData,
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        })
    })
})

export const { useUserEditMutation } = userEditInfoApi;