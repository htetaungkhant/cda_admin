import Link from "next/link";

import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-gray-900">404</h1>
        <h2 className="text-xl font-semibold text-gray-700">
          Instructor Not Found
        </h2>
        <p className="text-gray-600 max-w-md">
          The instructor you&apos;re looking for doesn&apos;t exist or may have been removed.
        </p>
      </div>
      
      <Link
        href="/instructors"
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Instructors
      </Link>
    </div>
  );
}
