import { useNavigate, useSearchParams } from "react-router-dom";
import useUser from "@/hooks/useUser";
import LoadingScreen from "../LoadingScreen";

export default function AuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get('token');

    if (!token) { 
        navigate('/login'); 
        return; 
    }

    localStorage.setItem('accessToken', token);
    const { isError, isSuccess } = useUser();

    if (isError) {
        localStorage.removeItem('accessToken');
        navigate('/login')
        return;
    }

    if (isSuccess) {
        navigate('/upload');
        return;
    }

    return (
        <LoadingScreen />
    )
}