import {useState} from "react";
import {useAppDispatch} from "../../app/hooks.ts";
import {updateUser} from "../../features/api/accountApi.ts";

interface Props {
    close: () => void;
}


const EditProfile = ({close}: Props) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const dispatch = useAppDispatch();


    const handleClickSave = () => {
        dispatch(updateUser({firstName, lastName}))
        close();
    }
    const handleClickClear = () => {
        setFirstName("");
        setLastName("");
    }

    return (
        <>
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