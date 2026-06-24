const reasons = [
  ['01', 'Dependable Range', 'Focused product categories make it easy for clients to find practical essentials.'],
  ['02', 'Business Friendly', 'The structure supports quotation requests, institutional purchases, and simple enquiries.'],
  ['03', 'Clean Brand Presence', 'A modern single-page layout presents the company clearly without unnecessary complexity.'],
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-0 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Why Choose Us</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Simple, credible, and ready to grow.</h2>
          </div>
          <p className="text-lg leading-8 text-slate-600">
            This rebuild keeps the original static business-site idea but gives you a clean component structure, making it easier to add more pages, forms, product galleries, SEO content, or admin-managed sections later.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reasons.map(([number, title, text]) => (
            <div key={title} className="rounded-[2rem] bg-emerald-950 p-7 text-white">
              <div className="text-sm font-black tracking-[0.25em] text-emerald-300">{number}</div>
              <h3 className="mt-8 text-2xl font-black">{title}</h3>
              <p className="mt-4 leading-7 text-emerald-50/85">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
