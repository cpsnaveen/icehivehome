import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import LeaderProfile from "@/components/management/leader-profile"
import { leaders } from "@/components/management/data"

export const metadata: Metadata = {
  title: "Management — Leadership Team | Ice Hive Home",
  description:
    "Meet the leadership team of Ice Hive Home: Paripoorani Radhakrishnan (CEO), Vishwanath Sampath (COO) and Sayana Rajendran (Director of Operations).",
}

export default function ManagementPage() {
  return (
    <div className="min-h-screen bg-paper font-body antialiased">
      <Navbar />
      <main className="overflow-x-clip">
        <header className="ih-grid-lines bg-navy text-paper">
          <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 pt-20 pb-16 md:pt-28">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <div className="flex flex-col gap-6">
                <span className="ih-eyebrow ih-rise text-paper/70">Management</span>
                <h1
                  className="ih-rise font-display text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl"
                  style={{ "--d": 1 } as React.CSSProperties}
                >
                  The people who run <span className="text-hive">Ice Hive Home.</span>
                </h1>
              </div>
              <p
                className="ih-rise max-w-xl text-pretty text-lg leading-relaxed text-paper/65"
                style={{ "--d": 2 } as React.CSSProperties}
              >
                Our leadership combines experience across operations, procurement, healthcare management and
                consulting in the UAE and India — disciplines that demand precision, compliance and care. We bring
                the same rigour to every smart home we deliver.
              </p>
            </div>

            <nav aria-label="Leadership team">
              <ul className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-3">
                {leaders.map((l, i) => (
                  <li key={l.id} className="ih-rise" style={{ "--d": 3 + i } as React.CSSProperties}>
                    <a
                      href={`#${l.id}`}
                      className="group flex h-full items-center gap-4 bg-navy p-4 transition-colors hover:bg-navy-deep"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={l.image || "/placeholder.svg"}
                        alt=""
                        className="size-14 shrink-0 rounded-full object-cover ring-1 ring-paper/20"
                        style={{ objectPosition: l.imagePosition }}
                      />
                      <span className="flex flex-col">
                        <span className="font-display font-semibold text-paper group-hover:text-hive">{l.name}</span>{" "}
                        <span className="text-sm text-paper/60">{l.role}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 text-ink">
          {leaders.map((leader, i) => (
            <LeaderProfile key={leader.id} leader={leader} reverse={i % 2 === 1} />
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
