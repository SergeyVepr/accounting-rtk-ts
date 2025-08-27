import {useState} from "react";
import {registerUser} from "../../features/api/accountApi.ts";
import {useAppDispatch} from "../../app/hooks.ts";
import {useNavigate} from "react-router";


const SignUp = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const dispatchApp = useAppDispatch();
    const navigate = useNavigate();



    const handleClickSignUp =  () => {
        dispatchApp(registerUser({
            login,password,firstName,lastName
        }))
       navigate("/profile");

    }
    const handleClickClear = () => {
        setLogin("");
        setPassword("");
        setFirstName("");
        setLastName("");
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
            <label>First Name:
                <input
                    type={'text'}
                    onChange={(e) => setFirstName(e.target.value.trim())}
                    value={firstName}
                />
            </label>
            <label>Last Name:
                <input
                    type={'text'}
                    onChange={(e) => setLastName(e.target.value.trim())}
                    value={lastName}
                />
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={() => setShowPassword(prevState => !prevState)}
                />
                Show password
            </label>

            <button onClick={handleClickSignUp}>Sign Up</button>
            <button onClick={handleClickClear}>Clear</button>


        </>
    );
};

export default SignUp;