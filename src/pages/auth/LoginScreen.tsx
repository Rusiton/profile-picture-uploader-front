import { useState } from "react"
import { useNavigate } from "react-router-dom"

import useLogin from "@/hooks/useLogin"
import useOAuth from "@/hooks/useOAuth"
import useSendPasswordResetEmail from "@/hooks/useSendPasswordResetEmail"

import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card"
import { Input, } from "@/components/ui/input"
import { Button, } from "@/components/ui/button"
import { Label } from "@radix-ui/react-label"

export default function LoginScreen() {
    const { mutate, isPending, isError } = useLogin();

    const { redirect } = useOAuth();

    const { mutate: resetPassword, isError: resetError } = useSendPasswordResetEmail();

    const navigate = useNavigate();



    interface FormDataType {
        email: string,
        password: string,
    };


    const [formData, setFormData] = useState<FormDataType>({
        email: '',
        password: '',
    });


    interface FormErrorsType {
        email: null | 'unset' | 'taken';
        password: null | 'unset';
    };

    const [formErrors, setFormErrors] = useState<FormErrorsType>({
        email: null,
        password: null,
    });
    

    const verifyData = (): boolean => {
        let pass = true;
        let errors: FormErrorsType = {
            email: null,
            password: null,
        }

        Object.keys(formData).forEach(key => {
            if (formData[key as keyof typeof formData] === '') {
                errors = {...errors, [key]: 'unset'}
                pass = false;
            }
        });

        setFormErrors(errors);
        
        return pass;
    };


    const handleSubmit = (): void => {
        setFormErrors({
            email: null,
            password: null,
        });

        if (!verifyData()) return;

        mutate(formData);
    }


    const handleOAuth = (): void  => {
        redirect();
    }


    const handlePasswordReset = (): void => {
        setFormErrors({
            email: null,
            password: null,
        });

        if (formData.email === '') {
            setFormErrors({...formErrors, email: 'unset'});
            return;
        }

        resetPassword(formData.email);
    }


    return (
        <div className="screen-container flex items-center justify-center">
            <Card className="w-3/4 lg:w-1/2 max-w-[500px]">
                <CardHeader>
                    <CardTitle>
                        <h1>Sign into your account</h1>
                    </CardTitle>
                    <CardDescription>
                        <p>Enter your email and your password below to sign into your account</p>
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" onClick={() => navigate('/register')}>
                            Sign up
                        </Button>
                    </CardAction>
                </CardHeader>

                <CardContent>
                    { (isError || resetError) &&
                        <p className="mb-4 text-smn text-destructive">
                            Something went wrong. Please check your credentials or try again later
                        </p>
                    }
                    <form>
                        <div className="flex flex-col gap-8">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input 
                                    id="email"
                                    name="email"
                                    placeholder="email@example.com"
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    required
                                />
                                { formErrors.email === 'unset' &&
                                    <p className="text-sm text-destructive">
                                        Please type your email
                                    </p>
                                }
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input 
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Your password"
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    required
                                />
                                { formErrors.password === 'unset' &&
                                    <p className="text-sm text-destructive">
                                        Please type your password
                                    </p>
                                }
                            </div>
                        </div>
                    </form>
                    <div className="mt-2">
                        <Button variant="link" onClick={handlePasswordReset} disabled={isPending} className="px-0">
                            I forgot my password
                        </Button>
                    </div>
                </CardContent>

                <CardFooter className="flex-col gap-2">
                    <Button onClick={handleSubmit} className="w-full" disabled={isPending}>
                        Sign in
                    </Button>
                    <Button onClick={handleOAuth} variant="outline" className="w-full" disabled={isPending}>
                        Sign in with Google
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}