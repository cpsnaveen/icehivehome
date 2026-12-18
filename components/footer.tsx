import Image from "next/image"

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "Home Automation", href: "/#services" },
      { label: "Smart Lighting", href: "/#services" },
      { label: "Security & CCTV", href: "/#services" },
      { label: "Networking", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Products", href: "/products" },
      { label: "Live Demo", href: "/#showcase" },
      { label: "Our Process", href: "/#process" },
      { label: "About", href: "/#about" },
      { label: "Founder", href: "/#founder" },
      { label: "Management", href: "/management" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "+971 52 548 1550", href: "tel:+971525481550" },
      { label: "support@icehivehome.com", href: "mailto:support@icehivehome.com" },
      { label: "WhatsApp", href: "https://wa.me/971525481550" },
      { label: "Al Nahda 2, Dubai, UAE" },
      { label: "Mon–Sat, 11 AM – 8 PM" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-deep font-body text-paper">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="/" className="flex items-center gap-3" aria-label="Ice Hive Home, back to top">
              <span className="flex size-11 items-center justify-center rounded-md bg-paper p-1">
                <Image src="/ice-hive-mark.png" alt="" width={35} height={40} className="h-9 w-auto" />
              </span>
              <span className="font-display text-lg font-extrabold uppercase tracking-tight">
                Ice Hive <span className="text-hive">Home</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">
              Smart home technology, designed around you. Better, safer, sustainable — for all.
            </p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">{c.title}</h2>
              <ul className="mt-5 flex flex-col gap-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {"href" in l ? (
                      <a href={l.href} className="text-paper/80 transition-colors hover:text-hive">
                        {l.label}
                      </a>
                    ) : (
                      <address className="not-italic text-paper/80">{l.label}</address>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-paper/10 pt-8 text-xs text-paper/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Ice Hive Home. All rights reserved.</p>
          <p>Intelligent living, worry-free.</p>
        </div>
      </div>
    </footer>
  )
}
