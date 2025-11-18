import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { FileExclamationPoint } from "lucide-react";

export default function ProfilePicture({ url }: { url: string }) {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isError, setIsError] = useState<boolean>(false)
 
    return (
        <div className={`w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32  border rounded-full overflow-hidden`}>
            {isLoading && (
                <Skeleton className="w-full h-full" />
            )}

            <img
                src={url}
                className={`w-full h-full object-cover ${isLoading || isError ? 'hidden' : 'block'}`}
                onLoad={() => setIsLoading(false)}
                onError={() => {setIsLoading(false), setIsError(true)}}
            />

            { isError && (
                <div className="w-full h-full grid place-content-center">
                    <FileExclamationPoint className="text-border" />
                </div>
            )}
        </div>
    );
}