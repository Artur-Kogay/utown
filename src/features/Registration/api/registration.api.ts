import type { IAuthResponse } from '@/entities';
import { type IErrorResponse } from '@/shared';
import { apiQuery } from '@/shared'
import type { IRegistration } from '../models';

export const authApi = apiQuery.injectEndpoints({
    endpoints: (build) => ({
        registration: build.mutation<IAuthResponse, IRegistration>({
            query: (newUser) => ({
                url: '/auth/register',
                method: 'POST',
                body: newUser,
            }),
            transformErrorResponse: (response: IErrorResponse) => ({
                status: response.status,
                message: response?.data.message
            })
        }),
    })
})


export const { useRegistrationMutation } = authApi;