"use client";

import { useEffect } from "react";
import Link from "next/link";
import Title from "@/components/ui/Title";

// digest: number of the same error in the server log
type Props = { error: Error & { digest?: string }; reset: () => void };

// Shown when a page throws, for example when the database cannot be reached.
// Error boundaries are React class features, so this file must be a client one.
export default function Error({ error, reset }: Props) {
  useEffect(() => {
    // The browser console gets the message; details stay in the server log.
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto flex flex-col items-center justify-center gap-6 py-32 text-center">
      <Title className="text-[40px]">Something went wrong</Title>
      <p className="max-w-md text-gray-500">
        We could not load this page. Please try again in a moment.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {/* reset renders the page again without a full reload */}
        <button type="button" className="btn-primary" onClick={reset}>Try again</button>
        <Link href="/" className="btn-primary !bg-secondary text-white">Home Page</Link>
      </div>
    </div>
  );
}
