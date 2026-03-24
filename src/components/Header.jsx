import { useState } from "react";

const NAV_LINKS = ["HOME", "MENU", "MAKE A RESERVATION", "CONTACT US"];

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8">
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <polygon points="20,2 38,12 38,28 20,38 2,28 2,12" fill="none" stroke="#c9a84c" strokeWidth="2" />
        <polygon points="20,8 32,15 32,25 20,32 8,25 8,15" fill="#c9a84c" opacity="0.3" />
        <text x="20" y="25" textAnchor="middle" fill="#c9a84c" fontSize="14" fontWeight="bold">D</text>
      </svg>
    </div>
    <span className="text-white font-light tracking-widest text-sm uppercase">
      DEEP<span className="font-bold">NET</span>SOFT
    </span>
  </div>
);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-black border-b border-yellow-800/40 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className={`text-xs tracking-widest font-medium transition-colors duration-200 ${
                link === "MENU"
                  ? "text-yellow-500 border-b-2 border-yellow-500 pb-0.5"
                  : "text-gray-400 hover:text-yellow-400"
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-yellow-500"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-yellow-800/30 px-6 pb-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="block py-3 text-xs tracking-widest text-gray-400 hover:text-yellow-400 border-b border-gray-800"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default  Header