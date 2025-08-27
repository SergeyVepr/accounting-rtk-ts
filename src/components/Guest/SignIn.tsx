import {useState} from "react";
import {useAppDispatch} from "../../app/hooks.ts";
import {fetchUser} from "../../features/api/accountApi.ts";
import {useNavigate} from "react-router";


const SignIn = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();


    const handleClickSignIn = () => {
        dispatch(fetchUser({
            login,
            password
        }));
        navigate('/profile');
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