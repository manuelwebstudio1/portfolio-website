import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl font-bold text-secondary">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary dark:text-white">Page Not Found</h1>
      <p className="mt-2 max-w-md text-light-text">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Go Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/#portfolio">
            <ArrowLeft className="h-4 w-4" />
            View Portfolio
          </Link>
        </Button>
      </div>
    </div>
  );
}
