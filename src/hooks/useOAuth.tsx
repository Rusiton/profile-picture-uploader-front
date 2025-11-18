export default function useOAuth() {
    const redirect = (): void => {
        window.location.href = 'http://localhost/auth/google/redirect'; 
    }

    return {
        redirect,
    }
}