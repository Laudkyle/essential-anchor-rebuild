export default function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-[72px]">
      <div className="mx-auto grid max-w-[1248px] gap-14 lg:grid-cols-[1fr_0.98fr]">
        <div>
          <h2 className="text-[38px] font-bold tracking-[-0.03em] text-[#173f96]">Get In Touch</h2>
          <p className="mt-7 max-w-xl text-[17px] leading-7 text-slate-800">
            Need food provisions, Milo, Nido, milk, rice, oil, canned foods, networking equipment, CCTV cameras, ICT accessories, or general supplies? Send your request and our team will help you select the right products.
          </p>

          <div className="mt-9 space-y-8 text-[17px] leading-6 text-slate-800">
            <div>
              <h3 className="mb-3 text-xl font-bold text-[#173f96]">Our Office</h3>
              <p>Hse 3C Barry Village Comm. 22<br />Tema, Ghana<br />P.O.Box: CS 9083 Comm. 7 Tema - Ghana</p>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold text-[#173f96]">Contact Information</h3>
              <p>Email: info@essentialanchor.com<br />Phone: +233(0)24 929 2160</p>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold text-[#173f96]">Business Hours</h3>
              <p>Sunday - Friday: 8:00 AM - 5:00 PM</p>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold text-[#173f96]">Follow Us</h3>
              <div className="flex gap-4">
                {['f', '𝕏', '◎', 'in'].map((icon) => (
                  <a key={icon} href="#" className="grid h-10 w-10 place-items-center rounded-full bg-[#173f96] font-bold text-white">{icon}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form className="rounded-xl bg-white p-8 shadow-[0_8px_35px_rgba(15,23,42,0.08)]">
          <Field label="Your Name *" placeholder="John Doe" />
          <Field label="Your Email *" placeholder="john@example.com" type="email" />
          <Field label="Phone Number" placeholder="+233 XX XXX XXXX" />
          <label className="mb-6 block text-[17px] font-semibold text-slate-800">
            Subject *
            <select className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-base focus:border-[#173f96] focus:outline-none">
              <option>Select a subject</option>
              <option>Food Provisions</option>
              <option>Milo, Nido & Milk Products</option>
              <option>Staples, Rice, Oil & Canned Foods</option>
              <option>Networking Equipment</option>
              <option>CCTV & Security Systems</option>
              <option>ICT Devices & Accessories</option>
              <option>Cables & Installation Materials</option>
              <option>Hospital Supplies</option>
              <option>Cleaning Supplies</option>
              <option>Plastic Products</option>
              <option>Natural Products</option>
              <option>General Enquiry</option>
            </select>
          </label>
          <label className="mb-6 block text-[17px] font-semibold text-slate-800">
            Message *
            <textarea className="mt-2 h-32 w-full rounded-md border border-slate-300 px-4 py-3 text-base focus:border-[#173f96] focus:outline-none" placeholder="Tell us the product, quantity, location, preferred brand, and delivery date..." />
          </label>
          <button type="button" className="w-full rounded-md bg-[#173f96] px-5 py-4 font-bold text-white transition hover:bg-[#0f2c72]">Send Request</button>
        </form>
      </div>
    </section>
  )
}

function Field({ label, placeholder, type = 'text' }) {
  return (
    <label className="mb-6 block text-[17px] font-semibold text-slate-800">
      {label}
      <input type={type} placeholder={placeholder} className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-base focus:border-[#173f96] focus:outline-none" />
    </label>
  )
}
