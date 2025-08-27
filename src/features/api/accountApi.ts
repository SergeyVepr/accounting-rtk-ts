import {createAsyncThunk} from "@reduxjs/toolkit";
import type {UserLogin, UserRegister} from "../../utils/types";
import {base_url, createToken} from "../../utils/constants.ts";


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
    async (user: UserLogin) => {
        const token = createToken(user.login, user.password);
        //TODO account/login
        const response = await fetch(`${base_url}/account/login`, {
            method: 'POST',
            headers: {"Authorization": token},
        });

        if(!response.ok) throw new Error("Not found");
       const data = await response.json().then(user => user)
        return {
           user: data,
            token: token
       }
    }
)