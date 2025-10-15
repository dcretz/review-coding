// app/api/send-review/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    const {reviewText, reviewedBy, reviewNote, id} = await req.json();
    if(!reviewNote || !reviewedBy) {
        return NextResponse.json({error:"code or submittedBy are required"}, {status:400});
    }
    const rN = parseInt(reviewNote);
    try {
        const submission = await prisma.codeSubmission.update({
            where: {
                id: parseInt(id), // Căutăm submission-ul după ID
            },
            data: {
                reviewText,
                reviewedBy,
                reviewNote:rN,
                reviewedAt: new Date(),
            },
        });
        return NextResponse.json(submission);
    } catch (error) {
        console.error('Error creating submission:', error);
        return new Response('Internal Server Error: ', { status: 500 });
    }

}