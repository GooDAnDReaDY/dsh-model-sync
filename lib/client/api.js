// Client HTTP API helpers and typed endpoint wrappers for @goodandready/dsh-model-sync (#279)

export const API = '/dsh-model-sync'

export async function safeJson(r) {
  const text = await r.text()
  if (!text || !text.trim()) {
    if (!r.ok) throw new Error(`HTTP ${r.status}${r.statusText ? ': ' + r.statusText : ''}`)
    return {}
  }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    if (!r.ok) throw new Error(`HTTP ${r.status}${text ? ': ' + text.slice(0, 120) : ''}`)
    throw new Error(`Invalid JSON response (HTTP ${r.status})`)
  }
  if (!r.ok) {
    throw new Error(parsed?.error?.message ?? parsed?.message ?? `HTTP ${r.status}`)
  }
  return parsed
}

export function createModelSyncApiClient({ fetchImpl = typeof fetch === 'function' ? fetch : null, baseUrl = API } = {}) {
  const req = async (subpath, init) => {
    if (typeof fetchImpl !== 'function') throw new Error('fetch is not available')
    const res = await fetchImpl(`${baseUrl}${subpath}`, init)
    return safeJson(res)
  }
  const postJson = (subpath, body, extraHeaders = {}) =>
    req(subpath, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...extraHeaders },
      body: JSON.stringify(body ?? {}),
    })

  return Object.freeze({
    baseUrl,
    getStatus: () => req('/status'),
    discover: (provider) => postJson('/run', { ...(provider ? { provider } : {}), dryRun: true }),
    runSync: (payload) => postJson('/run', payload),
    checkHealth: (provider) => postJson('/health', provider ? { provider } : {}),
    setSelection: (provider, models) => postJson('/selection', { provider, models }),
    setPolicy: (provider, policy) => postJson('/policy', { provider, ...(policy && typeof policy === 'object' ? policy : {}) }),
    getCredentials: () => req('/credentials'),
    getHistory: () => req('/history'),
    rollbackHistory: (historyId, provider) => postJson('/history/rollback', { historyId, provider }),
    getNotifications: () => req('/notifications'),
    updateNotification: (id, action) => postJson('/notifications/' + (action === 'acknowledge' ? 'acknowledge' : 'read'), { id }),
    getAliases: () => req('/aliases'),
    resolveAlias: (alias) => req('/aliases/resolve?alias=' + encodeURIComponent(alias)),
    setAlias: (payload) => postJson('/aliases', payload),
    deleteAlias: (alias) => postJson('/aliases', { alias, action: 'delete' }),
    tryModel: (provider, model) => postJson('/try', { provider, model }),
    batchTryModels: (provider, models) => postJson('/batch-try', { provider, models }),
    syncPricing: () => postJson('/pricing', {}),
    probeCapabilities: (payload = {}) => payload.provider ? postJson('/probe/provider', { provider: payload.provider, concurrency: payload.concurrency, onlyNew: Boolean(payload.onlyNew) }) : postJson('/probe/all', { concurrency: payload.concurrency, onlyNew: Boolean(payload.onlyNew) }),
    getOllamaStatus: async () => { const [ps, tags] = await Promise.all([req('/ollama/ps'), req('/ollama/tags')]); return { ps, tags } },
    pullOllamaModel: (model) => postJson('/ollama/pull', { model }),
    unloadOllamaModel: (model) => postJson('/ollama/unload', { model }),
    deleteOllamaModel: (model) => postJson('/ollama/delete', { model }),
    exportConfig: () => req('/export'),
    importConfig: (data) => postJson('/import', data ?? {}),
    testWebhook: (payload) => postJson('/webhook/test', payload),
    checkUpdate: () => req('/update?fresh=1'),
    runUpdate: () => postJson('/update', {}, { 'x-dsh-plugin-update': '1' }),
  })
}
