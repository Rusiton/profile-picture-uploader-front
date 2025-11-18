import useOAuth from "@/hooks/useOAuth"
import useRegister from "@/hooks/useRegister"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card"
import { Input, } from "@/components/ui/input"
import { Button, } from "@/components/ui/button"
import { Label } from "@radix-ui/react-label"
import useUrlException from "@/hooks/useUrlException"

export default function RegisterScreen() {
    const { mutate, isPending, isError} = useRegister();
    const { redirect } = useOAuth();

    const exception = useUrlException();
    const navigate = useNavigate();

    interface RegisterDataType {
        email: string;
        password: string;
        password_confirmation: string;
    };

    const [formData, setFormData] = useState<RegisterDataType>({
        email: '',
        password: '',
        password_confirmation: ''
    });


    interface FormErrorsType {
        email: null | 'unset' | 'taken';
        password: null | 'unset';
        password_confirmation: null | 'unset' | 'mismatch';
    };

    const [formErrors, setFormErrors] = useState<FormErrorsType>({
        email: null,
        password: null,
        password_confirmation: null,
    });
    

    const verifyData = (): boolean => {
        let pass = true;
        let errors: FormErrorsType = {
            email: null,
            password: null,
            password_confirmation: null,
        }

        Object.keys(formData).forEach(key => {
            if (formData[key as keyof typeof formData] === '') {
                if (key !== 'password_confirmation') {
                    errors = {...errors, [key]: 'unset'}
                    pass = false;
                }
            }
        });

        setFormErrors(errors);
        
        return pass;
    };


    const verifyPasswords = () => {
        if (formData.password === formData.password_confirmation) 
            return true;

        setFormErrors({...formErrors, password_confirmation: 'mismatch'});
        return false;
    };
    

    const handleSubmit = (e: React.FormEvent): void => {
        e.preventDefault();

        setFormErrors({
            email: null,
            password: null,
            password_confirmation: null,
        });

        if (!verifyData()) return;
        if (!verifyPasswords()) return;

        mutate(formData);
    };

    const handleOAuth = (e: React.FormEvent) => {
        e.preventDefault();
        redirect();
    };

    return (
        <div className="screen-container flex items-center justify-center">
            <Card className="w-3/4 lg:w-1/2 max-w-[500px]">
                <CardHeader>
                    <CardTitle>
                        <h1>Create a new account</h1>
                    </CardTitle>
                    <CardDescription>
                        <p>Enter your email and a password below to create a new account</p>
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" onClick={() => navigate('/login')}>
                            Sign in
                        </Button>
                    </CardAction>
                </CardHeader>

                <CardContent>
                    { isError &&
                        <p className="mb-4 text-smn text-destructive">
                            Something went wrong. Please use another email or try again later
                        </p>
                    }
                    { exception === 'takenEmail' &&
                        <p className="mb-4 text-smn text-destructive">
                            That email has already been taken, please try again with another one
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
                                        Please type a password
                                    </p>
                                }
                                
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="confirmed_password">Confirm your password</Label>
                                <Input 
                                    id="confirmed_password"
                                    type="password"
                                    name="confirmed_password"
                                    placeholder="Your confirmed password"
                                    onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                                    required
                                />
                                { formErrors.password_confirmation === 'mismatch' &&
                                    <p className="text-sm text-destructive">
                                        Passwords must match
                                    </p>
                                }
                            </div>
                        </div>
                    </form>
                </CardContent>

                <CardFooter className="flex-col gap-2">
                    <Button onClick={handleSubmit} className="w-full" disabled={isPending}>
                        Sign up
                    </Button>
                    <Button onClick={handleOAuth} variant="outline" className="w-full" disabled={isPending}>
                        Sign in with Google
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}