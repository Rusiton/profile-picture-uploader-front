import useAppContext from "@/hooks/useAppContext";
import useLogout from "@/hooks/useLogout";

import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { LogOut } from "lucide-react";

export default function UserDropdownMenu() {
    const { user } = useAppContext();
    const { mutate: logout } = useLogout();

    const handleLogout = () => logout();

    return (
        <div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Avatar className="select-none cursor-pointer transition-opacity hover:opacity-50">
                        <AvatarImage src={user?.profilePicture?.url} />
                        <AvatarFallback>
                            {user &&
                                user.name
                                ? user.name.slice(0, 2).toUpperCase()
                                : user?.email.slice(0, 2).toUpperCase()
                            }
                        </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="select-none">
                    <DropdownMenuLabel>Account</DropdownMenuLabel>
                    <DropdownMenuGroup>
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}