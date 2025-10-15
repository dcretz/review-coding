// app/api/auth/[...nextauth]/route.ts

import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';

// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient()

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name:"Credentials",
            credentials:{
                email: {},
                password: {},
            },
            async authorize(credentials) {
                if (!credentials) return null;
                const { email, password } = credentials;

                try {
                    let user = await prisma.user.findUnique({
                    where: { email: credentials?.email },
                    });

                    if (!user) {
                    const hashedPassword = await bcrypt.hash(password, 10);
                    user = await prisma.user.create({
                        data: {
                        email,
                        password: hashedPassword,
                        name: email.split('@')[0],
                        },
                    });
                    } else {
                    const valid = await bcrypt.compare(password, user.password);
                    if (!valid) return null;
                    }

                    return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    };
                } catch (error) {
                    console.error('Prisma error:', error);
                    return null; // Or handle the error in a custom way
                }
            }
        }),
    ],
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt", // Ensure this matches your setup
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
});

export { handler as GET, handler as POST };
