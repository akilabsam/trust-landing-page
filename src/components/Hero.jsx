import ScrollReveal from './ScrollReveal'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large blue gradient orb */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-blue-100/60 rounded-full blur-3xl translate-x-1/4 animate-pulse-glow" />
        {/* Small indigo orb */}
        <div className="absolute bottom-1/3 left-10 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #2563eb 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Copy */}
          <div className="text-center lg:text-left">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-6">
                <span className="text-sm">💰</span>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Shared Budget Tracking</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Split Expenses,{' '}
                <span className="text-blue-600">Keep Friendships.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mt-6 text-lg text-slate-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Trust makes it effortless to track shared expenses with friends — no awkward
                conversations, no forgotten debts. See who owes whom in real-time.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://drive.google.com/drive/folders/1Bb3J8E4iasxpaT1sZjutUPDVaOO7h1Zv?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5"
                >
                  Download Now
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-slate-200 text-slate-700 font-semibold rounded-full hover:border-blue-200 hover:text-blue-600 transition-all duration-200"
                >
                  See How It Works
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {['bg-blue-500', 'bg-indigo-500', 'bg-green-500', 'bg-amber-500'].map((bg, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-white flex items-center justify-center text-xs text-white font-bold`}>
                      {['K', 'N', 'A', 'D'][i]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500">
                  Trusted by <span className="font-semibold text-slate-700">friends everywhere</span>
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Phone mockup */}
          <ScrollReveal delay={200} className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Floating stat card — top left */}
              <div className="absolute -left-8 top-12 z-10 bg-white rounded-2xl shadow-xl shadow-slate-200/60 px-5 py-4 animate-float hidden sm:block">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Friends</p>
                <p className="text-2xl font-heading font-extrabold text-blue-600 mt-0.5">3</p>
                <p className="text-xs text-slate-400 mt-0.5">Connected</p>
              </div>

              {/* Floating stat card — bottom right */}
              <div className="absolute -right-6 bottom-24 z-10 bg-white rounded-2xl shadow-xl shadow-slate-200/60 px-5 py-4 animate-float-delay hidden sm:block">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Tracked</p>
                <p className="text-2xl font-heading font-extrabold text-green-600 mt-0.5">Rs. 12,450</p>
                <p className="text-xs text-slate-400 mt-0.5">This month</p>
              </div>

              {/* Phone frame */}
              <div className="relative w-[280px] sm:w-[300px]">
                <div className="rounded-[44px] border-[6px] border-slate-800 bg-slate-900 p-1.5 shadow-2xl shadow-slate-400/30">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-800 rounded-b-2xl z-10" />

                  {/* Screen */}
                  <div className="rounded-[36px] bg-slate-50 overflow-hidden">
                    {/* App bar */}
                    <div className="bg-slate-800 px-5 pt-8 pb-3 flex items-center justify-between">
                      <span className="text-white font-heading font-extrabold text-base tracking-tight">🤝 trust</span>
                      <div className="flex gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center">
                          <span className="text-white text-xs">🔍</span>
                        </div>
                      </div>
                    </div>

                    {/* Balance card */}
                    <div className="mx-3 mt-3">
                      <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-4 text-white shadow-lg">
                        <p className="text-[10px] text-slate-300 uppercase tracking-wider font-medium">Total Balance</p>
                        <p className="text-[28px] font-heading font-extrabold tracking-tight leading-none mt-1">Rs. 12,450</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          <p className="text-[10px] text-blue-300">3 friends connected</p>
                        </div>
                      </div>
                    </div>

                    {/* User cards */}
                    <div className="px-3 pt-3 pb-6 space-y-2">
                      {[
                        { name: 'Kasun', amount: 'Rs. 2,500', color: 'text-red-500', bg: 'bg-red-50', label: 'You Give' },
                        { name: 'Nethmi', amount: 'Rs. 1,200', color: 'text-green-500', bg: 'bg-green-50', label: 'They Give' },
                        { name: 'Ashan', amount: 'Settled', color: 'text-slate-400', bg: 'bg-slate-100', label: 'Even' },
                      ].map((user, i) => (
                        <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full ${user.bg} flex items-center justify-center text-xs font-bold text-slate-600`}>
                              {user.name[0]}
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-800">{user.name}</p>
                              <p className="text-[10px] text-slate-400">{user.label}</p>
                            </div>
                          </div>
                          <span className={`text-xs font-bold ${user.color}`}>{user.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
