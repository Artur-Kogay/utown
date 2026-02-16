import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IUser } from "../types/User.types";

const initialUserState: IUser = {
    id: null,
    username: '',
    fullName: '',
    isActive: false,
    defaultAddress: null,
    roles: [],
    createdAt: '',
    updatedAt: '',
}

export const userSlice = createSlice({
    name: 'user',
    initialState: initialUserState,
    reducers: {
        setUser: (_, action: PayloadAction<IUser>) => {
            return action.payload
        },
        updateUser: (state, action: PayloadAction<Partial<IUser>>) => {
            Object.assign(state, action.payload)
        },
        removeUser: () => initialUserState
    }
})


export const {setUser, updateUser, removeUser} = userSlice.actions;

export default userSlice.reducer;
