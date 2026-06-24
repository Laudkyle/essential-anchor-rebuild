const quick = ['Home', 'About', 'Products', 'Testimonials', 'Contact']
const categories = ['Food Provisions', 'Milo, Nido & Milk', 'Staples & Pantry Supplies', 'Networking Equipment', 'CCTV & Security Systems', 'Cleaning Supplies']

export default function Footer() {
  return (
    <footer className="bg-[#111827] px-6 pb-8 pt-[68px] text-slate-300">
      <div className="mx-auto max-w-[1248px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.15fr]">
          <div>
            <h3 className="text-2xl font-bold text-white">Essential Anchor</h3>
            <p className="mt-5 max-w-xs text-[17px] leading-6">Your reliable Ghanaian partner for provisions, groceries, ICT, security, facility, and essential supplies across multiple industries.</p>
            <div className="mt-5 flex gap-4">
              {['f', '𝕏', '◎', 'in'].map((icon) => <a href="#" key={icon} className="font-bold text-slate-400 hover:text-white">{icon}</a>)}
            </div>
          </div>

          <FooterList title="Quick Links" items={quick} />
          <FooterList title="Product Categories" items={categories} />

          <div>
            <h3 className="text-xl font-bold text-white">Newsletter</h3>
            <p className="mt-5 text-[17px] leading-6">Subscribe for provisions, product updates, ICT supply offers, and security solution news.</p>
            <div className="mt-5 flex overflow-hidden rounded-md">
              <input className="min-w-0 flex-1 bg-[#1f2937] px-4 py-3 text-white outline-none" placeholder="Your email" />
              <button className="bg-[#2446a8] px-4 font-bold text-white">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-slate-500">
          <p>© 2026 Essential Anchor Ltd. All rights reserved.</p>
          <div className="mt-6 flex justify-center gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <ul className="mt-5 space-y-6 text-[17px]">
        {items.map((item) => (
          <li key={item}><a href="#products" className="hover:text-white">{item}</a></li>
        ))}
      </ul>
    </div>
  )
}
