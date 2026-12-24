import type { Metadata } from "next";
import Link from "next/link";
import Title from "@/components/ui/Title";

export const metadata: Metadata = { title: "Page not found | Feane" };

// Shown for unknown addresses and wherever a page calls notFound().
export default function NotFound() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center gap-6 py-32 text-center">
      {/* Dark, not yellow: yellow on white is only 1.66:1, too faint */}
      <span className="font-dancing text-8xl text-secondary">404</span>
      <Title className="text-[40px]">Page not found</Title>
      <p className="max-w-md text-gray-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">Home Page</Link>
        <Link href="/menu" className="btn-primary !bg-secondary text-white">See the menu</Link>
      </div>
    </div>
  );
}
