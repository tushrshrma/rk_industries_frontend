
const ProfilePicture = ({ url }) => {

    return (
        <div className="w-20 h-20 overflow-hidden bg-amber-400 border-2 border-gray-300 rounded-full mb-4">
        <img className="h-full w-full object-cover" src={url || "/vecteezy_user-icon-profile-icon_.jpg"} alt="Profile Picture"/>
        </div>
    )

}

export default ProfilePicture