import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import UserDropdownMenu from "@/components/ui/user-dropdown-menu";

interface LayoutProps {
    children: React.ReactNode
}

export default function UserLayout({ children }: LayoutProps) {

    return (
        <div className="layout-container">
            <SidebarProvider>
                <AppSidebar />

                <div className="w-full min-h-0 flex flex-col">
                    <header>
                        <div className="flex items-center justify-between">
                            <SidebarTrigger className="p-2" />
                            <UserDropdownMenu />
                        </div>
                    </header>

                    <main>
                        <Toaster position="bottom-center"/>
                        {children}
                    </main>
                </div>
            </SidebarProvider>
        </div>
    )
}