'use client';
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Post{
    id: number,
    code: string,
    submittedBy: string,
    language: string,
    reviewedBy: string,
    reviewNote: number,
    reviewText: string,
    createdAt: Date,
    reviewedAt: Date,
  }

export default function Review() {
    const [posts, setPosts] = useState<Post[]>([]); // Asigură-te că ai setat un tip corect pentru state
    const router = useRouter();
    async function getToReview() {
        const res = await fetch('/api/get-reviews', {
            method: "GET",
            headers: { "Content-type": "application/json" },
        });
        const result = await res.json();
        setPosts(result); // Setează datele primite din API
    }

    useEffect(() => {
        getToReview();
    }, []); // Rulăm funcția doar la montarea componentei

    const truncateCode = (code: string) => {
        const lines = code.split('\n');
        if (lines.length > 5) {
            return lines.slice(0, 5).join('\n') + '\n...';
        }
        return code; 
    };

    return (
        <div className="p-4">
            <div className="text-3xl font-semibold">
                Review code:
            </div>
            <div>
                {posts.length > 0 ? (
                    posts.map((post, index: number) => (
                        <div key={index} id={`post-${index}`} className="my-4 bg-gray-200 pl-25 py-10">
                            <div>
                                <p><strong>Code submitted by:</strong> {post.submittedBy}</p>
                                <p><strong>Language:</strong> {post.language}</p>
                                <p><strong>Code:</strong></p>
                                <pre>{truncateCode(post.code)}</pre>
                                {/* Dacă vrei să afișezi și nota de review, o poți face astfel */}
                                <p><strong>Review Note:</strong>{post.reviewNote ? post.reviewNote : " 0"}</p>
                                <p><strong>Review Text:</strong>{post.reviewText ? truncateCode(post.reviewText) : " "}</p>
                            </div>
                            {post.reviewNote ? (
                                <Button disabled>Already Reviewed</Button>
                            ) : (
                                <Button 
                                    onClick={() => router.push(`/review-code/post-${post.id}`)}
                                >Start Review</Button>
                            )}
                        </div>
                    ))
                ) : (
                    <div>No posts available to review.</div>
                )}
            </div>
        </div>
    );
}
