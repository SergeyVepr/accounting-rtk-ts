import {useState} from "react";


const SignIn = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);


    const handleClickSignIn = () => {
        alert(`Sign In with ${login}`);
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