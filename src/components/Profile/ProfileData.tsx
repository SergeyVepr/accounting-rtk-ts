import type {UserProfile} from "../../utils/types";

interface props {
    data: UserProfile
}

const ProfileData = ({data}: props) => {
    return (
        <>
            <p>First name: {data.firstName}</p>
            <p>Last name: {data.lastName}</p>
            <p>Login: {data.login}</p>
            <ul>
                {data.roles.map(role => <li key={role}>{role}</li>)}
            </ul>
        </>
    );
};

export default ProfileData;