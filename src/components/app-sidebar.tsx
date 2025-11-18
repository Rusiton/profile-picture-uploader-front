import { Link, useLocation } from "react-router-dom";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

import { BookOpen, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { capitalize } from "@/utils/helpers/formatters";

const menuItems = [
    {
        title: 'Upload',
        url: '/upload',
        icon: Upload,
    },
    {
        title: 'Catalog',
        url: '/catalog',
        icon: BookOpen,
    },
];

export default function AppSidebar() {
    const [page, setPage] = useState<string>(capitalize(window.location.pathname.replace('/', '')));

    const location = useLocation();
    
    useEffect(() => {
        setPage(capitalize(location.pathname.replace('/', '')))
    }, [location]);

    return (
        <Sidebar variant="floating" collapsible="icon">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {menuItems.map(item => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton 
                                        asChild 
                                        isActive={item.title === page} 
                                        onClick={() => setPage(item.title)}>
                                        <Link to={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}