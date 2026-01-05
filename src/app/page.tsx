import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Welcome to our Landing Page</h1>
      <p className="mb-8 text-lg text-center max-w-2xl">
        This is a Next.js project aimed at high performance and SEO.
      </p>
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
        <Link href="/about" className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
          Learn More
        </Link>
      </div>
    </div>
  );
}
