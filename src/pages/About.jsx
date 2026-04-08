export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">About SmartText AI</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          The story behind the smart text processing platform.
        </p>
      </div>

      {/* What is it */}
      <div className="glass p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>💡</span> What is SmartText AI?
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed mb-4">
          SmartText AI is a React-based smart text processing platform that helps users clean, format,
          and enhance text by removing unnecessary content and improving readability. It integrates
          modern UI design and optional AI capabilities to improve productivity and workflow efficiency.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed">
          Whether you're a student cleaning copied assignments, a writer formatting manuscripts,
          or a professional preparing documents — SmartText AI has the tools you need.
        </p>
      </div>

      {/* Features */}
      <div className="glass p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <span>🎯</span> Key Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: '🧹', title: 'Smart Cleaning', desc: 'Removes paragraphs containing blocked keywords like "academic integrity", "coursera", and more.' },
            { icon: '👻', title: 'Hidden Character Removal', desc: 'Detects and removes zero-width spaces, invisible unicode characters, and hidden formatting.' },
            { icon: '✨', title: 'Text Formatting', desc: 'Convert to uppercase, lowercase, proper case, or normalize spacing with one click.' },
            { icon: '🔍', title: 'Visual Comparison', desc: 'Side-by-side diff view showing exactly what was removed from your text.' },
            { icon: '📋', title: 'History Tracking', desc: 'All your cleaned texts are saved locally for easy access and re-use.' },
            { icon: '🔒', title: 'Privacy First', desc: '100% client-side processing. No data is ever sent to servers.' },
          ].map((f, i) => (
            <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="text-sm font-bold text-white mb-1">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="glass p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <span>⚛️</span> Tech Stack
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            { name: 'React', color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/10' },
            { name: 'Vite', color: 'text-purple-400 border-purple-500/20 bg-purple-500/10' },
            { name: 'Tailwind CSS', color: 'text-sky-400 border-sky-500/20 bg-sky-500/10' },
            { name: 'React Router', color: 'text-red-400 border-red-500/20 bg-red-500/10' },
            { name: 'LocalStorage', color: 'text-amber-400 border-amber-500/20 bg-amber-500/10' },
            { name: 'JavaScript ES6+', color: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/10' },
          ].map((tech, i) => (
            <span
              key={i}
              className={`px-4 py-2 rounded-xl text-sm font-medium border ${tech.color} transition-transform hover:scale-105`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>

      {/* How Cleaning Works */}
      <div className="glass p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>🧠</span> How Cleaning Works
        </h2>
        <ol className="space-y-3 text-sm text-slate-400">
          <li className="flex gap-3">
            <span className="text-indigo-400 font-bold">1.</span>
            <span>Input text is split into paragraphs (separated by blank lines).</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-400 font-bold">2.</span>
            <span>Each paragraph is checked against a list of blocked keywords.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-400 font-bold">3.</span>
            <span>Paragraphs containing any blocked keyword are filtered out.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-400 font-bold">4.</span>
            <span>Hidden Unicode characters (zero-width spaces, etc.) are removed using regex patterns.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-indigo-400 font-bold">5.</span>
            <span>The cleaned result is presented with detailed statistics and comparison view.</span>
          </li>
        </ol>
      </div>

      {/* Credits */}
      <div className="glass p-6 sm:p-8 text-center">
        <div className="text-4xl mb-3">⚡</div>
        <h2 className="text-xl font-bold text-white mb-2">Open Source & Free</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          SmartText AI is completely free to use. No sign-up, no tracking, no data collection.
          Everything processes locally in your browser.
        </p>
      </div>
    </div>
  );
}
