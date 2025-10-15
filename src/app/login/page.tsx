'use client';
import { Button } from "@/components/ui/button"
// import { useState } from 'react';
import { signIn } from "next-auth/react";

export default function Login(){
    // const [form, setForm] = useState({email: "", password: ""});

    async function handleSubmit (e:React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        // const em = formData.get('email');
        // const pass = formData.get('password');
        // console.log(em, pass);
        await signIn("credentials",{
            email: formData.get('email'),
            password: formData.get('password'),
            callbackUrl: '/',
        });
    }
    return(
        <div className="p-4 flex items-center">
            <div className="mx-auto w-[30%] m-50 dark:bg-gray-900 bg-gray-200 px-8 pb-8 rounded-xl">
                <div className="text-2xl font-semibold my-8">
                    Login
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="">
                        <label htmlFor="email">Email</label>
                    </div>
                        <input 
                            type="text" 
                            id="email" 
                            name="email" 
                            className="border border-gray-700 p-2 rounded-xl w-full"
                            placeholder="Email"
                        />
                    <div className="">
                        <label htmlFor="password">Password</label>
                    </div>
                        <input 
                            type="password" 
                            id="password" 
                            name="password" 
                            className="border border-gray-700 p-2 rounded-xl w-full"
                            placeholder="Password"
                        />
                    <div className="my-4">
                        <Button type="submit" variant={'outline'}>Login</Button>
                    </div>
                </form>
            </div>

        </div>
    )
}