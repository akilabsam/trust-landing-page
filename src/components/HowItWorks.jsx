import ScrollReveal from './ScrollReveal'

const steps = [
  {
    number: '01',
    emoji: '📱',
    title: 'Create Account',
    description: 'Sign up in seconds with your email. Set up your profile and get your unique 8-digit friend code.',
  },
  {
    number: '02',
    emoji: '🤝',
    title: 'Add Friends',
    description: 'Share your code or search for friends by their ID. Accept requests and you\'re connected.',
  },
  {
    number: '03',
    emoji: '📊',
    title: 'Track Together',
    description: 'Record shared expenses in real-time. See balances update instantly across all devices.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">How It Works</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Get started in three simple steps
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            From signup to tracking — it takes less than a minute.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[16.67%] right-[16.67%] h-0.5">
            <div className="step-connector w-full h-full rounded-full opacity-20" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className="relative text-center group">
                  {/* Step number circle */}
                  <div className="relative mx-auto w-[120px] h-[120px] mb-8">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full bg-blue-50 border-2 border-blue-100 group-hover:border-blue-200 group-hover:bg-blue-100/60 transition-colors duration-300" />
                    {/* Inner circle */}
                    <div className="absolute inset-4 rounded-full bg-white shadow-md flex flex-col items-center justify-center">
                      <span className="text-2xl mb-0.5">{step.emoji}</span>
                      <span className="font-heading text-xs font-bold text-blue-600">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
