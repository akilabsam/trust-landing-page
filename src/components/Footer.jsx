import ScrollReveal from './ScrollReveal'

export default function Footer() {
  return (
    <>
      {/* CTA section */}
      <section id="download" className="py-24 lg:py-32 bg-slate-50/70 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40 px-8 py-16 sm:px-16">
              <span className="text-5xl mb-6 block">🤝</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                Ready to simplify shared expenses?
              </h2>
              <p className="text-lg text-slate-500 mb-8 max-w-lg mx-auto leading-relaxed">
                Download Trust today and never worry about who owes whom again. It's free, fast, and built for friends.
              </p>
              <a
                href="https://drive.google.com/drive/folders/1Bb3J8E4iasxpaT1sZjutUPDVaOO7h1Zv?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold text-lg rounded-full hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5"
              >
                Download Trust
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <img src="/splash-icon.png" alt="Trust" className="h-8 w-8 object-contain brightness-200" />
                <span className="font-heading text-xl font-extrabold tracking-tight">trust</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                The easiest way to track shared expenses with friends. Built with trust in mind.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Product</h4>
              <ul className="space-y-3">
                {['Features', 'How It Works', 'Security', 'Download'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Company</h4>
              <ul className="space-y-3">
                {['About', 'Privacy Policy', 'Terms of Service', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Connect</h4>
              <ul className="space-y-3">
                {['GitHub', 'Twitter', 'Instagram'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider + copyright */}
          <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} Trust. All rights reserved.</p>
            <p className="text-sm text-slate-500">Made with 💙 for friends everywhere</p>
          </div>
        </div>
      </footer>
    </>
  )
}
