import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {fetchUser} from "../api/accountApi.ts";

const initialState = '';

const tokenSlice = createSlice({
    name: 'token',
    initialState: initialState,
    reducers: {
        setToken: (_state, action: PayloadAction<string>) => action.payload,
        clearToken: () => initialState,
    },
    extraReducers: (builder) => {
        builder.addCase(fetchUser.fulfilled, (_state, action) => action.payload.token);
    }
})

export const {setToken,clearToken} = tokenSlice.actions;
export default tokenSlice.reducer;