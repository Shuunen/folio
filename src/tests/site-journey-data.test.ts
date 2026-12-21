import type { Resume } from '../site/content.ts'
import { journeySteps } from '../site/journey-data.ts'

const basics = { name: 'Ada' }

const resume: Resume = {
  basics,
  certificates: [{ issuer: 'Unow', journey: { meta: 'Training', text: 'Certified', year: 2020 }, name: 'Tutor', url: 'https://unow.fr/tutor' }],
  education: [
    {
      institution: 'IIA Laval',
      journey: [
        { id: 'master', meta: 'Work-study', text: 'Master', url: 'https://onisep.fr/master', year: 2011 },
        { id: 'bachelor', text: 'Bachelor', year: 2010 },
      ],
      url: 'https://iia.fr',
    },
    { institution: 'Montesquieu' },
  ],
  work: [
    {
      clients: [
        { journey: { meta: '4 years', page: 'niji', text: 'Sydney', year: 2015 }, name: 'Optus', url: 'https://optus.com.au' },
        { name: 'Without a line', url: 'https://acme.tld' },
      ],
      employer: { name: 'Niji', url: 'https://niji.fr' },
      journey: { text: 'Catalogue', year: 2014 },
      name: 'Amdocs Rennes',
      url: 'https://amdocs.com',
    },
    { journey: { employer: { name: 'WeSave' }, label: 'project', meta: 'Amundi', text: 'TypeScript', year: 2022 }, name: 'Amundi WeSave', url: 'https://wesave.fr' },
    { name: 'Without a line' },
  ],
}

describe(journeySteps, () => {
  const steps = journeySteps(resume)

  it('names a job line after its job, links its page and takes the employer of the job', () => {
    expect(steps.get('amdocs-rennes')).toStrictEqual({ employer: undefined, employerName: 'Niji', id: 'amdocs-rennes', label: 'client', name: 'Amdocs Rennes', page: 'amdocs-rennes', text: 'Catalogue', url: undefined, year: 2014 })
  })

  it('names a client line after its client, on the page and with the employer of its job', () => {
    expect(steps.get('optus')).toStrictEqual({
      employer: { meta: '4 years', name: 'Niji', url: 'https://niji.fr' },
      employerName: 'Niji',
      id: 'optus',
      label: 'client',
      name: 'Optus',
      page: 'niji',
      text: 'Sydney',
      url: undefined,
      year: 2015,
    })
    expect(steps.has('without-a-line')).toBe(false)
  })

  it('falls back on the job itself for the employer, and lets a line change the name, the label and the url', () => {
    expect(steps.get('amundi-wesave')).toStrictEqual({
      employer: { meta: 'Amundi', name: 'WeSave', url: 'https://wesave.fr' },
      employerName: 'WeSave',
      id: 'amundi-wesave',
      label: 'project',
      name: 'Amundi WeSave',
      page: 'amundi-wesave',
      text: 'TypeScript',
      url: undefined,
      year: 2022,
    })
  })

  it('draws the lines of a school, one or several, and of a certificate from their entry', () => {
    expect(steps.get('master')).toStrictEqual({
      employer: { meta: 'Work-study', name: 'IIA Laval', url: 'https://iia.fr' },
      employerName: 'IIA Laval',
      id: 'master',
      label: 'degree',
      name: undefined,
      page: undefined,
      text: 'Master',
      url: 'https://onisep.fr/master',
      year: 2011,
    })
    expect(steps.get('bachelor')?.employer).toBeUndefined()
    expect(steps.get('unow')).toStrictEqual({
      employer: { meta: 'Training', name: 'Unow', url: undefined },
      employerName: 'Unow',
      id: 'unow',
      label: 'certificate',
      name: 'Tutor',
      page: undefined,
      text: 'Certified',
      url: 'https://unow.fr/tutor',
      year: 2020,
    })
  })

  it('reads nothing from a resume that has no job, school or certificate', () => {
    expect(journeySteps({ basics }).size).toBe(0)
  })

  it('still reads a line of a job that has no name', () => {
    expect(journeySteps({ basics, work: [{ journey: { text: 'A', year: 2000 } }] }).get('')?.name).toBe('')
  })

  it('stops on an id written twice', () => {
    const twice = {
      basics,
      work: [
        {
          journey: [
            { id: 'a', text: 'A', year: 2000 },
            { id: 'a', text: 'B', year: 2001 },
          ],
          name: 'Acme',
        },
      ],
    }
    expect(() => journeySteps(twice)).toThrow('journey: the step a is written twice in the resume')
  })
})
