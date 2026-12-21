import { codeHost } from '../site/code-host.ts'
import type { Resume } from '../site/content.ts'

const resume = (profiles?: { network: string; url: string }[]) => ({ basics: { name: 'Jane', profiles } }) as Resume

describe('codeHost', () => {
  it('reads the name and the account of the place of the code from the profiles of the resume', () => {
    const profiles = [
      { network: 'LinkedIn', url: 'https://linkedin.com/in/jane' },
      { network: 'GitHub', url: 'https://github.com/jane' },
    ]
    expect(codeHost(resume(profiles))).toStrictEqual({ name: 'GitHub', url: 'https://github.com/jane' })
  })

  it.each([undefined, [{ network: 'LinkedIn', url: 'https://linkedin.com/in/jane' }]])('fails loudly when the resume has no GitHub profile (%j)', profiles => {
    expect(() => codeHost(resume(profiles))).toThrow('the resume has no GitHub profile')
  })
})
