export default function Footer() {
  return (
    <footer id="footer" className="mt-auto border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-extrabold text-xs">
                S
              </div>
              <span className="text-base font-bold">
                <span className="text-white">Smart</span>
                <span className="gradient-text">Text</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              A smart text processing platform to clean, format, and enhance your text for productivity and AI usage.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Tools</h4>
            <ul className="space-y-2.5">
              {['Text Cleaner', 'Formatter', 'Compare Mode', 'History'].map(item => (
                <li key={item}>
                  <span className="text-slate-500 text-sm hover:text-indigo-400 transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">About</h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              Built with React, Tailwind CSS, and modern web technologies. Designed for maximum productivity.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <span className="stat-pill text-xs text-indigo-400">React</span>
              <span className="stat-pill text-xs text-cyan-400">Vite</span>
              <span className="stat-pill text-xs text-purple-400">Tailwind</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} SmartText AI. All rights reserved.</span>
          <span>Made by Rithish R | Built with ⚡ and ❤️</span>
        </div>
      </div>
    </footer>
  );
}
