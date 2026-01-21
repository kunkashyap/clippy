import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0a0012] via-[#0e0018] to-[#120020] py-12 mt-20 border-t border-purple-500/20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
          TransparaDonor
        </h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Building trust in philanthropy through blockchain transparency.  
          Every donation. Every cause. Verified for impact.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="#"
            className="hover:text-purple-400 transition-all duration-300"
          >
            <Facebook size={22} />
          </a>
          <a
            href="#"
            className="hover:text-purple-400 transition-all duration-300"
          >
            <Instagram size={22} />
          </a>
          <a
            href="#"
            className="hover:text-purple-400 transition-all duration-300"
          >
            <Twitter size={22} />
          </a>
          <a
            href="#"
            className="hover:text-purple-400 transition-all duration-300"
          >
            <Linkedin size={22} />
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} TransparaDonor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
