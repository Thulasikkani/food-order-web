import { useState } from "react";
import { Link } from "react-router";
import { FaHome, FaShoppingCart, FaTimes, FaBars } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { IoPerson } from "react-icons/io5";
import { ImSpoonKnife } from "react-icons/im";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[75%] bg-white/30 backdrop-blur-lg rounded-full shadow-lg px-6 py-3 z-50">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex gap-1 items-center" onClick={closeSidebar}>
            <div className="tracking-widest font-bold text-base sm:text-lg font-['Bebas_Neue']">
              Food Express
            </div>
            <div className="text-lg sm:text-xl mt-[2px]">
              <ImSpoonKnife />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-black text-base font-semibold font-['Poppins']">
            <Link to="/" className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <FaHome /> Home
            </Link>
            <Link to="/contact" className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <IoMdContact /> Contact
            </Link>
            <Link to="/about" className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <IoPerson /> About
            </Link>
            <Link to="/cart" className="flex items-center gap-1 hover:text-orange-600 transition-colors">
              <FaShoppingCart /> Cart
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleSidebar}
            className="md:hidden text-2xl text-black p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeSidebar}
      >
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sidebar Header */}
          <div className="flex justify-between items-center p-6 border-b">
            <div className="flex gap-2 items-center">
              <ImSpoonKnife className="text-2xl text-orange-600" />
              <span className="text-xl font-bold tracking-widest font-['Bebas_Neue']">
                Food Express
              </span>
            </div>
            <button onClick={closeSidebar} className="text-2xl text-gray-600">
              <FaTimes />
            </button>
          </div>

          {/* Sidebar Menu */}
          <div className="flex flex-col p-6 text-lg font-medium font-['Poppins']">
            <Link
              to="/"
              onClick={closeSidebar}
              className="flex items-center gap-3 py-4 px-4 hover:bg-orange-50 rounded-xl transition-colors"
            >
              <FaHome className="text-xl" />
              Home
            </Link>
            <Link
              to="/contact"
              onClick={closeSidebar}
              className="flex items-center gap-3 py-4 px-4 hover:bg-orange-50 rounded-xl transition-colors"
            >
              <IoMdContact className="text-xl" />
              Contact
            </Link>
            <Link
              to="/about"
              onClick={closeSidebar}
              className="flex items-center gap-3 py-4 px-4 hover:bg-orange-50 rounded-xl transition-colors"
            >
              <IoPerson className="text-xl" />
              About
            </Link>
            <Link
              to="/cart"
              onClick={closeSidebar}
              className="flex items-center gap-3 py-4 px-4 hover:bg-orange-50 rounded-xl transition-colors"
            >
              <FaShoppingCart className="text-xl" />
              Cart
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;