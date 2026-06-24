const points = ['Food & Beverage Provisions', 'Network & CCTV Supply', 'Ghanaian Market Sourcing', 'Timely Delivery']

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-[72px]">
      <div className="mx-auto grid max-w-[1248px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <img src="/assets/product-cleaning.png" alt="cleaning stock" className="h-[205px] w-full rounded-lg object-cover shadow-xl" />
          <img src="/assets/product-natural.png" alt="Natural products stock" className="h-[205px] w-full rounded-lg object-cover shadow-xl" />
          <img src="/assets/milo.jpg" alt="Ghanaian food provisions illustration" className="h-[205px] w-full rounded-lg bg-[#f7f8fa] object-cover shadow-xl" />
          <img src="/assets/hikvision-dome-camera.jpg" alt="Hikvision CCTV camera stock" className="h-[205px] w-full rounded-lg object-cover shadow-xl" />
        </div>
        <div>
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-[#173f96]">About Essential Anchor</h2>
          <p className="mt-7 text-lg leading-7 text-slate-800">
            Essential Anchor Ltd supplies practical products for Ghanaian homes, shops, schools, offices, institutions, hospitals, facilities, and project sites. Our catalogue combines everyday provisions such as Milo, Nido, milk, beverages, rice, oil, canned foods, and household consumables with ICT, networking, CCTV, cleaning, plastic, hospital, and natural product supplies.
          </p>
          <p className="mt-7 text-lg leading-7 text-slate-800">
            We support customers who need dependable stock, fair pricing, quick delivery, and clear product options. Whether you are restocking a shop, sourcing office provisions, preparing school supplies, or upgrading a network and CCTV setup with Hikvision, D-Link, UniFi, CAT6 cable, and installation materials, our team helps you source with confidence.
          </p>
          <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {points.map((item) => (
              <div key={item} className="flex items-center gap-3 text-[17px] font-semibold text-slate-900">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#173f96] text-white">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
