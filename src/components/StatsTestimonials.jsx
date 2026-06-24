import { useEffect, useState } from 'react'

const testimonials = [
  {
    quote: 'Essential Anchor helped us restock Milo, Nido, milk, rice, oil, and other provisions for our shop. The service was fast, clear, and reliable.',
    author: 'Retail Shop Owner, Tema',
  },
  {
    quote: 'We requested provisions and cleaning items for our office, and the team delivered exactly what we needed. Their Ghanaian market knowledge makes procurement easier.',
    author: 'Administrative Manager, Accra',
  },
  {
    quote: 'Essential Anchor supplied our routers, switches, and CCTV cameras on time. Their guidance helped us choose the right equipment for our office setup.',
    author: 'Operations Manager, Corporate Client',
  },
  {
    quote: 'We rely on Essential Anchor for provisions, ICT accessories, and general supplies. Their service is responsive, professional, and cost-effective.',
    author: 'Procurement Lead, Institutional Client',
  },
]

const stats = [
  ['200+', 'Happy Clients'],
  ['1,000+', 'Products Available'],
  ['24/7', 'Support Focus'],
  ['3+', 'Years Experience'],
]

export default function StatsTestimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 3500)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="testimonials">
      <div className="bg-[#223f91] px-6 py-20 text-white">
        <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-10 text-center md:grid-cols-4">
          {stats.map(([number, label]) => (
            <div key={label}>
              <p className="text-[40px] font-bold leading-none">{number}</p>
              <p className="mt-4 text-lg text-white/85">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#f3f4f6] px-6 py-[78px] text-center">
        <h2 className="text-[38px] font-bold tracking-[-0.02em] text-[#173f96]">What Our Clients Say</h2>
        <p className="mt-4 text-[17px] text-slate-700">Hear from clients who trust us for provisions, technology, security, and essential supplies.</p>

        <div className="relative mx-auto mt-12 h-[188px] max-w-[770px] overflow-hidden">
          {testimonials.map((item, i) => (
            <div
              key={item.author}
              className={`absolute inset-0 rounded-lg bg-white p-9 shadow-xl transition-all duration-700 ${i === index ? 'translate-y-0 opacity-100' : i < index ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'}`}
            >
              <p className="text-center text-xl italic leading-8 text-slate-900">&quot;{item.quote}&quot;</p>
              <p className="mt-7 font-bold text-[#173f96]">{item.author}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-6 flex items-center justify-center gap-3">
          <span className="absolute -top-5 text-7xl font-serif leading-none text-[#173f96]/20">“</span>
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`relative h-4 w-4 rounded-full transition ${i === index ? 'bg-[#173f96]' : 'bg-slate-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
