// components/Navbar.tsx
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      
      {/* Left Logo + Name */}
      <div className="flex items-center gap-2 cursor-pointer">
        <Image
          src="/it.jfif"
          alt="logo"
          width={36}
          height={36}
          className="rounded"
        />
        <span className="font-bold text-lg tracking-wide hover:text-blue-600 transition-colors">
          AI Content Hub
        </span>
      </div>

      {/* Right Menu */}
      <div className="flex items-center gap-6 relative">
        
        {/* Courses Dropdown */}
        <div className="group relative">
          <button className="font-semibold hover:text-blue-600 transition-colors">
            Courses
          </button>
          <div className="absolute right-0 top-full hidden group-hover:block bg-white shadow-lg mt-2 rounded p-2 w-44 z-50">
            <a
              href="#course-ai"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              AI Basics
            </a>
            <a
              href="#course-next"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              Next.js
            </a>
            <a
              href="#course-auto"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              Automation
            </a>
          </div>
        </div>

        {/* Developers Dropdown */}
        <div className="group relative">
          <button className="font-semibold hover:text-blue-600 transition-colors">
            Developers
          </button>
          <div className="absolute right-0 top-full hidden group-hover:block bg-white shadow-lg mt-2 rounded p-2 w-44 z-50">
            <a
              href="#dev1"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              Maryam Rasheed
            </a>
            <a
              href="#dev2"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              Sania Shafqat
            </a>
            <a
              href="#dev3"
              className="block px-2 py-1 rounded hover:bg-gray-100 hover:text-blue-500"
            >
              Umar Farooq
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
