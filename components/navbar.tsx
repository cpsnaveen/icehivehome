"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"

type NavLink = { label: string; href: string }

const primaryLinks: NavLink[] = [
  { label: "Solutions", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Live Demo", href: "/#showcase" },
]

const aboutLinks: NavLink[] = [
  { label: "About Ice Hive", href: "/#about" },
  { label: "Founder's Message", href: "/#founder" },
  { label: "Management", href: "/management" },
]

const contactLink: NavLink = { label: "Contact", href: "/#contact" }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 font-body text-ink backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Ice Hive Home, back to top">
          <Image src="/ice-hive-mark.png" alt="Ice Hive Home" width={40} height={40} priority className="h-10 w-auto" />
          <span className="flex flex-col whitespace-nowrap leading-none" aria-hidden="true">
            <span className="font-display text-lg font-extrabold uppercase tracking-tight text-navy">Ice Hive</span>{" "}
            <span className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink/60">Home</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 whitespace-nowrap text-sm text-ink/70 lg:flex">
          {primaryLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-navy">
                {l.label}
              </a>
            </li>
          ))}
          <li
            className="relative"
            onMouseLeave={() => setAboutOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setAboutOpen(false)
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setAboutOpen(false)
            }}
          >
            <button
              type="button"
              className="flex items-center gap-1 transition-colors hover:text-navy"
              aria-expanded={aboutOpen}
              aria-controls="about-menu"
              onClick={(e) => {
                const isKeyboard = e.detail === 0
                setAboutOpen((v) => (isKeyboard ? !v : true))
              }}
              onMouseEnter={() => setAboutOpen(true)}
            >
              About
              <ChevronDown
                className={`size-3.5 transition-transform ${aboutOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${aboutOpen ? "block" : "hidden"}`}>
              <ul
                id="about-menu"
                className="flex min-w-48 flex-col rounded-sm border border-ink/10 bg-paper py-2 shadow-lg"
              >
                {aboutLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setAboutOpen(false)}
                      className="block px-4 py-2 transition-colors hover:bg-ink/5 hover:text-navy"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          <li>
            <a href={contactLink.href} className="transition-colors hover:text-navy">
              {contactLink.label}
            </a>
          </li>
        </ul>

        <a
          href="/#contact"
          className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-navy-deep lg:inline-flex"
        >
          Start a Project <ArrowUpRight className="size-4 text-hive" />
        </a>

        <button
          type="button"
          className="text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-1 text-sm text-ink/80">
            {primaryLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block py-2 hover:text-navy" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <span className="block py-2 text-ink/80">About</span>
              <ul className="flex flex-col border-l border-ink/10 pl-4">
                {aboutLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="block py-2 hover:text-navy" onClick={() => setOpen(false)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href={contactLink.href} className="block py-2 hover:text-navy" onClick={() => setOpen(false)}>
                {contactLink.label}
              </a>
            </li>
            <li className="pt-2">
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 font-semibold text-paper"
              >
                Start a Project <ArrowUpRight className="size-4 text-hive" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
