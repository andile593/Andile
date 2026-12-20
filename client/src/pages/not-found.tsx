import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-900">Page not found</h1>
        <p className="mb-6 text-gray-700">That page doesn't exist or has moved.</p>
        <Link href="/" className="rounded-md bg-black px-5 py-3 text-white hover:bg-gray-800">
          Back to home
        </Link>
      </div>
    </main>
  );
}