import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🧹',
    title: 'Text Cleaner',
    description: 'Remove unwanted paragraphs, hidden characters, and blocked content automatically.',
    link: '/cleaner',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: '✨',
    title: 'Formatter',
    description: 'Transform text to uppercase, lowercase, proper case, and normalize spacing.',
    link: '/formatter',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: '🔗',
    title: 'Data Extractor',
    description: 'Instantly pull emails, links, hashtags, and numbers from messy text dumps.',
    link: '/extractor',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: '🔍',
    title: 'Compare Mode',
    description: 'Side-by-side comparison of original vs. cleaned text with visual diff.',
    link: '/compare',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: '📋',
    title: 'History',
    description: 'Track and revisit all your previously cleaned texts with one click.',
    link: '/history',
    gradient: 'from-amber-500 to-orange-500',
  },
];

const stats = [
  { value: '10+', label: 'Blocked Keywords' },
  { value: '< 1s', label: 'Processing Time' },
  { value: '100%', label: 'Client-Side' },
  { value: '∞', label: 'Free Uses' },
];

export default function Home() {
  return (
    <div className="space-y-20 animate-fade-in">
      {/* Hero Section */}
      <section className="relative text-center py-16 sm:py-24" id="hero">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6 animate-slide-up">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Smart Text Processing Platform
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '100ms' }}>
            <span className="text-white">Clean. Format.</span>
            <br />
            <span className="gradient-text">Enhance.</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '200ms' }}>
            Remove unwanted content, hidden characters, and formatting issues from your text.
            Built for students, writers, and productivity enthusiasts.
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-slide-up" style={{ animationDelay: '300ms' }}>
            <Link to="/cleaner" className="btn-primary text-base px-8 py-3">
              <span>🚀</span>
              <span>Get Started</span>
            </Link>
            <Link to="/about" className="btn-secondary text-base px-8 py-3">
              <span>Learn More</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4" id="stats">
        <div className="glass p-6 sm:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold gradient-text">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-5xl mx-auto px-4" id="features">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Powerful{' '}
            <span className="gradient-text">Tools</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Everything you need to process, clean, and enhance your text in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.link}
              id={`feature-${feature.title.toLowerCase().replace(/\s/g, '-')}`}
              className="glass p-6 group hover:bg-white/[0.07] transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 text-xs text-indigo-400 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Try it now <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-4xl mx-auto px-4" id="how-it-works">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            How it{' '}
            <span className="gradient-text">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Paste', desc: 'Copy and paste your text into the input area.', icon: '📝' },
            { step: '02', title: 'Process', desc: 'Choose a tool and let SmartText do the work.', icon: '⚙️' },
            { step: '03', title: 'Export', desc: 'Copy or download your polished, clean text.', icon: '📤' },
          ].map((item, i) => (
            <div key={i} className="glass p-6 text-center group hover:bg-white/[0.06] transition-all">
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="text-xs font-bold text-indigo-400 mb-2 uppercase tracking-widest">Step {item.step}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 text-center" id="cta">
        <div className="glass-strong p-10 sm:p-14 animate-pulse-glow">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Ready to clean your text?
          </h2>
          <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
            No sign-up required. No data stored on servers. Everything runs in your browser.
          </p>
          <Link to="/cleaner" className="btn-primary text-base px-10 py-3.5">
            <span>⚡</span>
            <span>Start Cleaning</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
