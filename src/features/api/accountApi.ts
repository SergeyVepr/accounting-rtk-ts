import {createAsyncThunk} from "@reduxjs/toolkit";
import type {UserData, UserRegister} from "../../utils/types";
import {base_url, createToken} from "../../utils/constants.ts";
import type {RootState} from "../../app/store.ts";


export const registerUser = createAsyncThunk(
    'user/register',
    async (user: UserRegister) => {
        const response = await fetch(`${base_url}/account/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        if (response.status === 409) {
            throw new Error(`User${user.login} already exists`);
        }
        if (!response.ok) {
            throw new Error(`Something went wrong`);
        }
        return {
            user: await response.json(),
            token: createToken(user.login, user.password)
        }
    }
);

export const fetchUser = createAsyncThunk(
    'user/fetch',
    async (token: string) => {
        const response = await fetch(`${base_url}/account/login`, {
            method: 'POST',
            headers: {
                "Authorization": token
            },
        });
        if (response.status === 401) {
            throw new Error(`Login or password is incorrect`);
        }
        if (!response.ok) throw new Error("Not found");
        const data = await response.json().then(data => data)
        return {
            user: data,
            token: token
        }
    }
)

export const updateUser = createAsyncThunk<UserData, UserData, { state: RootState }>(
    'user/update',
    async (user, {getState}) => {
        const response = await fetch(`${base_url}/account/user/${getState().user.login}`, {
            method: "PATCH",
            headers: {
                'Authorization': getState().token!,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        })
        if (!response.ok) throw new Error("Error fetch/update");
        if (response.status === 401) throw new Error('Unauthorized');
        return await response.json();

    }
)

export const changePassword = createAsyncThunk<string, {newPassword: string, oldPassword: string}, {state: RootState}>(
    'user/changePassword',
    async ({newPassword, oldPassword}, {getState}) => {
        const response = await fetch(`${base_url}/account/password`, {
            method: 'PATCH',
            headers: {
                'Authorization': createToken(getState().user.login, oldPassword),
                "X-Password": newPassword
            }
        });
        if (!response.ok) throw new Error("Error fetch/update");
        if (response.status === 401) throw new Error('Unauthorized');

        return createToken(getState().user.login, newPassword)
    }
)