import { ArrowUpRight, GraduationCap, Languages } from "lucide-react"
import type { Leader } from "./data"

export default function LeaderProfile({ leader, reverse }: { leader: Leader; reverse?: boolean }) {
  return (
    <article
      id={leader.id}
      aria-labelledby={`${leader.id}-name`}
      className="scroll-mt-24 border-t border-ink/10 py-20 first:border-t-0 md:py-28"
    >
      <div
        className={`grid gap-12 lg:gap-20 ${reverse ? "lg:grid-cols-[1fr_22rem]" : "lg:grid-cols-[22rem_1fr]"}`}
      >
        <aside className={`flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start ${reverse ? "lg:order-2" : ""}`}>
          <div className="aspect-[4/5] overflow-hidden rounded-sm bg-navy/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={leader.image || "/placeholder.svg"}
              alt={leader.imageAlt}
              className="h-full w-full object-cover"
              style={{ objectPosition: leader.imagePosition }}
            />
          </div>
          <div className="border-l-2 border-hive pl-4">
            <h2 id={`${leader.id}-name`} className="font-display text-2xl font-bold tracking-tight text-navy">
              {leader.name}
            </h2>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-ink/60">{leader.role}</p>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-ink/75">
            {leader.focus.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-hive" />
                {f}
              </li>
            ))}
          </ul>
          {leader.linkedin && (
            <a
              href={leader.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline"
            >
              LinkedIn profile <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </aside>

        <div className="flex flex-col gap-14">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-ink/80">
            {leader.summary.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty">
                {p}
              </p>
            ))}
          </div>

          <section aria-labelledby={`${leader.id}-exp`}>
            <h3 id={`${leader.id}-exp`} className="ih-eyebrow text-ink/60">
              Industry Experience
            </h3>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-2">
              {leader.experience.map((e) => (
                <li key={e.field} className="flex flex-col gap-2 bg-paper p-6 sm:odd:last:col-span-2">
                  <p className="font-display text-lg font-semibold text-navy">{e.field}</p>
                  <p className="leading-relaxed text-ink/75 text-pretty">{e.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={`${leader.id}-contrib`}>
            <h3 id={`${leader.id}-contrib`} className="ih-eyebrow text-ink/60">
              Contribution to Ice Hive Home
            </h3>
            <ul className="mt-6 flex flex-col">
              {leader.contribution.map((c) => (
                <li key={c} className="flex gap-4 border-t border-ink/10 py-4 leading-relaxed text-ink/80">
                  <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-hive" />
                  <span className="text-pretty">{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={`${leader.id}-skills`}>
            <h3 id={`${leader.id}-skills`} className="ih-eyebrow text-ink/60">
              Areas of Expertise
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {leader.expertise.map((s) => (
                <li key={s} className="rounded-sm border border-navy/15 bg-paper px-3 py-1.5 text-sm text-navy">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-8 border-t border-ink/10 pt-8 sm:grid-cols-2">
            <div className="flex gap-4">
              <GraduationCap className="size-5 shrink-0 text-navy" aria-hidden="true" />
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/60">Education</h3>
                <ul className="flex flex-col gap-3">
                  {leader.education.map((ed) => (
                    <li key={ed.degree}>
                      <p className="font-semibold text-navy">{ed.degree}</p>
                      <p className="text-sm text-ink/60">{ed.school}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <Languages className="size-5 shrink-0 text-navy" aria-hidden="true" />
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/60">Languages</h3>
                <p className="text-navy">{leader.languages.join(" · ")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
