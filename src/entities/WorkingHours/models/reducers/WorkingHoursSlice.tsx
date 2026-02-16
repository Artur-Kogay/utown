import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { IWorkingHours } from "../types/IWorkingHours"

interface WorkingHoursState {
    workingHours: IWorkingHours[]
}

const initialState: WorkingHoursState = {
    workingHours: []
}

export const workingHoursSlice = createSlice({
    name: 'working hours',
    initialState,
    reducers: {
        setWorkingHours: (state, action: PayloadAction<IWorkingHours>) => {
            const index = state.workingHours.findIndex(item => item.day === action.payload.day)
            
            if(index !== -1) {
                state.workingHours[index] = action.payload
            } else {
                state.workingHours.push(action.payload)
            }
        },
    }
}) 


export const {setWorkingHours} = workingHoursSlice.actions

export default workingHoursSlice.reducer;
