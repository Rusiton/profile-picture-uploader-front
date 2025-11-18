import apiConfig from "@/config/api";
import api from "./service.api";
import type { ApiResponse } from "@/types/types.api";
import type { DownloadFileParams, FetchAsFileParams, ProfilePictureCollectionResponse, ProfilePictureType } from "@/types/types.profilePicture";

const API_VERSION = apiConfig.version;

export const getProfilePictureIndex = async (page: number): Promise<ProfilePictureCollectionResponse> => {
    const { data } = await api.get<ApiResponse<ProfilePictureCollectionResponse>>(`/${API_VERSION}/profile-picture/index?page=${page}`);
    return data.data;
}


export const uploadProfilePicture = async (picture: File): Promise<ProfilePictureType> => {
    const formData: FormData = new FormData();
    formData.append('profilePicture', picture);

    const { data } = await api.post<ApiResponse<ProfilePictureType>>(`/${API_VERSION}/profile-picture/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', },
    });

    return data.data
};


export const deleteProfilePicture = async (): Promise<ApiResponse<null>> => {
    const { data } = await api.delete<ApiResponse<null>>(`/${API_VERSION}/profile-picture/delete`);
    return data;
};


export const fetchProfilePictureAsFile = async ({url, filename}: FetchAsFileParams) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.statusText}`);
    }

    const blob = await response.blob();
    const file = new File([blob], filename || 'file', { type: blob.type });

    return file;
}


export const downloadProfilePicture = async ({url, filename}: DownloadFileParams) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to download file: ${response.statusText}`);
    }

    const blob = await response.blob();
    const finalFilename = filename || url.split('/').pop() || 'download';

    // Create downloadable object
    const downloadUrl = window.URL.createObjectURL(blob);

    // Create download anchor
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = finalFilename;
    document.body.appendChild(link);

    // Trigger download
    link.click();

    // Cleanup
    document.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);

    return { success: true, filename: finalFilename };
};