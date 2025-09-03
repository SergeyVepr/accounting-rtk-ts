import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useUpdateUserMutation} from "../../features/api/accountApi.ts";
import {setToken} from "../../features/token/tokenSlice.ts";

interface Props {
    close: () => void;
    login: string;
}


const EditProfile = ({close, login}: Props) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [updateUser] = useUpdateUserMutation();
    const token = useAppSelector( state => state.token)

    const dispatch = useAppDispatch();


    const handleClickSave = async () => {
       try{
           await updateUser({user: {firstName, lastName}, login}).unwrap();
           dispatch(setToken(token))
           close();
       }catch (e) {
           console.log('Update error: ', e)
       }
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