import { useRef } from 'react'

const products = [
  {
    title: 'Hikvision PoE Switches',
    image: '/assets/hikvision-24-port-poe-switch.jpg',
    description: 'Smart managed and unmanaged Hikvision PoE switches for CCTV, office networks, schools, hotels, shops, and warehouse installations. Available options include 16-port and 24-port PoE models.',
  },
  {
    title: 'D-Link Managed Switches',
    image: '/assets/dlink-dgs-f1210-26ps-box.jpg',
    description: 'D-Link gigabit smart managed PoE switches including 24-port and 48-port options with SFP uplinks, web management, surge protection, and high PoE power budgets for professional deployments.',
  },
  {
    title: 'UniFi Access Points',
    image: '/assets/unifi-u7-long-range.jpg',
    description: 'UniFi wireless access points including long-range and ceiling-mount options for offices, schools, churches, hostels, restaurants, events, and hotspot projects across Ghana.',
  },
  {
    title: 'CCTV Cameras & Security',
    image: '/assets/hikvision-cameras-stock.jpg',
    description: 'Hikvision dome cameras, bullet cameras, smart hybrid light cameras, NVR/DVR accessories, surveillance storage, power supplies, and security installation materials.',
  },
  {
    title: 'CAT6 Network Cables',
    image: '/assets/dlink-cat6-cable-305m.jpg',
    description: 'D-Link and Hikvision CAT6 UTP cable boxes, 305m rolls, structured cabling materials, RJ45 connectors, patch cords, testers, trunking, and cable-management supplies.',
  },
  {
    title: 'Trunking & Installation Materials',
    image: '/assets/marshall-trunking.jpg',
    description: 'Marshall Tufflex trunking, conduit, mounting accessories, cable routing materials, brackets, network cabinets, patch panels, and consumables for clean installations.',
  },
  {
    title: 'Food Provisions',
    image: '/assets/milo.jpg',
    description: 'Everyday Ghanaian provisions including Milo, Nido, powdered milk, evaporated milk, sugar, tea, cocoa drinks, cereals, biscuits, canned foods, and fast-moving grocery items.',
  },
  {
    title: 'Hospital Supplies',
    image: '/assets/product-hospital.png',
    description: 'A wide range of medical essentials, protective gear, basic clinical supplies, and facility support products tailored for hospitals, clinics, and healthcare providers.',
  },
  {
    title: 'Cleaning Supplies',
    image: '/assets/product-cleaning.png',
    description: 'Cleaning products, detergents, disinfectants, sanitizers, mops, gloves, buckets, and hygiene products for homes, offices, schools, churches, shops, and facilities.',
  },
  {
    title: 'Plastic & Natural Products',
    image: '/assets/product-natural.png',
    description: 'Plastic products, storage containers, packaging items, premium shea butter, and selected Ghanaian natural products for personal and commercial use.',
  },
]

export default function Products() {
  const rail = useRef(null)

  const scroll = (dir) => {
    rail.current?.scrollBy({ left: dir * 330, behavior: 'smooth' })
  }

  return (
    <section id="products" className="bg-[#f7f8fa] px-6 py-16">
      <div className="mx-auto max-w-[1248px]">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2457d6]">Available stock and sourcing categories</p>
          <h2 className="mt-3 text-[38px] font-bold tracking-[-0.03em] text-[#173f96]">Our Product Categories</h2>
          <p className="mx-auto mt-4 max-w-3xl text-[17px] leading-6 text-slate-700">
            We supply ICT and security equipment, Ghanaian food provisions, hospital consumables, cleaning supplies, plastics, and natural products for retail, institutional, and project needs.
          </p>
        </div>

        <div className="relative mt-14">
          <button className="carousel-btn left-2" aria-label="Previous products" onClick={() => scroll(-1)}>‹</button>
          <div ref={rail} className="carousel-rail no-scrollbar flex snap-x gap-5 overflow-x-auto scroll-smooth pb-3">
            {products.map((product) => (
              <article key={product.title} className="min-w-[298px] snap-start overflow-hidden rounded-lg bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                <img src={product.image} alt={product.title} className="h-48 w-full object-cover" />
                <div className="p-6 pt-5">
                  <h3 className="text-[22px] font-bold text-[#173f96]">{product.title}</h3>
                  <p className="mt-3 min-h-[150px] text-base leading-[1.35] text-slate-700">{product.description}</p>
                  <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-[16px] font-bold text-[#173f96] underline underline-offset-2">
                    Request Quote <span className="text-2xl leading-none">›</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <button className="carousel-btn right-2" aria-label="Next products" onClick={() => scroll(1)}>›</button>
        </div>
      </div>
    </section>
  )
}
