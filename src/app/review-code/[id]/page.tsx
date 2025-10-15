'use client';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "next-auth/react";
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react';
import { toast } from "sonner";
 
export default function ReviewPost() {
  const session = useSession();
  const params = useParams<{ id: string;}>();
  const [post, setPost] = useState<{
    id: number,
    code: string,
    submittedBy: string,
    language: string,
    reviewedBy: string,
    reviewNote: number,
    reviewText: String,
    createdAt: Date,
    reviewedAt: Date,
  }>();
  const [reviewNote, setNote] = useState<string>("10");
  
  // console.log(params)/

   async function getSubmis(){
      const id = params.id.split('-')[1];
      console.log(id);
      const res = await fetch('/api/get-code-id',{
            method:"POST",
            headers:{"Content-type":"application/json"},
            body: JSON.stringify(id),
        });
        const result = await res.json();
        console.log(result);
        setPost(result);
  }
  
    async function handleSubmit (e:React.FormEvent<HTMLFormElement>) {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const reviewText = formData.get('review');
            const reviewedBy = session.data?.user?.email;
            const id = params.id.split('-')[1];
            const jcode = {reviewText, reviewedBy, reviewNote, id};
            const res = await fetch('/api/send-review/', {
                method: 'POST',
                headers: {"content-type": "application/json"},
                body: JSON.stringify(jcode),
            })
            // console.log(res);
            if(!res.ok){
                toast.error("Some problem submiting. Please try again later.");
            }else{
                toast.success("Your code has been submited successfuly!");
            }
        }
  useEffect( ()=>{
    getSubmis();
  },[])
  return (
    <div className='p-4'>
        {post && (
          <div>
              <p><strong>Code submitted by:</strong> {post.submittedBy}</p>
              <p><strong>Language:</strong> {post.language}</p>
              <p><strong>Code:</strong></p>
              <pre>{post.code}</pre>
              <p className="flex"><strong>Chose Note:</strong>
              <div className="ml-10 relative px-5 border border-gray-400 rounded-xl w-fit" >
                    <DropdownMenu>
                        <DropdownMenuTrigger> {reviewNote} </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Grades</DropdownMenuLabel>
                            <DropdownMenuRadioGroup value={reviewNote} onValueChange={setNote}>
                                <DropdownMenuRadioItem value="1">1</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="2">2</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="3">3</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="4">4</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="5">5</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="6">6</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="7">7</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="8">8</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="9">9</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="10">10</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </div>
              </p>
              <form onSubmit={handleSubmit}>
                <p><strong>Review Text:</strong></p>
                <div>
                  <textarea cols={60} rows={10} className="border border-gray-400" name="review" />
                </div>
                <Button
                      type="submit">
                          Send code
                  </Button>
              </form>
          </div>
        )}
    </div>
  )
}
