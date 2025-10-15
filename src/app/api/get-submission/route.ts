// app/api/get-submission/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    const email = await req.json();
    console.log(email);
    // console.log(submittedBy);
    // console.log(language);
    if(!email) {
        return NextResponse.json({error:"code or submittedBy are required"}, {status:400});
    }

    try {
        const submissions = await prisma.codeSubmission.findMany({
            where: {submittedBy: email},
        });
        const reviews = await prisma.codeSubmission.findMany({
            where: {reviewedBy:email}
        })
        return NextResponse.json({ sub: submissions, rev: reviews });
    } catch (error) {
        console.error('Error creating submission:', error);
        return new Response('Internal Server Error: ', { status: 500 });
    }

}