import useAppContext from "@/hooks/useAppContext";
import UserLayout from "@/pages/layouts/UserLayout";
import { Outlet, Navigate } from "react-router-dom";

export default function UserRoutes() {
    const { user } = useAppContext();

    if (!user) return <Navigate to={'/login'} />;

    return (
        <UserLayout>
            <Outlet />
        </UserLayout>
    );
};