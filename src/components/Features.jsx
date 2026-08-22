import ScrollReveal from './ScrollReveal'

const features = [
  {
    emoji: '⚡',
    title: 'Real-time Sync',
    description: 'Every change syncs instantly. Both sides always see the latest updates the moment they happen.',
    accent: 'bg-amber-50 border-amber-100',
  },
  {
    emoji: '👥',
    title: 'Friend System',
    description: 'Connect with friends using unique 8-digit codes. Simple, private, and secure.',
    accent: 'bg-blue-50 border-blue-100',
  },
  {
    emoji: '🧮',
    title: 'Built-in Calculator',
    description: 'Quick calculations right where you need them. No app-switching required.',
    accent: 'bg-indigo-50 border-indigo-100',
  },
  {
    emoji: '✅',
    title: 'Mutual Approvals',
    description: 'Shared items need both sides to agree. Everything stays fair and transparent.',
    accent: 'bg-green-50 border-green-100',
  },
  {
    emoji: '📋',
    title: 'Quick Copy',
    description: 'Long-press to copy items between friends. Save time on repeated entries.',
    accent: 'bg-purple-50 border-purple-100',
  },
  {
    emoji: '🔐',
    title: 'Secure by Design',
    description: 'Your financial data stays encrypted and protected with modern security standards.',
    accent: 'bg-rose-50 border-rose-100',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">Features</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Everything you need to track together
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Built with simplicity in mind — powerful enough for every shared expense, simple enough for everyday use.
          </p>
        </ScrollReveal>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 80}>
              <div className="group bg-white rounded-2xl border border-slate-200/80 p-7 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300">
                {/* Emoji icon */}
                <div className={`w-12 h-12 rounded-xl ${feature.accent} border flex items-center justify-center text-xl mb-5`}>
                  {feature.emoji}
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
