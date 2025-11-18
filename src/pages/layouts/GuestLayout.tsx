import { Toaster } from "@/components/ui/sonner";

interface LayoutProps {
    children: React.ReactNode
}

export default function UserLayout({ children }: LayoutProps) {
    return (
        <div className="layout-container">
            <div className="w-full min-h-0 flex flex-col">
                <main>
                    <Toaster />
                    { children }
                </main>
            </div>
        </div>
    )
}