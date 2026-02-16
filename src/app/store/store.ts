import { configureStore } from '@reduxjs/toolkit'
import { apiQuery } from '@/shared';
import { userReducer, wokingHoursReducer } from '@/entities';
import { cityApi, weatherApi } from '@/features';

export const store = configureStore({
    reducer: {
        [apiQuery.reducerPath]: apiQuery.reducer,
        [weatherApi.reducerPath]: weatherApi.reducer,
        [cityApi.reducerPath]: cityApi.reducer,
        user: userReducer,
        workingHours: wokingHoursReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(apiQuery.middleware)
            .concat(weatherApi.middleware)
            .concat(cityApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch;