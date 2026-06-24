const featuredItems = [
  {
    name: 'Hikvision 24-Port Smart Managed PoE Switch',
    image: '/assets/hikvision-24-port-poe-switch.jpg',
    details: 'Suitable for CCTV, office LANs, access control, and multi-camera deployments.',
  },
  {
    name: 'Hikvision 16-Port PoE + 2 Uplink Switch',
    image: '/assets/hikvision-16-port-poe-switch.jpg',
    details: 'Gigabit PoE switch option for small and medium CCTV/network installations.',
  },
  {
    name: 'D-Link DGS-F1210-26PS-E Smart Managed Switch',
    image: '/assets/dlink-24-port-detail.jpg',
    details: '24 PoE ports, 2 SFP uplinks, 400W PoE budget, web/CLI management, and surge protection.',
  },
  {
    name: 'D-Link 48-Port PoE Gigabit Smart Managed Switch',
    image: '/assets/dlink-48-port-switch.jpg',
    details: 'Enterprise-ready switching option for larger offices, schools, hotels, and surveillance networks.',
  },
  {
    name: 'UniFi U7 Long-Range Access Point',
    image: '/assets/unifi-u7-long-range.jpg',
    details: 'Long-range wireless coverage for offices, hostels, schools, and managed Wi-Fi deployments.',
  },
  {
    name: 'UniFi Switch Pro 24 PoE',
    image: '/assets/unifi-switch-pro-24-poe.jpg',
    details: 'Professional PoE switching for UniFi networks, cameras, access points, and structured sites.',
  },
  {
    name: 'Hikvision Smart Hybrid Light Cameras',
    image: '/assets/hikvision-cameras-stock.jpg',
    details: 'Dome and bullet camera options for homes, shops, offices, warehouses, schools, and compounds.',
  },
  {
    name: 'D-Link CAT6 UTP Cable 305m',
    image: '/assets/dlink-cat6-cable-305m.jpg',
    details: 'Structured cabling roll for CCTV, LAN, Wi-Fi, PBX, and building network installations.',
  },
]

export default function FeaturedStock() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-[1248px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2457d6]">Real product photos</p>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[#173f96]">Featured ICT, Network & CCTV Stock</h2>
          </div>
          <p className="max-w-xl text-[17px] leading-7 text-slate-700">
            These are sample items from available or sourceable stock. Customers can request exact models, quantities, installation materials, and delivery quotations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item) => (
            <article key={item.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={item.image} alt={item.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-bold leading-snug text-[#173f96]">{item.name}</h3>
                <p className="mt-3 text-[15px] leading-6 text-slate-700">{item.details}</p>
                <a href="#contact" className="mt-4 inline-flex rounded-full bg-[#173f96] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#2457d6]">Ask for price</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
