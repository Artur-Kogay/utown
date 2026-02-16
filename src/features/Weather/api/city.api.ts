import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cityApi = createApi({
    reducerPath: 'cityApi',
    tagTypes: ['city'],
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://nominatim.openstreetmap.org',
        prepareHeaders: (headers) => {
            headers.set('User-Agent', 'Utown/1.0 9571artur9571@gmail.com')
            return headers;
        }
    }),
    endpoints: (builder) => ({
        getCity: builder.query({
            query: ({ lat, lon }: { lat: number, lon: number }) => ({
                url: '/reverse',
                params: {
                    lat,
                    lon,
                    format: 'json',
                    'accept-language': 'en'
                }
            }),
            keepUnusedDataFor: 300,
            providesTags: ['city']
        })
    })

})

export const { useGetCityQuery } = cityApi