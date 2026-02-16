import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import Cookies from 'js-cookie';


const excludedPaths = ['/auth/sign-up', '/auth/sign-in', '/auth/logout', '/auth/refresh'];


const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    prepareHeaders: (headers) => {
        headers.set('Content-Type', 'application/json')
        const token = localStorage.getItem('accessToken')
        if (token) {
            headers.set('Authorization', `Bearer ${token}`)
        }
        return headers;
    }
})


const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError> = async (args, store, extraOptions) => {
        let result = await baseQuery(args, store, extraOptions);

        const url = typeof args === 'string' ? args : args.url

        if (!excludedPaths.includes(url) && result.error?.status === 401 || result.error?.status === 403) {
            const refreshToken = Cookies.get('refreshToken')
            if (!refreshToken) {
                localStorage.removeItem('accessToken')
                return result
            }

            const refreshResult = await baseQuery(
                { url: `/auth/refresh?refreshToken=${refreshToken}`, method: 'POST' },
                store,
                extraOptions
            )

            if (refreshResult.data) {
                const { token: newAccessToken, refreshToken: newRefreshToken } = refreshResult.data as { token: string, refreshToken: string }
                localStorage.setItem('accessToken', newAccessToken)
                Cookies.set('refreshToken', newRefreshToken)
                result = await baseQuery(args, store, extraOptions)
            } else {
                localStorage.removeItem('accessToken')
                localStorage.removeItem('user')
                Cookies.remove('refreshToken')
                window.location.href = '/';

            }
        }

        return result
    }


export const apiQuery = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    endpoints: () => ({}),
})