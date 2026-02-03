import { useState } from "react";
import logo from "../assets/Logo.png";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-7 md:py-4">
        <div className="flex items-center justify-between">

          {/* Left */}
          <div className="flex items-center gap-8">
            <img src={logo} alt="Logo" className="h-6" />

            {/* Desktop menu */}
            <button className="relative hidden md:block text-purple-600 font-medium">
              Course
              <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-purple-600"></span>
            </button>
          </div>

          {/* Right (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-gray-700 font-medium hover:text-purple-600">
              Login
            </button>
            <button className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-full font-medium hover:opacity-90">
              Register for free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4">
            <button className="text-purple-600 font-medium text-left">
              Course
            </button>

            <button className="text-gray-700 font-medium text-left">
              Login
            </button>

            <button className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-full font-medium w-fit">
              Register for free
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
