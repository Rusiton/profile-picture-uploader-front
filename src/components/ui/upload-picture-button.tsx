import { useRef, useState } from "react";
import useProfilePictureUpdate from "@/hooks/useProfilePictureUpdate";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Image, Upload, X } from "lucide-react";
import useUser from "@/hooks/useUser";

interface props {
    maxMbSize?: number,
    showPreview?: boolean,
};

const UploadPictureButton: React.FC<props> = ({ maxMbSize = 2, showPreview = true }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [error, setError] = useState<string>('');
    const [previewUrl, setPreviewUrl] = useState<string>('');

    const MAX_SIZE = maxMbSize * 1024 * 1024;

    const { refetch } = useUser();

    const { mutate, isPending } = useProfilePictureUpdate({
        onSuccess: () => {toast.success('Picture has been uploaded'), refetch()},
        onError: (error) => setError(error.message),
    });


    const validateFile = (file: File | null | undefined): File | null => {
        if (!file) return null;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setError('Please select an image file');
            return null;
        }

        // Validate file size
        if (file.size > MAX_SIZE) {
            setError(`File size must be less than ${maxMbSize}MB`);
            return null;
        }

        return file;
    }


    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        setError('');

        const validatedFile = validateFile(file);
        if (!validatedFile) return;

        setSelectedFile(validatedFile);
        
        // Create preview URL
        const url = URL.createObjectURL(validatedFile);
        setPreviewUrl(url);
    };


    const handleClear = () => {
        setSelectedFile(null);
        setError('');

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl('');
        }

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };


    const handleUpload = () => {
        const validatedFile = validateFile(selectedFile);
        if (!validatedFile) return;

        mutate(validatedFile);
    }


    return (
        <div className="flex flex-col items-center gap-4 p-2">
        <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
        />

        <Button variant="outline" onClick={handleButtonClick} className="gap-2">
            <Image className="w-4 h-4" />
            Select Image
        </Button>

        {error && (
            <p className="text-center text-destructive font-medium">
            {error}
            </p>
        )}

        {showPreview && selectedFile &&  (
            <div className="flex flex-col items-center gap-8">
                <div 
                    className="relative group w-48 h-48 rounded-full cursor-pointer overflow-hidden"
                    onClick={handleClear}
                >
                    <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
                        <X className="w-8 h-8 text-destructive" />
                    </div>
                </div>
                <Button onClick={handleUpload} disabled={isPending} className="w-32">
                    <Upload className="w-4 h-4" />
                    Upload
                </Button>
            </div>
        )}
        </div>
    );
}

export default UploadPictureButton;