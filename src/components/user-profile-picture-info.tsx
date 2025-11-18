import useAppContext from "@/hooks/useAppContext";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

import ProfilePicture from "@/components/ui/profile-picture";
import UploadPictureButton from "@/components/ui/upload-picture-button";

import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserProfilePictureInfo: React.FC = () => {
    const { user } = useAppContext();
    const navigate = useNavigate();

    return (
        <Card>
            <CardHeader>
                <CardTitle><h1>Your current profile picture</h1></CardTitle>
            </CardHeader>
            <CardContent>
                <div className="w-full flex flex-col md:flex-row gap-6 items-stretch">
                    <div className="md:w-64 flex justify-center  items-center">
                        <ProfilePicture url={user?.profilePicture.url ? user.profilePicture.url : ''} />
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="w-full border border-dashed px-4 rounded-md flex flex-col justify-center">
                            <div className="w-full py-2 flex-1 flex flex-col justify-center">
                                <span className="w-full text-sm text-center">Upload a new picture</span>
                                <UploadPictureButton />
                            </div>

                            <Separator />

                            <div className="w-full py-2 flex-1 flex flex-col items-center justify-center gap-2">
                                <span className="w-full text-sm text-center">Or browse in the catalog</span>
                                <Button variant="secondary" onClick={() => navigate('/catalog')} className="gap-2">
                                    <Search /> 
                                    Browse
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default UserProfilePictureInfo;