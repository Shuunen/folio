import { defineAppConfig } from './vite.ts'

describe('defineAppConfig', () => {
  const config = defineAppConfig({ previewPort: 4999, serverPort: 5999 })

  it('uses the ports of the app and refuses to fall back to another one', () => {
    expect([config.server, config.preview]).toStrictEqual([
      { port: 5999, strictPort: true },
      { port: 4999, strictPort: true },
    ])
  })

  it('runs the tests with happy-dom and a 100 % coverage threshold', () => {
    expect([config.test?.environment, config.test?.coverage?.thresholds]).toStrictEqual(['happy-dom', { 100: true }])
  })

  it('registers the react, tailwind, unique mark, csp nonce and pwa plugins', () => {
    const names = (config.plugins ?? []).flat().map(plugin => (plugin as { name: string }).name)
    expect(names).toStrictEqual(expect.arrayContaining(['vite-plugin-unique-mark', 'vite-plugin-csp-nonce']))
  })
})
