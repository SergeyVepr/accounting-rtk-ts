import {useState} from "react";
import {useAppDispatch} from "../../app/hooks.ts";
import { useLazyFetchUserQuery} from "../../features/api/accountApi.ts";
import {createToken} from "../../utils/constants.ts";
import {setToken} from "../../features/token/tokenSlice.ts";


const SignIn = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();
    const [fetchUser] = useLazyFetchUserQuery();



    const handleClickSignIn = async () => {
        const token = createToken(login, password);
        try{
            await fetchUser(token).unwrap();
            dispatch(setToken(token));
        }catch (e) {
            console.log('Sign in error: ', e)
        }

    }
    const handleClickClear = () => {
        setLogin("");
        setPassword("");
        setShowPassword(false);
    }

    return (
        <>
            <label>Login:
                <input
                    type={'text'}
                    onChange={(e) => setLogin(e.target.value.trim())}
                    value={login}
                />
            </label>
            <label>Password:
                <input type={showPassword ? 'text' : 'password'}
                       onChange={(e) => setPassword(e.target.value.trim())}
                       value={password}/>
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                />
                Show password
            </label>
            <button onClick={handleClickSignIn}>Sign In</button>
            <button onClick={handleClickClear}>Clear</button>


        </>
    );
};

export default SignIn;