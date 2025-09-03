import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useChangePasswordMutation, useFetchUserQuery} from "../../features/api/accountApi.ts";
import {setToken} from "../../features/token/tokenSlice.ts";
import {createToken} from "../../utils/constants.ts";

interface Props {
    close: () => void;
}

const ChangePassword = ({close}: Props) => {
        const [oldPassword, setOldPassword] = useState("");
        const [newPassword, setNewPassword] = useState("");
        const [showPassword, setShowPassword] = useState(false);
        const [confirmPassword, setConfirmPassword] = useState("");
        const dispatch = useAppDispatch();
        const [changePassword] = useChangePasswordMutation();
        const token = useAppSelector(state => state.token);
        const {data} = useFetchUserQuery(token);


        const handleClickClear = () => {
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('')
            setShowPassword(false);
        }

        const handleClickSave = async () => {
            if (newPassword === confirmPassword) {
                try {
                    await changePassword({newPassword, token: token}).unwrap();
                    dispatch(setToken(createToken(data!.login, newPassword)));
                } catch (e) {
                    console.log('Change password error: ', e)
                }
                close()
            }else{
                alert("Passwords don't match")
            }
        }



        return (
            <>
                <label>Old Password:
                    <input type={showPassword ? 'text' : 'password'}
                           onChange={(e) => setOldPassword(e.target.value.trim())}
                           value={oldPassword}/>
                </label>
                <label>New Password:
                    <input type={showPassword ? 'text' : 'password'}
                           onChange={(e) => setNewPassword(e.target.value.trim())}
                           value={newPassword}/>
                </label>
                <label>Confirm Password:
                    <input type={showPassword ? 'text' : 'password'}
                           onChange={(e) => setConfirmPassword(e.target.value.trim())}
                           value={confirmPassword}/>
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={() => setShowPassword(prevState => !prevState)}
                    />
                    Show password
                </label>
                <button onClick={handleClickSave}>Save and close</button>
                <button onClick={close}>Close without save</button>
                <button onClick={handleClickClear}>Clear</button>


            </>
        );
    }
;

export default ChangePassword;