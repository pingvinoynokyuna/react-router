import { useParams } from 'react-router-dom'

export const ProfilePage = () => {
    const { profileId } = useParams();
    return (
        <div>Profile {profileId} is showing!</div>
    )
}
