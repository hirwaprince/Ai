// src/pages/NotFound.tsx

import { Link } from "react-router-dom";
import { FaHome, FaChartLine } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-300/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
            <FaChartLine className="text-3xl text-dark-900" />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-bold text-primary-300 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-400 to-primary-500 text-dark-900 font-semibold rounded-full"
        >
          <FaHome />
          <span>Go Home</span>
        </Link>
      </div>
    </div>
  );
}