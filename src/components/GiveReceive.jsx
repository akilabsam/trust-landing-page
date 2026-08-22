import ScrollReveal from './ScrollReveal'

const youGiveItems = [
  { label: 'Lunch', amount: 'Rs. 350' },
  { label: 'Bus Fare', amount: 'Rs. 100' },
  { label: 'Snacks', amount: 'Rs. 75' },
]

const theyGiveItems = [
  { label: 'Groceries', amount: 'Rs. 800' },
  { label: 'Uber Ride', amount: 'Rs. 250' },
  { label: 'Movie Tickets', amount: 'Rs. 500' },
]

export default function GiveReceive() {
  return (
    <section className="py-24 lg:py-32 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">Give & Receive</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            See the full picture
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Track what you give and what you receive. Always know exactly where you stand.
          </p>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* You Give card */}
          <ScrollReveal delay={0}>
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              {/* Colored header */}
              <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4 flex items-center gap-3">
                <span className="text-xl">📤</span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">You Give</h3>
                  <p className="text-red-100 text-xs">Expenses you covered</p>
                </div>
              </div>

              {/* Items */}
              <div className="p-6 space-y-3">
                {youGiveItems.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="text-sm font-bold text-red-500">{item.amount}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 mt-2 border-t-2 border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">Total</span>
                  <span className="font-heading text-lg font-extrabold text-red-600">Rs. 525</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* They Give card */}
          <ScrollReveal delay={150}>
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              {/* Colored header */}
              <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4 flex items-center gap-3">
                <span className="text-xl">📥</span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">They Give</h3>
                  <p className="text-green-100 text-xs">Expenses they covered</p>
                </div>
              </div>

              {/* Items */}
              <div className="p-6 space-y-3">
                {theyGiveItems.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="text-sm font-bold text-green-500">{item.amount}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 mt-2 border-t-2 border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">Total</span>
                  <span className="font-heading text-lg font-extrabold text-green-600">Rs. 1,550</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Net balance */}
        <ScrollReveal delay={300} className="mt-10 flex justify-center">
          <div className="bg-white rounded-2xl border-2 border-blue-100 shadow-lg shadow-blue-100/30 px-8 py-5 text-center">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">Net Balance</p>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-blue-600">Rs. 1,025</p>
            <p className="text-sm text-slate-500 mt-1">They owe you 🎉</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
