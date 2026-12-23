import type { Resume } from './content.ts'

/** the profile of the resume where the code of the side projects lives */
const codeNetwork = 'GitHub'

/**
 * Find where the code of the side projects lives, read from the profiles of the resume.
 * @param resume - the resume to read the profiles from
 * @returns the name of the place, like GitHub, and the address of my account there
 */
export function codeHost(resume: Resume) {
  const profile = resume.basics.profiles?.find(entry => entry.network === codeNetwork)
  if (profile === undefined) throw new Error(`code host: the resume has no ${codeNetwork} profile`)
  return { name: profile.network, url: profile.url }
}
