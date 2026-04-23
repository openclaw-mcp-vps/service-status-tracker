export default function Home() {
  const faqs = [
    {
      q: 'Which cloud providers are monitored?',
      a: 'AWS, Google Cloud, Azure, Cloudflare, GitHub, and more — all polled every minute.'
    },
    {
      q: 'How do alerts work?',
      a: 'We send instant notifications via webhook, Slack, or email the moment an outage is detected.'
    },
    {
      q: 'Is historical data available?',
      a: 'Yes. Full incident history with uptime percentages is stored and accessible from your dashboard.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Real-time Cloud Monitoring
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Know About Cloud Outages<br />Before Your Users Do
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Service Status Tracker monitors AWS, GCP, Azure and dozens of other services every minute — alerting your team the instant something goes down.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Monitoring — $12/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[['50+', 'Services Tracked'], ['< 1 min', 'Alert Latency'], ['99.9%', 'Uptime SLA']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Monitor 50+ cloud services',
              'Minute-by-minute polling',
              'Slack, email & webhook alerts',
              'Full incident history',
              'Uptime reports & analytics',
              'Up to 5 team members'
            ].map(item => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
