import {useState} from "react";

interface Props {
    close: () => void;
}


const EditProfile = ({close} : Props) => {
    const [login, setLogin] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");


    const handleClickSave = () => {
        //TODO save and close in edit profile
        alert(`Edit Profile ${login}`);
        close();
    }
    const handleClickClear = () => {
        setLogin("");
        setFirstName("");
        setLastName("");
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

            <button onClick={handleClickSave}>Save and close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>


        </>
    );
};

export default EditProfile;