import { defineConfig, type UserConfig } from 'vitest/config'

export default defineConfig({
  plugins: [{ name: 'browser-resolve-conditions', config: removeNodeResolveCondition }], // Angular hands Vitest's Node conditions to the browser tests
  test: { restoreMocks: true },
})

function removeNodeResolveCondition(config: UserConfig) {
  config.resolve = {
    ...config.resolve,
    conditions: config.resolve?.conditions?.filter((condition) => condition !== 'node'),
  }
}
