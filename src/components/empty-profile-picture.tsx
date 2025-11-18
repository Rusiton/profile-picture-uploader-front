import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, } from "@/components/ui/empty"

import { ImageOff } from "lucide-react"
import UploadPictureButton from "@/components/ui/upload-picture-button"

export default function EmptyProfilePicture() {
    return (
        <Empty className="border border-dashed">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <ImageOff />
                </EmptyMedia>
                <EmptyTitle>No profile picture yet</EmptyTitle>
                <EmptyDescription>
                    You haven&apos;t uploaded a profile picture yet. Get started by uploading one.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <UploadPictureButton />
            </EmptyContent>
        </Empty>
    )
}