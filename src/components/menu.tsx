import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
export default function Menu(){
    const router = useRouter();
    return(
        <div className="absolute top-8 w-full">
            <div className="flex w-[50%] mx-auto justify-around">
                <Button 
                    variant={'default'}
                    onClick={() => router.push('/dashboard')}
                >
                    Dashboard
                </Button>

                <Button 
                    variant={'default'}
                    onClick={() => router.push('/submit-code')}
                    >
                    Submit code
                </Button>
                
                <Button 
                    variant={'default'}
                    onClick={() => router.push('/review-code')}
                    >
                    Review code
                </Button>
            </div>
        </div>
    )
}