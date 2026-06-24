export default function Hero() {
  return (
    <section id="home" className="hero-parallax relative flex min-h-[620px] items-center justify-center overflow-hidden text-center text-white">
      <div className="absolute inset-0 bg-[#102f78]/72" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1f52]/80 via-[#173f96]/45 to-[#2457d6]/30" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-4">
        <p className="mb-4 inline-flex rounded-full bg-white/15 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur">Ghanaian Provisions • Network Equipment • CCTV • Essential Supplies</p>
        <h1 className="text-5xl font-bold leading-tight tracking-[-0.03em] sm:text-6xl lg:text-[72px]">Essential Anchor Ltd</h1>
        <p className="mx-auto mt-5 max-w-4xl text-xl font-medium leading-8 sm:text-[24px]">
          Your reliable Ghana-based partner for food provisions, Milo, Nido, milk products, networking switches, routers, UniFi access points, Hikvision CCTV, CAT6 cables, hospital supplies, cleaning products, plastics, and natural products.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a className="rounded-full bg-white px-8 py-4 text-base font-bold text-[#173f96] shadow-sm transition hover:-translate-y-0.5" href="#products">
            Explore Our Products
          </a>
          <a className="rounded-full border-2 border-white px-9 py-[14px] text-base font-bold text-white transition hover:bg-white hover:text-[#173f96]" href="#contact">
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  )
}
