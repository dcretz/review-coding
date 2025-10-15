'use client';
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
export default function Dashboard(){
    const session = useSession();
    const [countSub, setCountSub] = useState(0);
    const [countRev, setCountRev] = useState(0);
    const [averageGrade, setAverageGrade] = useState<number>(0);
    // console.log(session.data?.user?.email)

    async function getSubmis(){
        // console.log(session);
        const email = session.data?.user?.email;
        console.log(email)
        if(!email){
            return null;
        }
        const res = await fetch('/api/get-submission',{
            method:"POST",
            headers:{"Content-type":"application/json"},
            body: JSON.stringify(email),
        });
        const { sub, rev } = await res.json();

        if (Array.isArray(sub)) {
            setCountSub(sub.length); // Set the count of submissions
        }

        if (Array.isArray(rev)) {
            setCountRev(rev.length); // Set the count of reviews
        }

        const totalGrades = sub.reduce((acc: { sum: number, count: number }, submission: { reviewNote: number; }) => {
            if (submission.reviewNote > 0) {
                acc.sum += submission.reviewNote;  // Adaugă reviewNote la suma totală
                acc.count += 1; // Crește contorul de submission valid
            }
            return acc;
        }, { sum: 0, count: 0 }); // Initializează suma și contorul cu 0

        const average = totalGrades.count > 0 ? parseFloat((totalGrades.sum / totalGrades.count).toFixed(1)) : 0; // Calculează media
        setAverageGrade(average); // Setează media

    }
        // Call getSubmis on component mount
    useEffect(() => {
        if (session?.data?.user?.email) {
            getSubmis();
        }
    }, [session]); // Dependency array ensures it runs when session changes


    return(
        <div className="p-4">
            Welcome back {session.data?.user?.email},
            <div className="flex justify-around">

                <div className="w-60 bg-gray-400 border border-gray-300 rounded-xl p-4">
                    <p className="text-gray-900 text-sm">
                        Your submissions
                    </p>
                    <p className="text-3xl mt-4 text-center">
                        {countSub}
                    </p>
                </div>
                <div className="w-60 bg-gray-400 border border-gray-300 rounded-xl p-4">
                    <p className="text-gray-900 text-sm">
                        Reviewed code
                    </p>
                    <p className="text-3xl mt-4 text-center">
                        {countRev}
                    </p>
                </div>
                <div className="w-60 bg-gray-400 border border-gray-300 rounded-xl p-4">
                    <p className="text-gray-900 text-sm">
                        Average grade
                    </p>
                    <p className="text-3xl mt-4 text-center">
                        {averageGrade}
                    </p>
                </div>

            </div>
            {session.data?.user && (
                <div className="absolute top-8 right-8">
                <Button variant={'outline'}>
                    Logout
                </Button>
                </div>
            )}
        </div>
    )
}