// app/api/get-submission/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request){
    try {
        const submissions = await prisma.codeSubmission.findMany();
        return NextResponse.json(submissions);
    } catch (error) {
        console.error('Error creating submission:', error);
        return new Response('Internal Server Error: ', { status: 500 });
    }

}