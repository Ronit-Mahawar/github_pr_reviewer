import { HealthCheck } from "@/components/health-check";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { Hedvig_Letters_Sans } from "next/font/google";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div>
        <h1>Welcome to github-pr-reviewer</h1>
        <p>Start reviewing your pull requests!</p>
      </div>
      <div className="flex gap-4">
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
      <HealthCheck />
    </div>
  );
}
