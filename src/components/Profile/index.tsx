import ProfileData from "./ProfileData.tsx";
import UpdateUser from "./UpdateUser.tsx";
import {useAppDispatch} from "../../app/hooks.ts";
import {setToken} from "../../features/token/tokenSlice.ts";
import {setUser} from "../../features/user/userSlice.ts";
import type {UserProfile} from "../../utils/types";


const Profile = () => {
    const  dispatch = useAppDispatch();
    const clearUse = {} as UserProfile;

    const handleClickLogout = () => {
        dispatch(setToken(''));
        dispatch(setUser(clearUse));
    }

    return (
        <div>
            <ProfileData/>
            <button onClick={handleClickLogout}>Logout</button>
            <UpdateUser/>
        </div>
    );
};

export default Profile;