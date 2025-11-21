export default function useOAuth() {
    const redirect = (): void => {
        window.location.href = `https://profile-picture-uploader-production.up.railway.app/auth/google/redirect`; 
    }

    return {
        redirect,
    }
}