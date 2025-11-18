import type { UserType } from "./types.user";

export interface ProfilePictureCollectionResponse {
    pages: {
        current_page: number,
        data: Array<ProfilePictureType>,
        last_page: number,
        total: number,
    };
}

export interface ProfilePictureType {
    token: string,
    url: string,
    public_id: string,
    user?: UserType,
};

export interface FetchAsFileParams {
    url: string;
    filename?: string;
}

export interface DownloadFileParams {
    url: string;
    filename?: string;
}