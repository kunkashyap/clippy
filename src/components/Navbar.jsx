import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-zinc-900/70 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Transpara<span className="text-cyan-400">Donor</span>
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-zinc-300">
          {["Home", "Projects", "Donations", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="relative group cursor-pointer transition duration-300"
            >
              {item}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/20">
          Donate
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
