// components/404.jsx
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#fff] text-[#000] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-[3rem] font-extrabold tracking-wide text-[#ff330f] mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Oops! Page not found.
        </h2>
        <p className="text-[#00000050] max-w-md mx-auto mb-6">
          The page you’re looking for doesn’t exist. It might have been removed
          or moved to another location.
        </p>

        <Link
          href="/"
          className="inline-block mt-4 px-6 py-3 bg-[#ff330f] hover:bg-[#c74329] text-white font-semibold rounded transition duration-200"
          title="Home"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
