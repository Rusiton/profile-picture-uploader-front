import useAppContext from "@/hooks/useAppContext";
import GuestLayout from "@/pages/layouts/GuestLayout";
import { Outlet, Navigate } from "react-router-dom";

export default function UserRoutes() {
    const { user } = useAppContext();

    if (user) return <Navigate to={'/upload'} />;

    return (
        <GuestLayout>
            <Outlet />
        </GuestLayout>
    );
};