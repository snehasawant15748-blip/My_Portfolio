import { Section } from "./section"
import { profile } from "@/lib/portfolio-data"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const hasSkills = 'skills' in profile && Array.isArray((profile as any).skills);
  const hasGroupedSkills = 'coreKnowledge' in profile || 'technicalSkills' in profile || 'keySkills' in profile;

  if (!hasSkills && !hasGroupedSkills) return null;

  return (
    <Section id="skills" title="Skills">
      {hasSkills ? (
        <ul className="flex flex-wrap gap-2">
          {(profile as any).skills.map((s: string) => (
            <li key={s}>
              <Badge variant="secondary" className="px-3 py-1">
                {s}
              </Badge>
            </li>
          ))}
        </ul>
      ) : (
        <div className="space-y-6">
          {'coreKnowledge' in profile && Array.isArray(profile.coreKnowledge) && profile.coreKnowledge.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Core Knowledge</h3>
              <ul className="flex flex-wrap gap-2">
                {profile.coreKnowledge.map((s) => (
                  <li key={s}>
                    <Badge variant="secondary" className="px-3 py-1">
                      {s}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {'technicalSkills' in profile && Array.isArray(profile.technicalSkills) && profile.technicalSkills.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Technical Skills</h3>
              <ul className="flex flex-wrap gap-2">
                {profile.technicalSkills.map((s) => (
                  <li key={s}>
                    <Badge variant="secondary" className="px-3 py-1">
                      {s}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {'keySkills' in profile && Array.isArray(profile.keySkills) && profile.keySkills.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Key Skills & Abilities</h3>
              <ul className="flex flex-wrap gap-2">
                {profile.keySkills.map((s) => (
                  <li key={s}>
                    <Badge variant="secondary" className="px-3 py-1">
                      {s}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  )
}
