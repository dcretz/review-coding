// app/api/get-submission/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        // Extragem datele din corpul cererii (request body)
        const id = await req.json();
        console.log(id);

        if (!id) {
            return new NextResponse('ID is required', { status: 400 });
        }

        const result = await prisma.codeSubmission.findUnique({
            where: { id: parseInt(id) }, // Folosim id-ul obținut din corpul cererii
        });

        if (!result) {
            return new NextResponse('Submission not found', { status: 404 });
        }

        // Returnăm rezultatul sub formă de JSON
        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching submission:', error);
        return new Response('Internal Server Error: ', { status: 500 });
    }
}
