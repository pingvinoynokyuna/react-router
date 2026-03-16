import { Link, Outlet } from 'react-router-dom';

export const ProfilesPage = () => {
    const profiles = [1, 2, 3, 4, 5];
    return (
        <div>
            <div>
                {profiles.map((profile) => (
                    <Link key={profile} to={`/profiles/${profile}`}>
                        Profiles {profile}
                    </Link>
                ))}
            </div>
            <Outlet />
        </div>
    )
}
