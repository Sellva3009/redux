import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
    name: "user",
    initialState: {
        userInfo: {
            name: "Yugan",
            email: "Yugan@email.com"
        }
    },
    reducers: {
        update: (state, action) => {
            state.userInfo.name = action.payload.name;
            state.userInfo.email = action.payload.email;
        },
        remove: (state) => {
            state.userInfo = {}
        }
    }
})

export const { update, remove } = userSlice.actions;

export default userSlice.reducer;