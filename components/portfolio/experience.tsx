import { Section } from "./section"
import { profile } from "@/lib/portfolio-data"

export function Experience() {
  const list = 'experience' in profile && Array.isArray(profile.experience) ? (profile.experience as any[]) : []

  if (list.length === 0) return null

  return (
    <Section id="experience" title="Experience">
      <div className="relative border-l border-border pl-6 ml-2 space-y-8 mt-4">
        {list.map((exp, i) => (
          <div key={i} className="relative space-y-2">
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary ring-4 ring-primary/10" />
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="font-semibold text-lg text-foreground tracking-tight">{exp.title}</p>
              {exp.period ? (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border w-fit">
                  {exp.period}
                </span>
              ) : null}
            </div>

            <p className="text-sm font-medium text-primary">
              {exp.company ? `${exp.company} — ` : ""}{exp.location}
            </p>

            {exp.highlights?.length ? (
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-none p-0">
                {exp.highlights.map((h: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-primary mt-1.5 select-none text-[6px]">■</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  )
}
