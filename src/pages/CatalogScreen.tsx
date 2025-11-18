import useUser from "@/hooks/useUser";
import useProfilePictureIndex from "@/hooks/useProfilePictureIndex"
import { useState } from "react";
import { useModal } from "@/hooks/useModal";
import { useDownload } from "@/hooks/useDownload";
import { useWearPicture } from "@/hooks/useWearPicture";

import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, ArrowRightIcon, Download, Images } from "lucide-react";

import ProfilePicture from "@/components/ui/profile-picture";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Empty, EmptyContent } from "@/components/ui/empty";

export default function CatalogScreen() {
    const [page, setPage] = useState<number>(1);

    const { refetch: reloadUser } = useUser();
    const { data } = useProfilePictureIndex(page);
    const { openModal } = useModal();
    const { mutate: donwloadPicture } = useDownload();

    const { mutate: wearPicture } = useWearPicture({ 
        onSuccess: () => {toast.success('Picture has been uploaded'), reloadUser()} 
    });
    

    const handlePreviousPage = () => {
        if (page === 1) return;
        setPage((prevPage) => prevPage - 1);
    }


    const handleNextPage = () => {
        if (page === data?.pages.last_page) return;
        setPage((prevPage) => prevPage + 1);
    }


    const handlePictureDownload = (url: string) => {
        donwloadPicture({ url: url, filename: 'picture-download' });
    }

    const handlePictureWear = (url: string) => {
        wearPicture({ url: url, filename: 'picture-wear' });
    }


    const handlePictureClick = (token: string) => {
        const selectedPicture = data?.pages.data.find(({token: pictureToken}) => pictureToken === token)
        const pictureUser = selectedPicture?.user;

        openModal(<>
            <CardHeader>
                <CardTitle>
                    <span className="text-sm">
                        { `${pictureUser && (pictureUser.name ? pictureUser.name : pictureUser.email)}'s` } Profile Picture
                    </span>
                </CardTitle>
            </CardHeader>
            <Separator className="my-4" />
            <CardContent>
                <div className="w-full flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 grid place-content-center">
                        <ProfilePicture url={selectedPicture?.url || ''} />
                    </div>
                    <div className="border border-dashed rounded-md p-4 flex-1 flex justify-center items-center">
                        <div className="flex flex-col gap-4">
                            <Button 
                                onClick={() => handlePictureWear(selectedPicture?.url || '')}
                                >
                                <Images />
                                Wear Picture
                            </Button>
                            <Button 
                                variant="secondary" 
                                onClick={() => handlePictureDownload(selectedPicture?.url || '')}
                            >
                                <Download />
                                Download Picture
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </>, { noPadding: true })
    }


    return (
        <div className="screen-container">
            <Card>
                <CardHeader>
                    <div className="flex justify-between">
                        <CardTitle><h1>Profile picture catalog</h1></CardTitle>
                        <ButtonGroup>
                            <Button 
                                variant="outline" 
                                disabled={page === 1} 
                                onClick={handlePreviousPage}
                            >
                                <ArrowLeftIcon />
                            </Button>
                            <Button 
                                variant="outline" 
                                disabled={page === data?.pages.last_page} 
                                onClick={handleNextPage}
                            >
                                <ArrowRightIcon />
                            </Button>
                        </ButtonGroup>
                    </div>
                    <CardDescription>
                        <span className="inline-flex items-center italic text-xs">
                            Changes may not appear for up to 5 minutes
                        </span>
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="py-4 w-fit max-w-full flex flex-wrap justify-center sm:justify-start gap-8">
                        {data?.pages?.data && (
                            data.pages.data.map(picture => (
                                <button 
                                    key={picture.token}
                                    onClick={() => handlePictureClick(picture.token)}
                                    className="transition-opacity hover:opacity-50"
                                >
                                    <ProfilePicture url={picture.url} />
                                </button>
                            ))
                        )}
                    </div>
                    { data?.pages?.data?.length === 0 &&
                        <Empty>
                            <EmptyContent>
                                <span>No pictures have been uploaded yet</span>
                            </EmptyContent>
                        </Empty>
                    }
                </CardContent>
            </Card>
        </div>
    )
}