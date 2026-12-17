import { refsFor, rotationRefs } from './synchronizer-helpers.js'

export function createCredentialDiagnostics({ providers, getSettings, resolveCredential, credentialOutcomes }) {
  return async function credentialDiagnostics(options = {}) {
    const settings = getSettings()
    const selected = typeof options.provider === 'string' && options.provider
      ? providers().filter((row) => row.provider === options.provider && row.configured)
      : providers().filter((row) => row.configured)
    const results = await Promise.all(selected.map(async (row) => {
      const refs = refsFor(row, settings)
      const rotation = rotationRefs(settings, row.provider)
      const diagnostics = typeof resolveCredential.diagnostics === 'function'
        ? await resolveCredential.diagnostics(refs)
        : []
      return {
        provider: row.provider,
        displayName: row.displayName,
        refs: diagnostics,
        rotation: {
          configured: rotation.length > 0,
          keyCount: rotation.length,
          fallbackOrder: diagnostics.filter((item) => rotation.includes(item.ref)).map((item) => item.label),
        },
        ...(credentialOutcomes.has(row.provider) ? { lastRequest: structuredClone(credentialOutcomes.get(row.provider)) } : {}),
      }
    }))
    return { checkedAt: Date.now(), results }
  }
}