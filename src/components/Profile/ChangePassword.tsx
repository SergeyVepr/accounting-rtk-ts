import {useState} from "react";

interface Props {
    close: () => void;
}

const ChangePassword = ({close}: Props) => {
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");


    const handleClickClear = () => {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('')
        setShowPassword(false);
    }

    const handleClickSave = () => {
        if(newPassword === confirmPassword) {
            //TODO save in change password
            alert(`Password changed successfully!, ${oldPassword}, ${newPassword} ${confirmPassword}`);
            close();
        }else{
            alert('password do not match!');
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
};

export default ChangePassword;