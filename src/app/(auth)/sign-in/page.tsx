"use client";
import { FaGithub } from "react-icons/fa";
import {useState} from "react";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import  {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SignIn() {
    const router = useRouter();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const [Loading,setLoading] = useState(false);

    const handleEmailSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await signIn.email({
            email,
            password,
        })

        if(result.error){
            setError(result.error.message || "An error occurred during sign in.");
            setLoading(false);
        }else{
            router.push("/repos");
        }
    }
 
    
    const handleGitHubSignIn = async () => {
        setError("");
        setLoading(true);

        await signIn.social({
            provider: "github",
            callbackURL : "/repos"
        });
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Sign In</CardTitle>
                    <CardDescription>
                        Sign in to your account using email or GitHub.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button 
                        variant="outline"
                        onClick={handleGitHubSignIn}
                        disabled={Loading}
                        className="w-full"
                        >
                        <FaGithub className="mr-2 size-4" />
                        Sign in with GitHub

                    </Button>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <Separator className="w-full h-[1px] bg-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                           <span className="bg-background px-2 text-muted-foreground">
                                Or sign in with email
                            </span>
                        </div>

                    </div>
                    <form  onSubmit={handleEmailSignIn} className="space-y-4" action="">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                                id="email"
                                type="email"
                                value={email}
                                placeholder="name@example.com"
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={Loading}

                            ></Input>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password"
                                type="password"
                                value={password}
                                placeholder="••••••••"
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={Loading}

                            ></Input>
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <Button type="submit" disabled={Loading} className="w-full bg-black">
                            {Loading ? "Signing in..." : "Sign In"}

                        </Button>
                        <p className="text-center text-sm text-muted-foreground">
                            Don't have an account?<Link href="/auth/signup" className="text-blue-500 hover:underline"> Sign Up</Link>
                        </p> 
                    </form>
                    
                </CardContent>

            </Card>
            
        </div>
    )
 

}

