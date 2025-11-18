import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import usePasswordReset from "@/hooks/usePasswordReset";
import useLogin from "@/hooks/useLogin";

export default function ResetScreen() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const token = searchParams.get('token');
    const email = searchParams.get('email');

    useEffect(() => {
        if (!token || !email || token === '' || email === '') {
            navigate('/login');
            return;
        }

        setFormData({
            ...formData,
            token: token,
            email: email,
        })
    }, [token, email])

    const { mutate: login } = useLogin();

    const { mutate: resetPassword } = usePasswordReset({
        onSuccess: () => email && login({ email: email, password: formData.password }),
    });


    interface FormDataType {
        token: string,
        email: string,
        password: string;
        password_confirmation: string;
    };

    const [formData, setFormData] = useState<FormDataType>({
        token: '',
        email: '',
        password: '',
        password_confirmation: ''
    });


    interface FormErrorsType {
        password: null | 'unset';
        password_confirmation: null | 'unset' | 'mismatch';
    };

    const [formErrors, setFormErrors] = useState<FormErrorsType>({
        password: null,
        password_confirmation: null,
    });


    const verifyData = (): boolean => {
        let pass = true;
        let errors: FormErrorsType = { password: null, password_confirmation: null, }

        if (!formData.password || formData.password === '') {
            errors = { ...errors, password: 'unset' }
            pass = false;
        }

        if (!formData.password_confirmation || formData.password_confirmation === '') {
            errors = { ...errors, password_confirmation: 'unset' }
            pass = false;
        }

        if (formData.password_confirmation !== formData.password) {
            errors = { ...errors, password_confirmation: 'mismatch' }
            pass = false;
        }

        setFormErrors(errors);
        
        return pass;
    };


    const handleSubmit = () => {
        setFormErrors({
            password: null,
            password_confirmation: null,
        });

        if(!verifyData()) return;

        resetPassword(formData);
    }

    return (
        <div className="screen-container flex justify-center items-center">
            <div className="w-3/4 max-w-[500px] h-fit">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1>Password reset</h1>
                        </CardTitle>
                        <CardDescription>
                            <p>
                                Please enter your new password below to continue
                            </p>
                        </CardDescription>
                        <CardAction>
                            <Button variant="link" onClick={() => navigate('/login')}>
                                Sign in
                            </Button>
                        </CardAction>
                    </CardHeader>
                    <Separator />
                    <CardContent>
                        <form>
                            <div className="flex flex-col gap-8">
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
                                            Please type your new password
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
                                    
                                    { formErrors.password_confirmation === 'unset' &&
                                        <p className="text-sm text-destructive">
                                            Please confirm your new pasword
                                        </p>
                                    }

                                    { formErrors.password_confirmation === 'mismatch' &&
                                        <p className="text-sm text-destructive">
                                            Passwords must match
                                        </p>
                                    }
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleSubmit} className="w-full">
                            Confirm new password
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}