const GoldDivider = () => (
  <div className="flex items-center gap-3 my-4">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-yellow-600" />
    <svg viewBox="0 0 16 16" fill="#c9a84c" className="w-3 h-3 rotate-45">
      <rect width="16" height="16" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-yellow-600" />
  </div>
);

function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-800/30">

      {/* Main grid */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

          {/* Connect With Us */}
          <div>
            <p className="text-yellow-500 text-xs tracking-[0.25em] font-bold uppercase mb-4">
              CONNECT WITH US
            </p>
            <GoldDivider />
            <p className="text-gray-400 text-sm mt-3">+91 940 061 3433</p>
            <p className="text-gray-400 text-sm">info@deepnetsoft.com</p>
          </div>

          {/* Logo + Socials */}
          <div className="flex flex-col items-center justify-center">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-3">
              <polygon points="20,2 38,12 38,28 20,38 2,28 2,12" fill="none" stroke="#c9a84c" strokeWidth="2" />
              <polygon points="20,8 32,15 32,25 20,32 8,25 8,15" fill="#c9a84c" opacity="0.3" />
              <text x="20" y="25" textAnchor="middle" fill="#c9a84c" fontSize="14" fontWeight="bold">D</text>
            </svg>
            <p className="text-white font-light tracking-widest text-lg">
              DEEP <span className="font-black">NET</span> SOFT
            </p>
            <div className="flex gap-4 mt-4">
              {["f", "in", "tw", "yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-7 h-7 border border-gray-700 flex items-center justify-center text-gray-500 hover:border-yellow-600 hover:text-yellow-500 transition-colors text-xs"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Find Us */}
          <div>
            <p className="text-yellow-500 text-xs tracking-[0.25em] font-bold uppercase mb-4">
              FIND US
            </p>
            <GoldDivider />
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              First floor, Geo Infopark,<br />
              Infopark EXPY, Kakkanad
            </p>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-900 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 max-w-5xl mx-auto">
        <p className="text-gray-600 text-xs">© 2026 Deepnetsoft Solutions. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="text-gray-600 hover:text-gray-400 text-xs">Terms & Conditions</a>
          <a href="#" className="text-gray-600 hover:text-gray-400 text-xs">Privacy Policy</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer