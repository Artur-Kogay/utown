import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    tagTypes: ['weather'],
    baseQuery: fetchBaseQuery({ baseUrl: 'https://api.open-meteo.com/v1' }),
    endpoints: (builder) => ({
        getWeather: builder.query({
            query: ({ lat, lon }: { lat: number, lon: number }) => ({
                url: '/forecast',
                params: {
                    latitude: lat,
                    longitude: lon,
                    current_weather: true,
                    daily: 'temperature_2m_min,temperature_2m_max',
                }
            }),
            keepUnusedDataFor: 300,
            providesTags: ['weather']
        })
    })
})

export const { useGetWeatherQuery } = weatherApi;