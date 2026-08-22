import ScrollReveal from './ScrollReveal'

const pillars = [
  {
    emoji: '🔄',
    title: 'Real-time Transparency',
    description: 'Every transaction syncs instantly to all connected users. No hidden entries, no surprises.',
  },
  {
    emoji: '🤝',
    title: 'Mutual Approval',
    description: 'Shared items require both parties to approve. Nothing gets added without your knowledge.',
  },
  {
    emoji: '🛡️',
    title: 'Encrypted & Secure',
    description: 'Powered by Supabase with enterprise-grade security. Your financial data is always protected.',
  },
]

export default function TrustSecurity() {
  return (
    <section id="security" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">Security</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Built on trust
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Just like the name says — designed to keep friendships strong with complete transparency and security.
          </p>
        </ScrollReveal>

        {/* Trust pillars */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 120}>
              <div className="text-center group">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl group-hover:bg-blue-100 group-hover:scale-105 transition-all duration-300">
                  {pillar.emoji}
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900 mb-3">{pillar.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">{pillar.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Trust badge */}
        <ScrollReveal delay={400} className="mt-16 flex justify-center">
          <div className="flex items-center gap-4 px-6 py-3 bg-slate-50 rounded-full border border-slate-200">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Trusted</span> by friends managing shared expenses daily
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
