// app/api/send-code/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    const {code, submittedBy, language } = await req.json();
    // console.log(code);
    // console.log(submittedBy);
    // console.log(language);
    if(!code || !submittedBy) {
        return NextResponse.json({error:"code or submittedBy are required"}, {status:400});
    }

    try {
        const submission = await prisma.codeSubmission.create({
            data: {
                code,
                submittedBy,
                language,
            },
        });
        return NextResponse.json(submission);
    } catch (error) {
        console.error('Error creating submission:', error);
        return new Response('Internal Server Error: ', { status: 500 });
    }

}