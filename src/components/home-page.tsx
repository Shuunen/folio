import { cvFiles, labels } from '../site/content.ts'
import { buildHome } from '../site/home.ts'
import type { Language } from '../site/language.ts'
import { Contact } from './contact.tsx'
import { EducationSection } from './education-section.tsx'
import { Figures } from './figures.tsx'
import { Hero } from './hero.tsx'
import { LogoStrip } from './logo-strip.tsx'
import { ProjectsSection } from './projects-section.tsx'
import { SkillsSection } from './skills-section.tsx'
import { WorkSection } from './work-section.tsx'

/**
 * Show the home page: the hero, the companies, the key figures, the jobs, the side projects, the skills, the education and the contact area.
 * @param props - the language of the page and the date the site is built
 * @param props.lang - the language of the page
 * @param props.today - the date the site is built
 * @returns the page
 */
export function HomePage({ lang, today }: { lang: Language; today: Date }) {
  const text = labels[lang]
  const home = buildHome(lang, today)
  return (
    <div data-component="HomePage">
      <Hero
        at={text.at}
        city={text.city}
        company={home.company}
        cvPdf={cvFiles[lang].pdf}
        cvPdfLabel={text.cvPdf}
        flagLabel={home.flagLabel}
        getInTouch={text.getInTouchButton}
        is={text.is}
        name={home.name}
        role={text.role}
        specialty={text.specialty}
        tagline={text.tagline}
      />
      <LogoStrip label={text.workedWith} logos={home.logos} />
      <Figures figures={home.figures} />
      <WorkSection count={home.workCount} items={home.work} lang={lang} others={home.otherWork} />
      <ProjectsSection count={home.projectCount} items={home.projects} lang={lang} />
      <SkillsSection groups={home.skills} lang={lang} />
      <EducationSection items={home.education} lang={lang} />
      <Contact links={home.contactLinks} terminal={home.terminal} terminalLabel={text.terminalLabel} title={text.getInTouch} />
    </div>
  )
}
