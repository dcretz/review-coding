'use client';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { toast } from "sonner";

export default function Submit(){
    const session = useSession();
    const [language, setLanguage] = useState("Python");
    async function handleSubmit (e:React.FormEvent<HTMLFormElement>) {
            e.preventDefault();
    
            const formData = new FormData(e.currentTarget);
            const code = formData.get('code');
            const submittedBy = session.data?.user?.email;
            const jcode = {code, submittedBy, language};
            console.log(session);
            console.log(jcode);
            const res = await fetch('/api/send-code/', {
                method: 'POST',
                headers: {"content-type": "application/json"},
                body: JSON.stringify(jcode),
            })
            // console.log(res);
            if(!res.ok){
                toast.error("Some problem submiting. Please try again later.");
            }else{
                toast.success("Your code has been submited successfuly!");
            }
        }
    return(
        <div className="p-4">
            <div className="font-semibold text-2xl">
                Submit your code
            </div>
            <div className="text-sm text-gray-700">
                Please chose the programming language you want to submit your code. Then make sure you insert/write correct code.
            </div>
            <div className="flex my-4">
                <p>
                    Choose language: 
                </p> 
                <div className="ml-10 relative px-5 border border-gray-400 rounded-xl" >
                    <DropdownMenu>
                        <DropdownMenuTrigger> {language} </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Languages</DropdownMenuLabel>
                            <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
                                <DropdownMenuRadioItem value="C/C++">C/C++</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Java">Java</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="JavaScript">JavaScript</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Rust">Rust</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Python">Python</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
            <div className="my-4">
                <form onSubmit={handleSubmit}>
                <textarea rows={18} cols={100} className="border border-gray-400" name="code">
                </textarea>
                <Button
                    type="submit">
                        Send code
                </Button>
                </form>
            </div>
        </div>
    )
}