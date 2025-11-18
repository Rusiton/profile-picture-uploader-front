export interface UserType {
    token: string,
    name: string,
    email: string,
    verified: boolean,
    profilePicture: ProfilePictureType,
}

export interface UserResponseType {
    user: UserType,
    accessToken: string,
};

export interface ProfilePictureType {
    url: string,
    public_id: string,
};