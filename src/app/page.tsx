// import Image from "next/image";
'use client'
import { Link } from "lucide-react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
export default function Home() {
  const session = useSession();
  if (!session){
    return(
      <div className="p-4">
        <Link 
          href="/login"
          >
            Go to login
          </Link>
      </div>
    )
  }
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      Welcome {session.data?.user?.name},
      <Link 
          href="/login"
          >
            Go to login
      </Link>
      {session.data?.user && (
        <div className="absolute top-8 right-8">
          <Button variant={'outline'}>
            Logout
          </Button>
        </div>
      )}
    </div>
  );
}
