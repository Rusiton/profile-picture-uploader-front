import EmptyProfilePicture from "@/components/empty-profile-picture";
import UserProfilePictureInfo from "@/components/user-profile-picture-info";
import useAppContext from "@/hooks/useAppContext";

export default function UploadScreen() {
    const { user } = useAppContext();

    return (
        <div className="screen-container">
            {(!user?.profilePicture.public_id || !user?.profilePicture.public_id) ? 
                (
                    <EmptyProfilePicture />
                )
                :
                (
                    <UserProfilePictureInfo />
                )
            }
        </div>
    )
}