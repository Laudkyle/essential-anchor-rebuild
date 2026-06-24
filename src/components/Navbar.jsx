const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex h-[72px] max-w-[1248px] items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2" aria-label="Essential Anchor home">
          <span className="relative inline-flex h-8 w-10 items-center justify-center">
            <img src="/assets/logo.png" alt="Essential Anchor Ltd. logo" className="h-8 w-10 object-contain" />
          </span>
          <span className="text-[25px] font-bold tracking-[-0.04em] text-[#173f96]">Essential Anchor Ltd</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[16px] font-medium text-slate-900 transition hover:text-[#173f96]">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
