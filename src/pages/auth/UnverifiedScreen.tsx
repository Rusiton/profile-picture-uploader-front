import useSendVerificationEmail from "@/hooks/useVerification";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import useNoNavigationLogout from "@/hooks/useNoNavigationLogout";

export default function UnverifiedScreen() {
    const { mutate: resend } = useSendVerificationEmail();
    const { mutate: logout } = useNoNavigationLogout();

    const resendVerificationEmail = () => {
        resend();
    }
    
    const handleLogout = () => {
        logout();
    }

    return (
        <div className="layout-container flex justify-center items-center">
            <div className="w-3/4 h-fit">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1>Please verify your email</h1>
                        </CardTitle>
                        <CardDescription>
                            <p>
                                We've sent you a verification email, please verifiy it to access the application.
                            </p>
                        </CardDescription>
                        <Separator />
                        <CardContent className="p-0">
                            <div className="flex justify-between">
                                <div>
                                    <span>Haven't received anything yet?</span>
                                    <Button variant="link" onClick={resendVerificationEmail}>
                                        Click here
                                    </Button>
                                </div>

                                <Button variant="link" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </div>
                        </CardContent>
                    </CardHeader>
                </Card>
            </div>
        </div>
    )
}