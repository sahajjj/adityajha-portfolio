import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper-100 px-4 text-center text-ink-900 select-none">
      <span className="font-mono text-xs tracking-widest text-clay uppercase">
        Error 404 // Missing Frame
      </span>
      <h1 className="mt-4 font-serif text-6xl font-bold tracking-tight text-ink-900 md:text-8xl">
        PAGE NOT FOUND.
      </h1>
      <p className="mt-4 max-w-md font-sans text-sm text-ink-600 md:text-base">
        The editorial chapter or asset you are looking for does not exist or has been relocated in the archive.
      </p>

      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-ink-900 bg-ink-900 px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-paper-50 uppercase transition-all duration-300 hover:bg-clay hover:border-clay"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}