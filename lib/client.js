window.__ModuleLoader__.load({
  id: '@goodandready/dsh-model-sync',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    const React = require('react')

    let ChevronIcon = null
    try {
      const primitives = require('@deepseek-ai/dsh-client-ui-primitives')
      ChevronIcon = primitives && primitives.IconChevronDownOutline14
    } catch {
      /* Optional core chevron primitive not available; SVG fallback used */
    }

    // Modular client stylesheet and DOM injection for @goodandready/dsh-model-sync (#279)

    const PLUGIN_ID = '@goodandready/dsh-model-sync'
    const STYLE_ID = 'dsh-model-sync-styles'
    const CSS_MODULE_ID = 'dsh-model-sync/settings.module.css'

    const CSS = '.dms-card{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:12px;list-style:none;margin:0;padding:0;overflow:hidden;box-sizing:border-box}' +
          '.dms-card-open{background:var(--dsw-alias-bg-layer-3);border-color:var(--dsw-alias-border-l2)}' +
          '.dms-card-header{appearance:none;width:100%;font:inherit;color:inherit;text-align:left;cursor:pointer;background:0 0;border:0;border-radius:12px;display:flex;align-items:center;gap:12px;padding:14px 16px}' +
          '.dms-card-header:hover{background:var(--dsw-alias-interactive-bg-hover,var(--dsw-alias-bg-layer-2))}' +
          '.dms-card-header:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}' +
          '.dms-card-head-text{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}' +
          '.dms-card-name{color:var(--dsw-alias-label-primary);font-size:15px;font-weight:600;line-height:1.4}' +
          '.dms-card-description{color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.45}' +
          '.dms-card-chevron{color:var(--dsw-alias-label-tertiary);flex:0 0 auto;transition:transform .12s}.dms-card-chevron-open{transform:rotate(180deg)}' +
          '.dms-card-body{border-top:1px solid var(--dsw-alias-border-l2);margin:0 16px;padding-bottom:8px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}' +
          '.dms-wrap{display:flex;flex-direction:column;gap:14px;max-width:760px;box-sizing:border-box;color:var(--dsw-alias-label-primary,inherit)}' +
          '.dms-wrap>p{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.55}' +
          '.dms-toolbar,.dms-section{display:flex;flex-direction:row;align-items:center;flex-wrap:wrap;gap:10px;padding:13px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1,transparent);box-sizing:border-box}' +
          '.dms-toolbar>select{flex:1 1 190px;min-width:190px}' +
          '.dms-toolbar>.dms-actions{flex-basis:100%}' +
          '.dms-toolbar>label{display:inline-flex;align-items:flex-start;gap:7px;font-size:12px;line-height:1.35;color:var(--dsw-alias-label-secondary)}' +
          '.dms-toolbar>select,.dms-editor input,.dms-editor textarea,.dms-input{box-sizing:border-box;min-width:0;background:var(--dsw-specific-input-major,var(--dsw-alias-bg-layer-2,transparent));border:1px solid var(--dsw-alias-border-l1,var(--dsw-alias-border-l2));border-radius:6px;color:var(--dsw-alias-label-primary);font:inherit;padding:7px 9px}' +
          '.dms-toolbar>label input{accent-color:var(--dsw-alias-brand-primary,var(--dsw-alias-button-info-fill))}' +
          '.dms-actions{display:flex;align-items:center;flex-wrap:wrap;gap:7px}' +
          '.dms-wrap>.dms-actions{padding:10px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1,transparent)}' +
          '.dms-btn{margin:0!important;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.35;padding:6px 10px;cursor:pointer;white-space:normal}' +
          '.dms-btn:hover:not(:disabled){border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2)}' +
          '.dms-btn:disabled{opacity:.45;cursor:default}' +
          '.dms-section>strong{display:block;font-size:13px;font-weight:650}' +
          '.dms-provider-wrap{margin:0 0 7px}' +
          '.dms-provider{display:grid!important;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:10px 11px;margin:0;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2,transparent)}' +
          '.dms-provider>span{min-width:0;overflow-wrap:anywhere;line-height:1.4}' +
          '.dms-section>div[style]{padding:8px 0;border-top:1px solid var(--dsw-alias-border-l2)}' +
          '.dms-editor{display:flex;flex-direction:column;align-items:stretch;gap:10px;padding:13px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1,transparent);box-sizing:border-box;border-color:var(--dsw-alias-brand-primary,var(--dsw-alias-border-l2))}' +
          '.dms-editor strong{font-size:13px}' +
          '.dms-editor label{display:block;gap:5px;margin-top:8px;color:var(--dsw-alias-label-secondary);font-size:12px}' +
          '.dms-editor label input,.dms-editor label textarea{width:100%}' +
          '.dms-editor input[type="checkbox"]{width:auto;accent-color:var(--dsw-alias-brand-primary)}' +
          '.dms-section-card{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box}' +
          '.dms-section-title{font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary);display:flex;align-items:center;justify-content:space-between;line-height:1.4}' +
          '.dms-section-desc{font-size:13px;color:var(--dsw-alias-label-secondary);margin-top:-6px;line-height:1.4}' +
          '.dms-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
          '.dms-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}' +
          '.dms-badge{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);display:inline-flex;align-items:center;gap:4px;font-weight:500}' +
          '.dms-badge-ok{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary);background:var(--dsw-alias-state-success-secondary,var(--dsw-alias-bg-layer-2))}' +
          '.dms-badge-warn{border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary);background:var(--dsw-alias-state-warn-secondary,var(--dsw-alias-bg-layer-2))}' +
          '.dms-badge-bad{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-secondary,var(--dsw-alias-bg-layer-2))}' +
          '.dms-input{height:34px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border-radius:6px;padding:0 10px;font-size:13px;box-sizing:border-box}' +
          '.dms-input:focus{outline:none;border-color:var(--dsw-alias-brand-primary)}' +
          '.dms-btn-primary{background:var(--dsw-alias-label-primary)!important;color:var(--dsw-alias-bg-layer-3)!important;border-color:transparent!important;font-weight:600}' +
          '.dms-btn-primary:hover:not(:disabled){opacity:0.88}' +
          '.dms-btn-danger{color:var(--dsw-alias-state-error-primary)!important;border-color:var(--dsw-alias-state-error-primary)!important}' +
          '.dms-btn-danger:hover:not(:disabled){background:var(--dsw-alias-state-error-secondary,var(--dsw-alias-bg-layer-2))!important;border-color:var(--dsw-alias-state-error-primary)!important}' +
          '.dms-alert{padding:10px 14px;border-radius:8px;font-size:13px}' +
          '.dms-alert-ok{background:var(--dsw-alias-state-success-secondary,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-state-success-primary)}' +
          '.dms-alert-bad{background:var(--dsw-alias-state-error-secondary,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-state-error-primary)}' +
          '.dms-probe-result{padding:2px 6px;border-radius:4px;font-family:monospace;font-size:11px;border:1px solid var(--dsw-alias-border-l2);display:inline-flex;align-items:center;gap:4px}' +
          '.dms-pill{display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}' +
          '.dms-pill:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}' +
          '.dms-pill-active{background:var(--dsw-alias-label-primary)!important;color:var(--dsw-alias-bg-layer-3)!important;border-color:transparent!important;font-weight:600}' +
          '.dms-tier-lightning{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-secondary)}' +
          '.dms-tier-fast{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary);background:var(--dsw-alias-state-success-secondary)}' +
          '.dms-tier-moderate{border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary);background:var(--dsw-alias-state-warn-secondary)}' +
          '.dms-tier-slow{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-state-error-secondary)}' +
          '.dms-badge-verified{font-size:10px;padding:0 4px;border-radius:3px;background:var(--dsw-alias-state-success-secondary);color:var(--dsw-alias-state-success-primary);border:1px solid var(--dsw-alias-state-success-primary)}' +
          '.dms-sparkline{font-family:monospace;letter-spacing:-1px;margin-left:3px;font-weight:bold}' +
          '@media (max-width:540px){.dms-provider{grid-template-columns:1fr!important}.dms-provider .dms-btn{justify-self:start}.dms-toolbar>div:first-child{align-items:stretch;flex-direction:column}.dms-toolbar>div:first-child select{width:100%}.dms-toolbar,.dms-section,.dms-section-card,.dms-editor{padding:11px 12px}}'

    function ensureStyles() {
      if (typeof document === 'undefined' || !document.head) return
      const pluginId = '@goodandready/dsh-model-sync'
      const styleId = 'dsh-model-sync-styles'
      const cssId = 'dsh-model-sync/settings.module.css'
      let tag = document.getElementById(styleId) || document.querySelector('style[data-plugin="' + pluginId + '"]') || document.querySelector('style[data-dsh-plugin="' + pluginId + '"]') || document.querySelector('style[data-plugin="dsh-model-sync"]') || document.querySelector('style[data-dsh-plugin="dsh-model-sync"]')
      if (tag) {
        if (tag.textContent !== CSS) tag.textContent = CSS
        tag.setAttribute('data-plugin', pluginId)
        tag.setAttribute('data-dsh-plugin', pluginId)
        return tag
      }
      tag = document.createElement('style')
      tag.id = styleId
      tag.textContent = CSS
      tag.setAttribute('data-plugin', pluginId)
      tag.setAttribute('data-dsh-plugin', pluginId)
      tag.setAttribute('data-plugin-css', cssId)
      document.head.appendChild(tag)
      return tag
    }


    // Native DSH locale dictionaries (en, zh) and runtime ctx.locale translator proxy (#284, #279)


    const en = {
          title: 'Model synchronization',
          showSettings: 'Show settings', hideSettings: 'Hide settings',
          desc: 'Refresh model catalogs for API-key providers. A dry-run is the default; applying changes is explicit.',
          loading: 'Loading…',
          refresh: 'Refresh status',
          refreshAll: 'Refresh all',
          run: 'Discover',
          apply: 'Apply changes',
          dryRun: 'Preview only (dry-run)',
          all: 'All API-key providers',
          ok: 'ready',
          dormant: 'not configured',
          running: 'running…',
          noProviders: 'No API-key providers found.',
          lastRun: 'Last run',
          previewTitle: 'Changes preview',
          previewNone: 'No changes detected.',
          previewAdded: 'Added',
          previewRemoved: 'Removed',
          previewChanged: 'Changed',
          previewApply: 'Apply preview',
          previewDismiss: 'Close preview',
          selectModels: 'Choose models',
          saveSelection: 'Save and apply selection',
          selectAtLeastOne: 'Select at least one model or use All models.',
          cancel: 'Cancel',
          selected: 'selected',
          allModels: 'All models',
          noModels: 'No models in the current catalog.',
          capabilityFilter: 'Filter by capabilities',
          capabilityCount: 'shown',
          noCapabilities: 'No capability metadata in this catalog.',
          pickerNote: 'The selection is applied to the DSH model picker immediately.',
          health: 'Check availability',
          healthOk: 'available',
          healthError: 'unavailable',
          healthDormant: 'not configured',
          policy: 'Manual model selection',
          savePolicy: 'Save policy',
          policyInclude: 'Include patterns (one per line)',
          policyExclude: 'Exclude patterns (one per line)',
          policyRequire: 'Required capabilities (comma-separated)',
          policyDeny: 'Denied capabilities (comma-separated)',
          policyNote: 'Patterns match model id, name, and tags. Apply changes to update the DSH picker.',
          scheduler: 'Scheduler',
          nextRun: 'next run',
          schedulerOff: 'off',
          schedulerOn: 'on',
          removeMissing: 'Confirm stale removal',
          stale: 'stale',
          deprecated: 'deprecated',
          history: 'Synchronization history',
          historyRun: 'Run',
          diffAdded: 'added',
          diffRemoved: 'removed',
          diffRenamed: 'renamed',
          diffChanged: 'metadata changed',
          rollback: 'Rollback catalog',
          rollbackConfirm: 'Rollback this provider catalog to the selected snapshot?',
          credentials: 'Credential diagnostics',
          checkCredentials: 'Check credentials',
          missingCredential: 'not configured',
          credentialReady: 'configured',
          report: 'Run report',
          success: 'success',
          partial: 'partial success',
          failure: 'failed',
          empty: 'no configured providers',
          notifications: 'Notifications',
          markRead: 'Mark read',
          acknowledge: 'Acknowledge',
          noNotifications: 'No notifications.',
          selectAllFiltered: 'Select all shown',
          deselectAllFiltered: 'Deselect all shown',
          invertFiltered: 'Invert selection',
          filterContext100k: 'Context ≥ 100k',
          filterCheap: 'Cheap ≤ $1/1M',
          showMore: 'Show more (%d)',
          showingCount: 'Showing %d of %d models',
          deprecatesIn: 'Deprecates in %dd',
          cacheHoursAgo: 'cache %dh ago',
          noHistory: 'No synchronization history.',
          searchPlaceholder: 'Search id/name/tag',
          sortName: 'Name A→Z',
          sortPrice: 'Price ↑',
          sortContext: 'Context ↓',
          sortDate: 'Newest ↓',
          schedulerSettings: 'Scheduler configuration',
          scheduleEnabled: 'Enable background schedule',
          intervalMinutes: 'Interval (minutes)',
          autoApplySchedule: 'Auto-apply changes',
          diffWebhooks: 'External Diff Webhooks',
          diffWebhookUrl: 'Webhook URL',
          diffWebhookSecretRef: 'Webhook secret credential ref (optional)',
          notifyOnModelAdded: 'Notify on new models',
          notifyOnModelDeprecated: 'Notify on deprecated / removed models',
          notifyOnPriceChanged: 'Notify on price changes',
          excludeUtilityModels: 'Exclude non-chat models (embeddings, audio, image, moderation)',
          collapseDateSnapshots: 'Collapse dated revision snapshots when canonical base exists',
          displayNameBadges: 'Model display name badges',
          displayNameBadgesDesc: 'Display compact badges [context, 🧠, 👁️, 💻, ⚡] in model selector',
          presetsLabel: 'Presets:',
          presetFlagships: '🌟 Flagships',
          presetCoding: '💻 Coding & Logic',
          presetLongContext: '📜 Long Context',
          presetVision: '👁️ Vision',
          filterByPrice: 'Max $/1M:',
          applyPriceLimit: 'Deselect > ',
          invertSelection: 'Invert selection',
          saveWebhook: 'Save Webhook Settings',
          testWebhook: 'Test Webhook',
          probeCapabilities: '🔍 Verify Capabilities',
          probeAll: '🔍 Verify All Models',
          probeNewOnly: '⚡ Verify New Only',
          probingInProgress: 'Verifying capabilities…',
          verifiedBadge: 'Verified',
          ollamaHubTitle: '🦙 Ollama Model Hub',
          ollamaPullPlaceholder: 'e.g. llama3.2:3b or qwen2.5-coder:7b',
          ollamaPullBtn: '⬇ Pull Model',
          ollamaUnloadBtn: '⏏ Unload from VRAM',
          ollamaDeleteBtn: '🗑 Delete',
          ollamaRunningVram: 'Active in VRAM (GPU)',
          ollamaNoRunning: 'No models currently loaded in VRAM',
          ollamaInstalled: 'Installed Local Models',
          selectCurated: '⭐ Curated Best',
          tagAll: 'All',
          tagCurated: '⭐ Curated',
          tagReasoning: '🧠 Reasoning',
          tagCoding: '💻 Coding',
          tagFast: '⚡ Fast',
          tagVision: '👁️ Vision',
          tagLongContext: '📜 128k+',
          speedRadar: 'Latency Radar',
          ttft: 'TTFT',
          pricingSync: 'Sync Prices',
          pricingSyncing: 'Syncing prices…',
          webhookTesting: 'Testing...',
          webhookSuccess: 'Webhook test succeeded',
          webhookFailed: 'Webhook test failed: %s',
          webhookSaved: 'Webhook settings saved',
          saveScheduler: 'Save scheduler',
          schedulerSaved: 'Saved',
          scopeUnavailable: 'Settings service unavailable.',
          invalidPattern: 'Invalid regex pattern: %s',
          batchTry: 'Test Selected',
          batchTryRunning: 'Testing...',
          batchTryDeselectUnreachable: 'Deselect unreachable',
          batchTryResults: 'Batch test: %d/%d reached',
          filterCostContext: 'Cost & Context limits',
          enableCostFilter: 'Filter by maximum price',
          maxPricePerMillion: 'Max price ($ / 1M tokens)',
          enableContextFilter: 'Filter by minimum context',
          minContextTokens: 'Min context window (tokens)',
          exportConfig: 'Export configuration',
          importConfig: 'Import configuration',
          exportImportTitle: 'Configuration Backup & Restore',
          importSuccess: 'Configuration imported successfully',
          importError: 'Import failed: %s',
          importPlaceholder: 'Paste JSON configuration here…',
          modelAliases: 'Model Aliases',
          virtualAliases: 'Virtual Smart Aliases',
          resolveAlias: 'Test Resolve',
          resolvingAlias: 'Resolving...',
          virtualAliasDesc: 'Dynamic aliases route to optimal models based on latency, pricing, and health probes.',
          aliasFastDesc: 'Fastest response time among healthy models',
          aliasCheapDesc: 'Lowest token pricing available',
          aliasBestCodeDesc: 'Top coding & reasoning capabilities',
          aliasPlaceholder: 'Alias (e.g. gpt-4o-latest)',
          targetModel: 'Target model',
          addAlias: 'Save alias',
          removeAlias: 'Delete alias',
          noAliases: 'No model aliases defined.',
          updaterTitle: 'Plugin Updates',
          checkForUpdates: 'Check for updates',
          checkingUpdates: 'Checking…',
          updateAvailable: 'Update available: ',
          upToDate: 'Up to date',
          updateNow: 'Update now',
          updating: 'Updating…',
          updateSuccess: 'Updated to ',
          restartRequired: ' (restart required)',
          updateFailed: 'Update failed: ',
          checkUpdateFailed: 'Failed to check for updates',
          targetProvider: 'Provider',
          reliabilitySettings: 'Reliability & Engine configuration',
          requestTimeoutMs: 'Request timeout (ms)',
          retryAttempts: 'Retry attempts',
          retryBaseDelayMs: 'Retry base delay (ms)',
          retryMaxDelayMs: 'Retry max delay (ms)',
          concurrency: 'Worker concurrency',
          circuitBreakerFailures: 'Circuit breaker failure limit',
          circuitBreakerCooldownMinutes: 'Circuit breaker cooldown (min)',
          ttlMinutes: 'Catalog cache TTL (min, 0=off)',
          lifecycleRetentionRuns: 'Lifecycle retention runs',
          saveReliability: 'Save reliability settings',
          providerSettings: 'Provider configuration',
          enableProvider: 'Enable synchronization',
          providerAutoApply: 'Auto-apply for this provider',
          customEndpoint: 'Custom API endpoint',
          saveProvider: 'Save provider settings',
          saveFailed: 'Save rejected by settings service',
          scopeReadOnly: 'Settings are read-only in this environment',
          firstSeen: 'First seen',
          contextIn: 'In',
          contextOut: 'Out',
          reasoningFormat: 'Reasoning',
          starCta: '⭐ Star on GitHub',
        }

    const zh = {
          title: '模型同步',
          showSettings: '展开设置', hideSettings: '收起设置',
          desc: '为配置了 API 密钥的服务商刷新模型目录。默认仅预览变更（dry-run）；需显式确认以应用更改。',
          loading: '加载中…',
          refresh: '刷新状态',
          refreshAll: '全部刷新',
          run: '发现模型',
          apply: '应用变更',
          dryRun: '仅预览（dry-run）',
          all: '所有 API 密钥服务商',
          ok: '就绪',
          dormant: '未配置',
          running: '运行中…',
          noProviders: '未找到任何已配置的服务商。',
          lastRun: '上次运行',
          previewTitle: '变更预览',
          previewNone: '未检测到任何变更。',
          previewAdded: '新增',
          previewRemoved: '已移除',
          previewChanged: '已更改',
          previewApply: '应用预览中的变更',
          previewDismiss: '关闭预览',
          selectModels: '选择模型',
          saveSelection: '保存并应用选择',
          selectAtLeastOne: '请至少选择一个模型，或使用“全部模型”。',
          cancel: '取消',
          selected: '已选',
          allModels: '全部模型',
          noModels: '当前目录中没有模型。',
          capabilityFilter: '按能力筛选',
          capabilityCount: '已显示',
          noCapabilities: '此目录中没有能力元数据。',
          pickerNote: '所选模型将立即生效至 DSH 模型选择器。',
          health: '检查可用性',
          healthOk: '可用',
          healthError: '不可用',
          healthDormant: '未配置',
          policy: '手动模型选择',
          savePolicy: '保存策略',
          policyInclude: '包含规则（每行一个正则表达式）',
          policyExclude: '排除规则（每行一个正则表达式）',
          policyRequire: '必需能力（逗号分隔）',
          policyDeny: '禁止能力（逗号分隔）',
          policyNote: '规则将匹配模型 ID、名称和标签。点击应用变更后更新 DSH 选择器。',
          scheduler: '定时同步',
          nextRun: '下次运行',
          schedulerOff: '已关闭',
          schedulerOn: '已开启',
          removeMissing: '确认移除失效模型',
          stale: '过期',
          deprecated: '已弃用',
          history: '同步历史',
          historyRun: '运行记录',
          diffAdded: '新增',
          diffRemoved: '移除',
          diffRenamed: '重命名',
          diffChanged: '元数据变更',
          rollback: '回滚目录',
          rollbackConfirm: '确定要将该服务商目录回滚至所选快照吗？',
          credentials: '凭据诊断',
          checkCredentials: '检查凭据',
          missingCredential: '未配置',
          credentialReady: '已配置',
          report: '运行报告',
          success: '成功',
          partial: '部分成功',
          failure: '失败',
          empty: '无配置的服务商',
          notifications: '系统通知',
          markRead: '标记已读',
          acknowledge: '确认知晓',
          noNotifications: '暂无通知。',
          selectAllFiltered: '全选已筛选',
          deselectAllFiltered: '取消全选已筛选',
          invertFiltered: '反向选择',
          filterContext100k: '上下文 ≥ 100k',
          filterCheap: '经济型 ≤ $1/1M',
          showMore: '加载更多 (%d)',
          showingCount: '正在显示 %d / %d 个模型',
          deprecatesIn: '将在 %d 天后弃用',
          cacheHoursAgo: '缓存于 %d 小时前',
          noHistory: '暂无同步历史。',
          searchPlaceholder: '搜索 ID / 名称 / 标签',
          sortName: '名称 A→Z',
          sortPrice: '价格 ↑',
          sortContext: '上下文 ↓',
          sortDate: '最新 ↓',
          schedulerSettings: '定时计划设置',
          scheduleEnabled: '开启后台定时同步',
          intervalMinutes: '间隔时间（分钟）',
          autoApplySchedule: '自动应用变更',
          diffWebhooks: '外部差异通知 Webhook',
          diffWebhookUrl: 'Webhook 地址',
          diffWebhookSecretRef: 'Webhook 密钥凭据引用（可选）',
          notifyOnModelAdded: '新模型添加时通知',
          notifyOnModelDeprecated: '模型废弃/移除时通知',
          notifyOnPriceChanged: '模型价格变更时通知',
          excludeUtilityModels: '排除非聊天模型 (嵌入、音频、图像、审查)',
          collapseDateSnapshots: '当存在标准基础模型时自动折叠日期快照版本',
          displayNameBadges: '模型显示名称徽标',
          displayNameBadgesDesc: '在模型选择器中显示紧凑徽标 [上下文, 🧠, 👁️, 💻, ⚡]',
          presetsLabel: '预设:',
          presetFlagships: '🌟 旗舰模型',
          presetCoding: '💻 编程与逻辑',
          presetLongContext: '📜 长上下文',
          presetVision: '👁️ 视觉模型',
          filterByPrice: '最高 $/1M:',
          applyPriceLimit: '取消选择 > ',
          invertSelection: '反选',
          saveWebhook: '保存 Webhook 设置',
          testWebhook: '测试 Webhook',
          probeCapabilities: '🔍 验证模型能力',
          probeAll: '🔍 验证所有模型',
          probeNewOnly: '⚡ 仅验证新模型',
          probingInProgress: '正在验证模型能力…',
          verifiedBadge: '已验证',
          ollamaHubTitle: '🦙 Ollama 本地模型中心',
          ollamaPullPlaceholder: '例如 llama3.2:3b 或 qwen2.5-coder:7b',
          ollamaPullBtn: '⬇ 下载/拉取模型',
          ollamaUnloadBtn: '⏏ 释放显存 (VRAM)',
          ollamaDeleteBtn: '🗑 删除模型',
          ollamaRunningVram: '当前显存占用 (VRAM)',
          ollamaNoRunning: '显存中无运行模型',
          ollamaInstalled: '已安装的本地模型',
          selectCurated: '⭐ 精选最佳',
          tagAll: '全部',
          tagCurated: '⭐ 精选',
          tagReasoning: '🧠 深度思考',
          tagCoding: '💻 编程优化',
          tagFast: '⚡ 极速轻量',
          tagVision: '👁️ 多模态视觉',
          tagLongContext: '📜 长上下文',
          speedRadar: '延迟雷达',
          ttft: '首字延迟',
          pricingSync: '同步价格',
          pricingSyncing: '正在同步价格…',
          webhookTesting: '正在测试...',
          webhookSuccess: 'Webhook 测试成功',
          webhookFailed: 'Webhook 测试失败：%s',
          webhookSaved: 'Webhook 设置已保存',
          saveScheduler: '保存计划',
          schedulerSaved: '已保存',
          scopeUnavailable: '设置服务不可用。',
          invalidPattern: '正则表达式无效：%s',
          batchTry: '批量测试选中模型',
          batchTryRunning: '测试中...',
          batchTryDeselectUnreachable: '取消选中不可用模型',
          batchTryResults: '批量测试：%d/%d 成功',
          filterCostContext: '价格与上下文限制',
          enableCostFilter: '启用最高价格过滤',
          maxPricePerMillion: '最高价格（$/百万Token）',
          enableContextFilter: '启用最小上下文过滤',
          minContextTokens: '最小上下文窗口（Token）',
          exportConfig: '导出配置',
          importConfig: '导入配置',
          exportImportTitle: '配置备份与恢复',
          importSuccess: '配置导入成功',
          importError: '导入失败：%s',
          importPlaceholder: '在此粘贴 JSON 配置内容…',
          modelAliases: '模型别名映射',
          virtualAliases: '智能虚拟别名',
          resolveAlias: '解析测试',
          resolvingAlias: '正在解析...',
          virtualAliasDesc: '动态别名根据实时延迟、定价与可用性探测动态路由至最优模型。',
          aliasFastDesc: '所有健康模型中响应延迟最低',
          aliasCheapDesc: 'Token 单价最低的可用模型',
          aliasBestCodeDesc: '代码与推理能力评分最优',
          aliasPlaceholder: '别名（例如 gpt-4o-latest）',
          targetModel: '目标模型',
          addAlias: '保存别名',
          removeAlias: '删除别名',
          noAliases: '未定义任何模型别名。',
          updaterTitle: '插件更新',
          checkForUpdates: '检查更新',
          checkingUpdates: '正在检查…',
          updateAvailable: '发现新版本: ',
          upToDate: '已是最新版本',
          updateNow: '立即更新',
          updating: '正在更新…',
          updateSuccess: '已成功更新至 ',
          restartRequired: ' (需重启 DSH)',
          updateFailed: '更新失败: ',
          checkUpdateFailed: '检查更新失败',
          targetProvider: '服务商',
          reliabilitySettings: '可靠性与引擎参数设置',
          requestTimeoutMs: '请求超时时间（毫秒）',
          retryAttempts: '重试次数',
          retryBaseDelayMs: '重试基础延迟（毫秒）',
          retryMaxDelayMs: '重试最大延迟（毫秒）',
          concurrency: '并发任务数',
          circuitBreakerFailures: '熔断器失败阈值',
          circuitBreakerCooldownMinutes: '熔断冷却时间（分钟）',
          ttlMinutes: '目录缓存 TTL（分钟，0为禁用）',
          lifecycleRetentionRuns: '生命周期保留轮次',
          saveReliability: '保存可靠性设置',
          providerSettings: '服务商配置',
          enableProvider: '启用同步',
          providerAutoApply: '自动应用该服务商变更',
          customEndpoint: '自定义 API 端点',
          saveProvider: '保存服务商设置',
          saveFailed: '设置服务拒绝保存',
          scopeReadOnly: '当前环境为只读设置',
          firstSeen: '首次发现',
          contextIn: '输入',
          contextOut: '输出',
          reasoningFormat: '推理',
          starCta: '⭐ GitHub 加星',
        }

    const dictionaries = Object.freeze({ en, zh })
    const LOCALE_DICTIONARIES = dictionaries

    const CAPABILITY_LABELS = Object.freeze({
      vision: { en: 'Vision', zh: '视觉' },
      tools: { en: 'Tools', zh: '工具调用' },
      reasoning: { en: 'Reasoning', zh: '深度思考' },
      embeddings: { en: 'Embeddings', zh: '嵌入向量' },
    })

    function normalizeLocaleCode(locale) {
      const raw = String(locale || 'en').trim().toLowerCase()
      if (raw.startsWith('zh')) return 'zh'
      if (raw.startsWith('ru')) return 'ru'
      return 'en'
    }

    function resolveLocaleDictionary(locale) {
      const code = normalizeLocaleCode(locale)
      return code === 'zh' ? zh : en
    }

    function createTranslator(ctx, props, baseDict = en) {
      const slotT = typeof props?.t === 'function' ? props.t : null
      const bindT = typeof ctx?.locale?.bind === 'function' ? ctx.locale.bind(NS) : null
      return new Proxy(baseDict, {
        get(target, prop) {
          if (typeof prop !== 'string') return target[prop]
          if (slotT) {
            try {
              const res = slotT(prop)
              if (res && res !== prop && res !== `${NS}.${prop}`) return res
            } catch (_err) {
              // fallback
            }
          }
          if (bindT) {
            try {
              const res = bindT(prop)
              if (res && res !== prop && res !== `${NS}.${prop}`) return res
            } catch (_err) {
              // fallback
            }
          }
          if (typeof ctx?.locale?.t === 'function') {
            try {
              const res = ctx.locale.t(`${NS}.${prop}`) || ctx.locale.t(prop)
              if (res && res !== prop && res !== `${NS}.${prop}`) return res
            } catch (_err) {
              // fallback
            }
          }
          return target[prop] ?? prop
        },
      })
    }

    function registerClientLocales(ctx, namespace = NS) {
      return ctx.effect(
        () => ctx.locale.register(namespace, { en, zh }),
        'dsh-model-sync: dictionaries'
      )
    }


    // Pure UI formatting, curation, tag derivation, and capability filtering helpers (#279)

    const SPARKLINE_BARS = [' ', '▂', '▃', '▄', '▅', '▆', '▇', '█']

    function generateSparkline(values) {
      if (!Array.isArray(values) || values.length === 0) return ''
      const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v))
      if (nums.length === 0) return ''
      if (nums.length === 1) return '▄'
      const min = Math.min(...nums)
      const max = Math.max(...nums)
      if (min === max) return '▄'.repeat(nums.length)
      const range = max - min
      return nums.map((v) => SPARKLINE_BARS[Math.min(7, Math.max(0, Math.floor(((v - min) / range) * 7)))]).join('')
    }

    function classifySpeedTier(latencyMs, isOk = true) {
      if (!isOk) return 'degraded'
      if (typeof latencyMs !== 'number' || !Number.isFinite(latencyMs) || latencyMs <= 0) return 'unknown'
      if (latencyMs < 300) return 'lightning'
      if (latencyMs < 1200) return 'fast'
      if (latencyMs <= 3000) return 'moderate'
      return 'slow'
    }

    function deriveModelTags(model) {
      if (!model || typeof model !== 'object') return []
      const tags = new Set(Array.isArray(model.tags) ? model.tags.filter((t) => typeof t === 'string' && t.trim()).map((t) => t.trim().toLowerCase()) : [])
      const idLower = String(model.id || '').toLowerCase()
      const nameLower = String(model.name || '').toLowerCase()
      const provLower = String(model.provider || '').toLowerCase()
      const capabilities = model.capabilities || {}

      if (capabilities.code === true || idLower.includes('coder') || idLower.includes('codestral') || idLower.includes('starcoder') || idLower.includes('deepseek-coder') || idLower.includes('claude-3-7-sonnet') || idLower.includes('claude-3-5-sonnet') || idLower.includes('kimi-k2.7-code') || idLower.includes('qwen-2.5-coder') || idLower.includes('qwen2.5-coder') || (/(^|[_-])(code|dev|prog)($|[_-])/i.test(idLower)) || (/(^|[_-])(code|coder)($|[_-])/i.test(nameLower))) {
        tags.add('coding')
      }
      if (model.reasoningConfig?.supportsReasoning === true || capabilities.reasoning === true || /(^|[_-])(o1|o3|r1|qwq)($|[_-])/i.test(idLower) || idLower.includes('reasoner') || idLower.includes('deepseek-r1') || idLower.includes('thinking') || idLower.includes('-r1')) {
        tags.add('reasoning')
      }
      if (provLower === 'groq' || provLower === 'cerebras' || idLower.includes('flash') || idLower.includes('mini') || idLower.includes('instant') || idLower.includes('haiku') || idLower.includes('small') || idLower.includes('8b') || idLower.includes('3b') || idLower.includes('1b') || idLower.includes('turbo') || idLower.includes('lite') || idLower.includes('nano')) {
        tags.add('fast')
      }
      if (capabilities.vision === true || (Array.isArray(model.input) && model.input.includes('image')) || idLower.includes('vision') || idLower.includes('vl') || idLower.includes('pixtral') || idLower.includes('gemini') || idLower.includes('claude-3') || idLower.includes('4o')) {
        tags.add('vision')
      }
      if (typeof model.contextWindow === 'number' && model.contextWindow >= 128000) {
        tags.add('long-context')
      }
      if (capabilities.code === false) tags.delete('coding')
      if (capabilities.reasoning === false) tags.delete('reasoning')
      if (capabilities.vision === false) tags.delete('vision')
      return [...tags].sort()
    }

    function isCuratedModel(model) {
      if (!model || typeof model !== 'object') return false
      if (model.lifecycle?.deprecated) return false
      const id = String(model.id || '').toLowerCase()
      if (/-(202\d{5}|202\d-\d{2}-\d{2}|\d{4})$/.test(id) && !id.includes('claude-3-7') && !id.includes('claude-3-5')) {
        return false
      }
      if (id.includes('-0314') || id.includes('-0613') || id.includes('-1106') || id.includes('-0125')) {
        return false
      }
      const curatedIds = [
        'claude-3-7-sonnet', 'claude-3-5-sonnet', 'claude-3-5-haiku',
        'gpt-4o', 'gpt-4o-mini', 'o1', 'o3-mini',
        'deepseek-chat', 'deepseek-reasoner', 'deepseek-v3', 'deepseek-r1',
        'gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash',
        'llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'llama-3.1-70b-versatile',
        'qwen-2.5-coder-32b', 'qwen-2.5-72b', 'qwq-32b',
        'mistral-large', 'codestral', 'pixtral-large',
        'kimi-k2.7-code'
      ]
      for (const c of curatedIds) {
        if (id === c || id.endsWith('/' + c) || id.includes(c)) return true
      }
      const tags = model.tags || deriveModelTags(model)
      return tags.includes('coding') && tags.includes('reasoning') && tags.includes('long-context')
    }

    function formatTokens(num) {
      if (typeof num !== "number" || !Number.isFinite(num) || num <= 0) return "?";
      if (num >= 1000000) {
        const m = num / 1000000;
        return (m % 1 === 0 ? m : m.toFixed(1)) + "M";
      }
      if (num >= 1000) {
        const k = num / 1000;
        return (k % 1 === 0 ? k : k.toFixed(0)) + "k";
      }
      return String(num);
    }

    function filterModelsByCapabilities(models, selected) {
      const required = [...new Set((selected ?? []).filter((key) => typeof key === 'string' && key))]
      return (models ?? []).filter((model) => required.every((key) => model?.capabilities?.[key] === true))
    }

    function applyPresetSelection(choices, presetType) {
      if (!Array.isArray(choices)) return []
      switch (presetType) {
        case 'flagships':
          return choices.filter((m) => isCuratedModel(m)).map((m) => m.id)
        case 'coding':
          return choices.filter((m) => {
            const caps = m.capabilities || {}
            const tags = Array.isArray(m.tags) ? m.tags : deriveModelTags(m)
            const isCode = caps.code === true || tags.includes('coding')
            const isReasoning = caps.reasoning === true || m.reasoningConfig?.supportsReasoning === true || tags.includes('reasoning')
            return isCode && isReasoning
          }).map((m) => m.id)
        case 'longContext':
          return choices.filter((m) => typeof m.contextWindow === 'number' && m.contextWindow >= 128000).map((m) => m.id)
        case 'vision':
          return choices.filter((m) => {
            const caps = m.capabilities || {}
            const tags = Array.isArray(m.tags) ? m.tags : deriveModelTags(m)
            return caps.vision === true || (Array.isArray(m.input) && m.input.includes('image')) || tags.includes('vision')
          }).map((m) => m.id)
        default:
          return []
      }
    }

    function filterSelectionByMaxPrice(choices, currentSelected, maxPricePerMillion) {
      if (!Array.isArray(choices) || !Array.isArray(currentSelected)) return []
      if (typeof maxPricePerMillion !== 'number' || !Number.isFinite(maxPricePerMillion) || maxPricePerMillion < 0) return currentSelected
      const expensiveIds = new Set(
        choices
          .filter((m) => {
            const inputPrice = m.pricing?.inputPerToken
            return typeof inputPrice === 'number' && Number.isFinite(inputPrice) && (inputPrice * 1000000 > maxPricePerMillion)
          })
          .map((m) => m.id)
      )
      return currentSelected.filter((id) => !expensiveIds.has(id))
    }

    function invertSelection(choices, currentSelected) {
      const current = new Set(currentSelected ?? [])
      const result = []
      for (const m of choices ?? []) {
        if (!current.has(m.id)) result.push(m.id)
      }
      return result
    }


    // Client HTTP API helpers and typed endpoint wrappers for @goodandready/dsh-model-sync (#279)

    const API = '/dsh-model-sync'

    async function safeJson(r) {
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

    function createModelSyncApiClient({ fetchImpl = typeof fetch === 'function' ? fetch : null, baseUrl = API } = {}) {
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


  
  function createErrorBoundary() {
    if (!React || typeof React.Component !== 'function') {
      return function NoopBoundary(props) { return props?.children || null }
    }
    return class ErrorBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { hasError: false, error: null }
      }
      static getDerivedStateFromError(error) {
        return { hasError: true, error }
      }
      componentDidCatch(error, errorInfo) {
        console.error('[dsh-model-sync] React Error:', error, errorInfo)
      }
      render() {
        if (this.state.hasError) {
          return React.createElement(
            'div',
            {
              className: 'dms-alert dms-alert-bad',
              style: { margin: '12px 0', padding: '14px', borderRadius: '8px', border: '1px solid var(--dsw-alias-state-error-primary)' },
            },
            React.createElement('div', { style: { fontWeight: 600, marginBottom: '6px' } }, '⚠️ Model Sync UI Error:'),
            React.createElement('div', { style: { fontSize: '12px', wordBreak: 'break-all' } }, String(this.state.error?.message || this.state.error)),
            React.createElement('button', {
              type: 'button',
              className: 'dms-btn',
              style: { marginTop: '8px' },
              onClick: () => this.setState({ hasError: false, error: null })
            }, 'Retry')
          )
        }
        return this.props.children
      }
    }
  }
  const ErrorBoundary = createErrorBoundary()

    const NS = 'dsh-model-sync'
    // Plugins page row seat (DSH 0.1.6-alpha.2): key = '<package name>#<row id>'.
    const PKG = '@goodandready/dsh-model-sync'
    const ROW_ID = 'dsh-model-sync'
    const ROW_CONFIG_KEY = PKG + '#' + ROW_ID

    function useLocale(ctx) {
      return React.useSyncExternalStore(
        React.useMemo(() => (cb) => ctx.locale?.subscribe?.(cb) ?? (() => {}), [ctx]),
        React.useCallback(() => ctx.locale?.getSnapshot?.().active ?? 'en', [ctx])
      )
    }


    function UpdaterSection({ t, api }) {
      const [updaterStatus, setUpdaterStatus] = React.useState(null)
      const [updaterChecking, setUpdaterChecking] = React.useState(false)
      const [updaterUpdating, setUpdaterUpdating] = React.useState(false)
      const [updaterNotice, setUpdaterNotice] = React.useState('')
      const [updaterError, setUpdaterError] = React.useState('')

      const checkUpdates = () => {
        setUpdaterChecking(true)
        setUpdaterError('')
        setUpdaterNotice('')
        fetch(`${api}/update?fresh=1`)
          .then((res) => {
            return safeJson(res)
          })
          .then((data) => {
            setUpdaterStatus(data)
            setUpdaterChecking(false)
          })
          .catch(() => {
            setUpdaterChecking(false)
            setUpdaterError(t.checkUpdateFailed)
          })
      }

      const runUpdate = () => {
        if (updaterUpdating) return
        setUpdaterUpdating(true)
        setUpdaterError('')
        setUpdaterNotice('')
        fetch(`${api}/update`, {
          method: 'POST',
          headers: { 'x-dsh-plugin-update': '1', 'content-type': 'application/json' },
        })
          .then(safeJson)
          .then((resData) => {
            if (resData.error) throw new Error(resData.error.message || resData.error)
            const cur = resData.updatedVersion || (updaterStatus && updaterStatus.latestVersion) || ''
            const nextData = Object.assign({}, updaterStatus, { currentVersion: cur, updateAvailable: false })
            setUpdaterUpdating(false)
            setUpdaterStatus(nextData)
            setUpdaterNotice(t.updateSuccess + cur + (resData.restartRequired ? t.restartRequired : ''))
          })
          .catch((err) => {
            setUpdaterUpdating(false)
            setUpdaterError(t.updateFailed + (err.message || String(err)))
          })
      }

      return React.createElement('div', { style: { marginTop: 8 } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
          React.createElement('div', { style: { fontSize: 13, color: 'var(--dsw-alias-label-primary)' } },
            updaterStatus ? `v${updaterStatus.currentVersion}` : '',
            updaterStatus && updaterStatus.updateAvailable ? ` → v${updaterStatus.latestVersion}` : ''
          ),
          React.createElement('div', null,
            updaterStatus && updaterStatus.updateAvailable
              ? React.createElement('button', {
                  type: 'button',
                  className: 'dms-btn dms-btn-primary',
                  disabled: updaterUpdating,
                  onClick: runUpdate,
                }, updaterUpdating ? t.updating : t.updateNow)
              : React.createElement('button', {
                  type: 'button',
                  className: 'dms-btn',
                  disabled: updaterChecking,
                  onClick: checkUpdates,
                }, updaterChecking ? t.checkingUpdates : (updaterStatus ? t.upToDate : t.checkForUpdates))
          )
        ),
        updaterNotice ? React.createElement('div', { style: { color: 'var(--dsw-alias-state-success-primary)', marginTop: 8, fontSize: 12 } }, updaterNotice) : null,
        updaterError ? React.createElement('div', { style: { color: 'var(--dsw-alias-state-error-primary)', marginTop: 8, fontSize: 12 } }, updaterError) : null
      )
    }

    function ModelSyncSection({ ctx, props, includeIntro = true }) {
      const locale = useLocale(ctx)
      const baseDict = resolveLocaleDictionary(locale)
      const t = React.useMemo(() => createTranslator(ctx, props, baseDict), [ctx, props, locale])
      const [status, setStatus] = React.useState(null)
      const [provider, setProvider] = React.useState('')
      const [dryRun, setDryRun] = React.useState(true)
      const [removeMissing, setRemoveMissing] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState('')
      const [credentialStatus, setCredentialStatus] = React.useState(null)
      const [selectionProvider, setSelectionProvider] = React.useState('')
      const [selectionDraft, setSelectionDraft] = React.useState([])
      const [maxPriceInput, setMaxPriceInput] = React.useState('')
      const [capabilityFilter, setCapabilityFilter] = React.useState([])
      const [searchQuery, setSearchQuery] = React.useState('')
      const [debouncedSearchQuery, setDebouncedSearchQuery] = React.useState('')
      const [sortBy, setSortBy] = React.useState('name')

      React.useEffect(() => {
        const timer = setTimeout(() => { setDebouncedSearchQuery(searchQuery) }, 150)
        return () => clearTimeout(timer)
      }, [searchQuery])

      const [preview, setPreview] = React.useState(null)
      const [policyProvider, setPolicyProvider] = React.useState('')
      const [policyDraft, setPolicyDraft] = React.useState({
        include: '',
        exclude: '',
        requireCapabilities: '',
        denyCapabilities: '',
        enableCostFilter: false,
        maxPricePerMillion: '',
        enableContextFilter: false,
        minContextTokens: '',
      })
      const [pageSize, setPageSize] = React.useState(50)
      const [quickFilter, setQuickFilter] = React.useState({ context100k: false, cheap: false })
      const [selectedTag, setSelectedTag] = React.useState('all')
      const [tryState, setTryState] = React.useState({})
      const [batchTrying, setBatchTrying] = React.useState(false)
      const [batchSummary, setBatchSummary] = React.useState(null)

      const [aliasDraft, setAliasDraft] = React.useState({ alias: '', provider: '', model: '' })
      const [aliasMsg, setAliasMsg] = React.useState('')
      const [aliasErr, setAliasErr] = React.useState('')
      const [resolvedAliases, setResolvedAliases] = React.useState({})
      const [resolvingKey, setResolvingKey] = React.useState('')

      const [importText, setImportText] = React.useState('')
      const [importMsg, setImportMsg] = React.useState('')
      const [importErr, setImportErr] = React.useState('')
      const [showImportBox, setShowImportBox] = React.useState(false)

      const scope = React.useMemo(() => (ctx && ctx.configForms ? ctx.configForms.get(NS) : undefined), [ctx])
      const snapshot = React.useSyncExternalStore(
        React.useMemo(() => (cb) => (scope ? scope.subscribe(cb) : () => {}), [scope]),
        React.useCallback(() => (scope ? scope.getSnapshot() : { status: 'loading' }), [scope]),
        React.useCallback(() => ({ status: 'loading' }), [])
      )
      const snapStatus = snapshot?.status || 'loading'
      const stored = snapshot?.value || {}
      const isWritable = snapshot?.writable !== false && scope?.writable !== false
      const [schedDraft, setSchedDraft] = React.useState(null)
      const [webhookDraft, setWebhookDraft] = React.useState(null)
      const [webhookMsg, setWebhookMsg] = React.useState('')
      const [webhookErr, setWebhookErr] = React.useState('')
      const [webhookTesting, setWebhookTesting] = React.useState(false)
      const [schedMsg, setSchedMsg] = React.useState('')
      const [schedErr, setSchedErr] = React.useState('')

      const [reliabilityDraft, setReliabilityDraft] = React.useState(null)
      const [reliabilityMsg, setReliabilityMsg] = React.useState('')
      const [reliabilityErr, setReliabilityErr] = React.useState('')

      const [providerConfigDraft, setProviderConfigDraft] = React.useState({})
      const [providerConfigOpen, setProviderConfigOpen] = React.useState('')
      const [providerConfigMsg, setProviderConfigMsg] = React.useState('')
      const [providerConfigErr, setProviderConfigErr] = React.useState('')

      React.useEffect(() => {
        if (snapStatus === 'ready') {
          if (schedDraft === null) {
            setSchedDraft({
              scheduleEnabled: stored.scheduleEnabled ?? false,
              intervalMinutes: stored.intervalMinutes ?? 60,
              autoApply: stored.autoApply ?? false,
            })
          }
          if (webhookDraft === null) {
            setWebhookDraft({
              diffWebhookUrl: stored.diffWebhookUrl ?? '',
              diffWebhookSecretRef: stored.diffWebhookSecretRef ?? '',
              notifyOnModelAdded: stored.notifyOnModelAdded ?? true,
              notifyOnModelDeprecated: stored.notifyOnModelDeprecated ?? true,
              notifyOnPriceChanged: stored.notifyOnPriceChanged ?? true,
            })
          }
          if (reliabilityDraft === null) {
            setReliabilityDraft({
              requestTimeoutMs: stored.requestTimeoutMs ?? 15000,
              retryAttempts: stored.retryAttempts ?? 3,
              retryBaseDelayMs: stored.retryBaseDelayMs ?? 250,
              retryMaxDelayMs: stored.retryMaxDelayMs ?? 4000,
              concurrency: stored.concurrency ?? 4,
              circuitBreakerFailures: stored.circuitBreakerFailures ?? 3,
              circuitBreakerCooldownMinutes: stored.circuitBreakerCooldownMinutes ?? 5,
              ttlMinutes: stored.ttlMinutes ?? 0,
              lifecycleRetentionRuns: stored.lifecycleRetentionRuns ?? 20,
            })
          }
        }
      }, [snapStatus, stored, schedDraft, webhookDraft, reliabilityDraft])

      const saveWebhook = async () => {
        if (!scope || !webhookDraft) return
        if (!isWritable) {
          setWebhookErr(t.scopeReadOnly || 'Settings are read-only')
          return
        }
        setBusy(true); setWebhookErr(''); setWebhookMsg('')
        try {
          const results = await Promise.all([
            scope.set('diffWebhookUrl', webhookDraft.diffWebhookUrl || ''),
            scope.set('diffWebhookSecretRef', webhookDraft.diffWebhookSecretRef || ''),
            scope.set('notifyOnModelAdded', !!webhookDraft.notifyOnModelAdded),
            scope.set('notifyOnModelDeprecated', !!webhookDraft.notifyOnModelDeprecated),
            scope.set('notifyOnPriceChanged', !!webhookDraft.notifyOnPriceChanged),
          ])
          if (results.some((ok) => ok === false)) {
            setWebhookErr(t.saveFailed || 'Save rejected by settings service')
            return
          }
          setWebhookMsg(t.webhookSaved)
        } catch (e) {
          setWebhookErr(String(e?.message ?? e))
        } finally {
          setBusy(false)
        }
      }

      const testWebhook = async () => {
        if (!webhookDraft?.diffWebhookUrl) return
        setWebhookTesting(true); setWebhookErr(''); setWebhookMsg('')
        try {
          const res = await fetch(`${API}/webhook/test`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              url: webhookDraft.diffWebhookUrl,
              ...(webhookDraft.diffWebhookSecretRef ? { secretRef: webhookDraft.diffWebhookSecretRef } : {}),
            }),
          })
          const body = await safeJson(res)
          if (res.ok && body.ok) {
            setWebhookMsg(t.webhookSuccess)
          } else {
            setWebhookErr((t.webhookFailed || 'Webhook test failed: %s').replace('%s', body.error || `HTTP ${body.status || res.status}`))
          }
        } catch (e) {
          setWebhookErr((t.webhookFailed || 'Webhook test failed: %s').replace('%s', String(e?.message ?? e)))
        } finally {
          setWebhookTesting(false)
        }
      }

      const saveScheduler = async () => {
        if (!scope || !schedDraft) return
        if (!isWritable) {
          setSchedErr(t.scopeReadOnly || 'Settings are read-only')
          return
        }
        setBusy(true); setSchedErr(''); setSchedMsg('')
        try {
          const results = await Promise.all([
            scope.set('scheduleEnabled', !!schedDraft.scheduleEnabled),
            scope.set('intervalMinutes', Number(schedDraft.intervalMinutes) || 60),
            scope.set('autoApply', !!schedDraft.autoApply),
          ])
          if (results.some((ok) => ok === false)) {
            setSchedErr(t.saveFailed || 'Save rejected by settings service')
            return
          }
          setSchedMsg(t.schedulerSaved)
          load()
        } catch (e) {
          setSchedErr(String(e?.message ?? e))
        } finally {
          setBusy(false)
        }
      }

      const saveReliability = async () => {
        if (!scope || !reliabilityDraft) return
        if (!isWritable) {
          setReliabilityErr(t.scopeReadOnly || 'Settings are read-only')
          return
        }
        setBusy(true); setReliabilityErr(''); setReliabilityMsg('')
        try {
          const results = await Promise.all([
            scope.set('requestTimeoutMs', Number(reliabilityDraft.requestTimeoutMs) || 15000),
            scope.set('retryAttempts', Number(reliabilityDraft.retryAttempts) || 3),
            scope.set('retryBaseDelayMs', Number(reliabilityDraft.retryBaseDelayMs) || 250),
            scope.set('retryMaxDelayMs', Number(reliabilityDraft.retryMaxDelayMs) || 4000),
            scope.set('concurrency', Number(reliabilityDraft.concurrency) || 4),
            scope.set('circuitBreakerFailures', Number(reliabilityDraft.circuitBreakerFailures) || 3),
            scope.set('circuitBreakerCooldownMinutes', Number(reliabilityDraft.circuitBreakerCooldownMinutes) || 5),
            scope.set('ttlMinutes', Number(reliabilityDraft.ttlMinutes) || 0),
            scope.set('lifecycleRetentionRuns', Number(reliabilityDraft.lifecycleRetentionRuns) || 20),
          ])
          if (results.some((ok) => ok === false)) {
            setReliabilityErr(t.saveFailed || 'Save rejected by settings service')
            return
          }
          setReliabilityMsg(t.schedulerSaved)
        } catch (e) {
          setReliabilityErr(String(e?.message ?? e))
        } finally {
          setBusy(false)
        }
      }

      const openProviderConfig = (row) => {
        if (providerConfigOpen === row.provider) {
          setProviderConfigOpen('')
          return
        }
        setProviderConfigOpen(row.provider)
        setProviderConfigMsg('')
        setProviderConfigErr('')
        const pList = Array.isArray(stored.providers) ? stored.providers : []
        const pConf = pList.find((p) => p.provider === row.provider) || {}
        const aRegistry = stored.adapterRegistry && typeof stored.adapterRegistry === 'object' ? stored.adapterRegistry : {}
        const aConf = aRegistry[row.provider] || {}
        setProviderConfigDraft({
          enabled: pConf.enabled !== false,
          autoApply: !!pConf.autoApply,
          endpoint: aConf.endpoint || '',
        })
      }

      const saveProviderConfig = async (providerName) => {
        if (!scope) return
        if (!isWritable) {
          setProviderConfigErr(t.scopeReadOnly || 'Settings are read-only')
          return
        }
        setBusy(true); setProviderConfigErr(''); setProviderConfigMsg('')
        try {
          const pList = Array.isArray(stored.providers) ? [...stored.providers] : []
          const existingIdx = pList.findIndex((p) => p.provider === providerName)
          const updatedEntry = {
            ...(existingIdx >= 0 ? pList[existingIdx] : {}),
            provider: providerName,
            enabled: !!providerConfigDraft.enabled,
            autoApply: !!providerConfigDraft.autoApply,
          }
          if (existingIdx >= 0) pList[existingIdx] = updatedEntry
          else pList.push(updatedEntry)

          const aRegistry = { ...(stored.adapterRegistry && typeof stored.adapterRegistry === 'object' ? stored.adapterRegistry : {}) }
          aRegistry[providerName] = {
            ...(aRegistry[providerName] || {}),
            endpoint: (providerConfigDraft.endpoint || '').trim(),
          }

          const results = await Promise.all([
            scope.set('providers', pList),
            scope.set('adapterRegistry', aRegistry),
          ])
          if (results.some((ok) => ok === false)) {
            setProviderConfigErr(t.saveFailed || 'Save rejected by settings service')
            return
          }
          setProviderConfigMsg(t.schedulerSaved)
        } catch (e) {
          setProviderConfigErr(String(e?.message ?? e))
        } finally {
          setBusy(false)
        }
      }

      const doTry = (targetProvider, targetModel) => {
        const key = `${targetProvider}:${targetModel}`
        setTryState((current) => ({ ...current, [key]: { loading: true } }))
        fetch(`${API}/try`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: targetProvider, model: targetModel }) })
          .then(async (r) => { const b = await safeJson(r); return { ok: r.ok && b.ok !== false, latency: b.latencyMs, status: b.status, error: b.error } })
          .then((res) => { setTryState((current) => ({ ...current, [key]: { loading: false, ok: res.ok, latency: res.latency, status: res.status, error: res.error } })) })
          .catch((err) => { setTryState((current) => ({ ...current, [key]: { loading: false, ok: false, error: String(err?.message ?? err) } })) })
      }

      const runBatchTry = () => {
        if (!selectionProvider || !selectionDraft.length) return
        setBatchTrying(true)
        setError('')
        fetch(`${API}/batch-try`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ provider: selectionProvider, models: selectionDraft }),
        })
          .then(async (r) => {
            return safeJson(r)
          })
          .then((data) => {
            const next = { ...tryState }
            for (const res of data.results ?? []) {
              next[`${selectionProvider}:${res.model}`] = {
                ok: res.ok,
                latency: res.latencyMs,
                status: res.status,
                error: res.error,
                loading: false,
              }
            }
            setTryState(next)
            setBatchSummary(data.summary)
          })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBatchTrying(false))
      }

      const deselectUnreachable = () => {
        if (!selectionProvider) return
        setSelectionDraft((current) => current.filter((m) => {
          const probe = tryState[`${selectionProvider}:${m}`]
          return !probe || probe.ok !== false
        }))
      }

      const handleExport = () => {
        fetch(`${API}/export`)
          .then((r) => r.json())
          .then((data) => {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `dsh-model-sync-config-${new Date().toISOString().slice(0, 10)}.json`
            a.click()
            URL.revokeObjectURL(url)
          })
          .catch((e) => setError(String(e?.message ?? e)))
      }

      const handleImport = () => {
        if (!importText.trim()) return
        setBusy(true); setImportErr(''); setImportMsg('')
        try {
          const parsed = JSON.parse(importText)
          fetch(`${API}/import`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(parsed),
          })
            .then(async (r) => {
              return safeJson(r)
            })
            .then(() => {
              setImportMsg(t.importSuccess)
              setImportText('')
              setShowImportBox(false)
              load()
            })
            .catch((e) => setImportErr(t.importError.replace('%s', String(e?.message ?? e))))
            .finally(() => setBusy(false))
        } catch {
          setImportErr(t.importError.replace('%s', 'Invalid JSON syntax'))
          setBusy(false)
        }
      }

      const saveAlias = () => {
        if (!aliasDraft.alias.trim() || !aliasDraft.provider || !aliasDraft.model.trim()) return
        setBusy(true); setAliasErr(''); setAliasMsg('')
        fetch(`${API}/aliases`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ alias: aliasDraft.alias.trim(), provider: aliasDraft.provider, model: aliasDraft.model.trim() }),
        })
          .then(async (r) => {
            return safeJson(r)
          })
          .then(() => {
            setAliasDraft({ alias: '', provider: '', model: '' })
            setAliasMsg(t.schedulerSaved)
            load()
          })
          .catch((e) => setAliasErr(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const deleteAlias = (aliasName) => {
        setBusy(true)
        fetch(`${API}/aliases`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ alias: aliasName, action: 'delete' }),
        })
          .then(async (r) => {
            return safeJson(r)
          })
          .then(() => load())
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const resolveSmartAlias = (aliasName) => {
        setResolvingKey(aliasName)
        fetch(`${API}/aliases/resolve?alias=${encodeURIComponent(aliasName)}`)
          .then(safeJson)
          .then((res) => {
            setResolvedAliases((prev) => ({ ...prev, [aliasName]: res }))
          })
          .catch((e) => {
            setResolvedAliases((prev) => ({ ...prev, [aliasName]: { error: String(e?.message ?? e) } }))
          })
          .finally(() => setResolvingKey(''))
      }

      const load = () => {
        if (typeof document !== 'undefined' && document.hidden) return
        setError('')
        fetch(`${API}/status`)
          .then(safeJson)
          .then(setStatus)
          .catch((e) => setError(String(e?.message ?? e)))
        loadCredentials()
      }

      const loadCredentials = () => {
        fetch(`${API}/credentials`)
          .then(safeJson)
          .then(setCredentialStatus)
          .catch((err) => { console.debug('[dsh-model-sync] optional request failed', err) })
      }

      React.useEffect(() => { ensureStyles(); load() }, [])

      const execute = (targetProvider, options = {}) => {
        const effectiveDryRun = options.dryRun !== undefined ? options.dryRun : dryRun
        setBusy(true); setError(''); setPreview(null)
        fetch(`${API}/run`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: targetProvider, dryRun: effectiveDryRun, removeMissing }) })
          .then(safeJson)
          .then((body) => {
            setStatus(body)
            if (effectiveDryRun && body.results) setPreview(body.results)
            else {
              setPreview(null)
              load()
            }
          })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const checkHealth = (targetProvider) => {
        setBusy(true); setError('')
        fetch(`${API}/health`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: targetProvider }) })
          .then(safeJson)
          .then(setStatus)
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const checkCredentials = (targetProvider) => {
        setBusy(true); setError('')
        fetch(`${API}/credentials/check`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: targetProvider }) })
          .then(safeJson)
          .then((body) => { if (body.credentials) setCredentialStatus(body.credentials); load() })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const updateNotification = (id, action) => {
        setBusy(true); setError('')
        fetch(`${API}/notifications/${action}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) })
          .then(safeJson)
          .then(() => load())
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }


      const [probingProvider, setProbingProvider] = React.useState(null)
      const [probingAll, setProbingAll] = React.useState(false)
      const [verifiedCapabilities, setVerifiedCapabilities] = React.useState({})
      const [ollamaPs, setOllamaPs] = React.useState([])
      const [ollamaTags, setOllamaTags] = React.useState([])
      const [ollamaPullInput, setOllamaPullInput] = React.useState('')
      const [ollamaPullState, setOllamaPullState] = React.useState(null)

      const loadVerified = () => {
        fetch(`${API}/probe/verified`)
          .then(safeJson)
          .then((d) => { if (d?.verified) setVerifiedCapabilities(d.verified) })
          .catch((err) => { console.debug('[dsh-model-sync] optional request failed', err) })
      }

      const probeProviderCaps = (targetProvider, onlyNew = false) => {
        setProbingProvider(targetProvider)
        fetch(`${API}/probe/provider`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider: targetProvider, onlyNew }) })
          .then(safeJson)
          .then(() => { loadVerified(); load() })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setProbingProvider(null))
      }

      const probeAllCaps = (onlyNew = false) => {
        setProbingAll(true)
        fetch(`${API}/probe/all`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ onlyNew }) })
          .then(safeJson)
          .then(() => { loadVerified(); load() })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setProbingAll(false))
      }

      const loadOllama = () => {
        fetch(`${API}/ollama/ps`).then(safeJson).then((d) => { if (d?.running) setOllamaPs(d.running) }).catch((err) => { console.debug('[dsh-model-sync] optional request failed', err) })
        fetch(`${API}/ollama/tags`).then(safeJson).then((d) => { if (d?.models) setOllamaTags(d.models) }).catch((err) => { console.debug('[dsh-model-sync] optional request failed', err) })
      }

      React.useEffect(() => {
        if ((status?.providers ?? []).some((row) => row.provider === 'ollama')) loadOllama()
      }, [status])

      const pullOllamaModel = (name) => {
        if (!name) return
        fetch(`${API}/ollama/pull`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: name }) })
          .then(safeJson)
          .then((res) => {
            setOllamaPullState(res.status || { model: name, status: 'pulling', percent: 0 })
            const poll = setInterval(() => {
              fetch(`${API}/ollama/pull/status?model=${encodeURIComponent(name)}`)
                .then(safeJson)
                .then((st) => {
                  if (st?.status) {
                    setOllamaPullState(st.status)
                    if (st.status.done) {
                      clearInterval(poll)
                      loadOllama()
                      load()
                    }
                  }
                })
                .catch(() => clearInterval(poll))
            }, 1000)
          })
          .catch((e) => setError(String(e?.message ?? e)))
      }

      const unloadOllama = (name) => {
        fetch(`${API}/ollama/unload`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: name }) })
          .then(safeJson)
          .then(() => loadOllama())
          .catch((e) => setError(String(e?.message ?? e)))
      }

      const deleteOllama = (name) => {
        fetch(`${API}/ollama/delete`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: name }) })
          .then(safeJson)
          .then(() => { loadOllama(); load() })
          .catch((e) => setError(String(e?.message ?? e)))
      }

      const openSelection = (row) => {
        const available = row.availableModels ?? row.models ?? []
        const defaults = row.selectableModels ?? available
        closePolicy()
        setSelectionProvider(row.provider)
        setSelectionDraft(row.selectedModels?.length ? row.selectedModels : defaults.map((model) => model.id))
        setCapabilityFilter([])
        setSearchQuery('')
        setSortBy('name')
        setPageSize(50)
        setQuickFilter({ context100k: false, cheap: false })
        setBatchSummary(null)
      }

      const closeSelection = () => {
        setSelectionProvider('')
        setSelectionDraft([])
        setCapabilityFilter([])
        setSearchQuery('')
        setSortBy('name')
        setPageSize(50)
        setQuickFilter({ context100k: false, cheap: false })
        setBatchSummary(null)
      }

      const openPolicy = (row) => {
        const policy = status?.policies?.[row.provider] ?? row.policy ?? {}
        closeSelection()
        setPolicyProvider(row.provider)
        setPolicyDraft({
          include: (policy.include ?? []).join('\n'),
          exclude: (policy.exclude ?? []).join('\n'),
          requireCapabilities: Object.keys(policy.requireCapabilities ?? {}).join(', '),
          denyCapabilities: Object.keys(policy.denyCapabilities ?? {}).join(', '),
          enableCostFilter: !!policy.enableCostFilter,
          maxPricePerMillion: policy.maxPricePerMillion !== undefined ? String(policy.maxPricePerMillion) : '',
          enableContextFilter: !!policy.enableContextFilter,
          minContextTokens: policy.minContextTokens !== undefined ? String(policy.minContextTokens) : '',
        })
      }

      const closePolicy = () => {
        setPolicyProvider('')
        setPolicyDraft({
          include: '',
          exclude: '',
          requireCapabilities: '',
          denyCapabilities: '',
          enableCostFilter: false,
          maxPricePerMillion: '',
          enableContextFilter: false,
          minContextTokens: '',
        })
      }

      const splitLines = (value) => [...new Set(String(value ?? '').split(/\r?\n/).map((item) => item.trim()).filter(Boolean))]
      const splitValues = (value) => [...new Set(String(value ?? '').split(/[,\n]+/).map((item) => item.trim()).filter(Boolean))]
      const capabilityValues = (value) => Object.fromEntries(splitValues(value).map((key) => [key, true]))
      const validatePatterns = (patterns) => {
        for (const p of patterns) {
          try { new RegExp(p, 'i') } catch { return p }
        }
        return null
      }

      const savePolicy = () => {
        const includeList = splitLines(policyDraft.include)
        const excludeList = splitLines(policyDraft.exclude)
        const badInclude = validatePatterns(includeList)
        if (badInclude) { setError((t.invalidPattern || 'Invalid regex pattern: %s').replace('%s', badInclude)); return }
        const badExclude = validatePatterns(excludeList)
        if (badExclude) { setError((t.invalidPattern || 'Invalid regex pattern: %s').replace('%s', badExclude)); return }
        setBusy(true); setError('')
        const payload = {
          provider: policyProvider,
          include: includeList,
          exclude: excludeList,
          requireCapabilities: capabilityValues(policyDraft.requireCapabilities),
          denyCapabilities: capabilityValues(policyDraft.denyCapabilities),
          enableCostFilter: !!policyDraft.enableCostFilter,
          ...(policyDraft.enableCostFilter && policyDraft.maxPricePerMillion !== '' ? { maxPricePerMillion: Number(policyDraft.maxPricePerMillion) } : {}),
          enableContextFilter: !!policyDraft.enableContextFilter,
          ...(policyDraft.enableContextFilter && policyDraft.minContextTokens !== '' ? { minContextTokens: Number(policyDraft.minContextTokens) } : {}),
        }
        fetch(`${API}/policy`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
        })
          .then(safeJson)
          .then(() => { closePolicy(); return load() })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const saveSelection = () => {
        const row = rows.find((item) => item.provider === selectionProvider)
        const available = row?.availableModels ?? row?.models ?? []
        if (available.length > 0 && selectionDraft.length === 0) { setError(t.selectAtLeastOne); return }
        const models = selectionDraft.length === available.length ? [] : selectionDraft
        setBusy(true); setError('')
        fetch(`${API}/selection`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ provider: selectionProvider, models }),
        })
          .then(safeJson)
          .then((body) => { setStatus(body); closeSelection() })
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const rollback = (entry, targetProvider) => {
        if (!window.confirm(t.rollbackConfirm)) return
        setBusy(true); setError('')
        fetch(`${API}/history/rollback`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ historyId: entry.id, provider: targetProvider }),
        })
          .then(safeJson)
          .then(() => load())
          .catch((e) => setError(String(e?.message ?? e)))
          .finally(() => setBusy(false))
      }

      const isNewModel = (model, row) => {
        const added = status?.lastRun?.results?.find((r) => r.provider === row.provider)?.diff?.added || []
        const isAdded = added.some((m) => m.id === model.id)
        if (!isAdded) return false
        const finishedAt = status?.lastRun?.finishedAt
        if (!finishedAt) return false
        return (Date.now() - new Date(finishedAt).getTime()) < 7 * 24 * 60 * 60 * 1000
      }

      const rows = (status?.providers ?? []).filter((row) => row.configured)
      const selectedRow = rows.find((row) => row.provider === selectionProvider)
      const choices = selectedRow?.availableModels ?? selectedRow?.models ?? []

      const filteredChoices = React.useMemo(() => {
        const filteredChoicesBase = filterModelsByCapabilities(choices, capabilityFilter)
        const tokens = debouncedSearchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean)
        const searchedChoices = tokens.length ? filteredChoicesBase.filter((m) => {
          const haystack = (m.id + ' ' + (m.name || '') + ' ' + (m.aliases || []).join(' ') + ' ' + (m.tags || []).join(' ') + ' ' + (m.description || '')).toLowerCase()
          return tokens.every((tok) => haystack.includes(tok))
        }) : filteredChoicesBase
        const taggedChoices = selectedTag === 'all'
          ? searchedChoices
          : selectedTag === 'curated'
            ? searchedChoices.filter((m) => isCuratedModel(m))
            : searchedChoices.filter((m) => {
                const tags = (m.tags && m.tags.length > 0) ? m.tags : deriveModelTags(m)
                return tags.includes(selectedTag)
              })
        const quickFilteredChoices = taggedChoices.filter((m) => {
          if (quickFilter.context100k && (!m.contextWindow || m.contextWindow < 100000)) return false
          if (quickFilter.cheap) {
            const price = m.pricing?.inputPerToken
            if (typeof price !== 'number' || Number.isNaN(price)) return false
            if ((price * 1000000) > 1.0) return false
          }
          return true
        })
        return [...quickFilteredChoices].sort((a, b) => {
          if (sortBy === 'price') {
            const pa = a.pricing?.inputPerToken ?? Infinity
            const pb = b.pricing?.inputPerToken ?? Infinity
            return pa - pb
          }
          if (sortBy === 'context') return (b.contextWindow ?? 0) - (a.contextWindow ?? 0)
          if (sortBy === 'date') {
            const da = a.firstSeenAt ? new Date(a.firstSeenAt).getTime() : (a.createdAt ? new Date(a.createdAt).getTime() : 0)
            const db = b.firstSeenAt ? new Date(b.firstSeenAt).getTime() : (b.createdAt ? new Date(b.createdAt).getTime() : 0)
            return db - da
          }
          return (a.name || a.id || '').localeCompare(b.name || b.id || '')
        })
      }, [choices, capabilityFilter, debouncedSearchQuery, selectedTag, quickFilter, sortBy])

      const maxContext = React.useMemo(() => filteredChoices.reduce((max, m) => Math.max(max, m.contextWindow || 0), 0), [filteredChoices])
      const minPrice = React.useMemo(() => filteredChoices.reduce((min, m) => m.pricing?.inputPerToken !== undefined ? Math.min(min, m.pricing.inputPerToken) : min, Infinity), [filteredChoices])
      const availableCapabilities = [...new Set(choices.flatMap((model) => Object.entries(model?.capabilities ?? {}).filter(([, enabled]) => enabled === true).map(([key]) => key)))].sort()
      const visibleChoices = filteredChoices.slice(0, pageSize)
      const button = (label, onClick, variant) => React.createElement('button', { type: 'button', disabled: busy, onClick, className: 'dms-btn' + (variant ? ' dms-btn-' + variant : '') }, label)


      const renderWebhooks = () => {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, width: '100%' } },
          snapStatus === 'loading' ? React.createElement('small', null, t.loading) : null,
          snapStatus === 'unavailable' ? React.createElement('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t.scopeUnavailable) : null,
          webhookDraft ? React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 } },
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12 } },
              React.createElement('span', { style: { minWidth: 160 } }, t.diffWebhookUrl + ':'),
              React.createElement('input', {
                type: 'url',
                placeholder: 'https://example.com/webhook',
                value: webhookDraft.diffWebhookUrl,
                onChange: (e) => setWebhookDraft((d) => ({ ...d, diffWebhookUrl: e.target.value })),
                disabled: busy || webhookTesting,
                style: { flex: '1 1 240px', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'inherit' }
              })
            ),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12 } },
              React.createElement('span', { style: { minWidth: 160 } }, t.diffWebhookSecretRef + ':'),
              React.createElement('input', {
                type: 'text',
                placeholder: 'WEBHOOK_SECRET',
                value: webhookDraft.diffWebhookSecretRef,
                onChange: (e) => setWebhookDraft((d) => ({ ...d, diffWebhookSecretRef: e.target.value })),
                disabled: busy || webhookTesting,
                style: { flex: '1 1 240px', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'inherit' }
              })
            ),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } },
              React.createElement('input', { type: 'checkbox', checked: !!webhookDraft.notifyOnModelAdded, onChange: (e) => setWebhookDraft((d) => ({ ...d, notifyOnModelAdded: e.target.checked })), disabled: busy }),
              t.notifyOnModelAdded
            ),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } },
              React.createElement('input', { type: 'checkbox', checked: !!webhookDraft.notifyOnModelDeprecated, onChange: (e) => setWebhookDraft((d) => ({ ...d, notifyOnModelDeprecated: e.target.checked })), disabled: busy }),
              t.notifyOnModelDeprecated
            ),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } },
              React.createElement('input', { type: 'checkbox', checked: !!webhookDraft.notifyOnPriceChanged, onChange: (e) => setWebhookDraft((d) => ({ ...d, notifyOnPriceChanged: e.target.checked })), disabled: busy }),
              t.notifyOnPriceChanged
            ),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 } },
              button(t.saveWebhook, saveWebhook, 'primary'),
              button(webhookTesting ? t.webhookTesting : t.testWebhook, testWebhook, 'secondary'),
              webhookMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, webhookMsg) : null,
              webhookErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, webhookErr) : null
            )
          ) : null
        )
      }
      const renderNotifications = () => {
        const entries = status?.notifications ?? []
        if (entries.length === 0) return React.createElement('small', { style: { display: 'block', marginTop: 6 } }, t.noNotifications)
        return entries.map((item) => React.createElement('div', { key: item.id, style: { marginTop: 6 } },
          React.createElement('span', null, item.title + ': ' + item.message + ' · ' + (item.occurrences ?? 1) + '×'),
          item.readAt ? null : button(t.markRead, () => updateNotification(item.id, 'read')),
          item.acknowledgedAt ? null : button(t.acknowledge, () => updateNotification(item.id, 'acknowledge')),
          React.createElement('small', { style: { display: 'block', marginLeft: 12 } }, (item.providers ?? []).map((row) => row.provider + ': ' + row.status + (row.message ? ' · ' + row.message : '')).join('; '))))
      }

      const renderScheduler = () => {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, width: '100%' } },
          status?.scheduler ? React.createElement('small', { style: { display: 'block' } }, `${t.scheduler}: ${status.scheduler.active ? t.schedulerOn : t.schedulerOff}${status.scheduler.nextRunAt ? ` · ${t.nextRun}: ${new Date(status.scheduler.nextRunAt).toLocaleString()}` : ''}`) : null,
          snapStatus === 'loading' ? React.createElement('small', null, t.loading) : null,
          snapStatus === 'unavailable' ? React.createElement('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t.scopeUnavailable) : null,
          schedDraft ? React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 } },
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } }, React.createElement('input', { type: 'checkbox', checked: !!schedDraft.scheduleEnabled, onChange: (e) => setSchedDraft((d) => ({ ...d, scheduleEnabled: e.target.checked })), disabled: busy }), t.scheduleEnabled),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12 } }, React.createElement('span', { style: { minWidth: 140 } }, t.intervalMinutes + ':'), React.createElement('input', { type: 'number', min: 1, max: 1440, value: schedDraft.intervalMinutes, onChange: (e) => setSchedDraft((d) => ({ ...d, intervalMinutes: Math.max(1, Number(e.target.value) || 1) })), disabled: busy, style: { width: 90, padding: '4px 8px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'inherit' } })),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } }, React.createElement('input', { type: 'checkbox', checked: !!schedDraft.autoApply, onChange: (e) => setSchedDraft((d) => ({ ...d, autoApply: e.target.checked })), disabled: busy }), t.autoApplySchedule),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 } }, button(t.saveScheduler, saveScheduler, 'primary'), schedMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, schedMsg) : null, schedErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, schedErr) : null)
          ) : null
        )
      }

      const renderReliability = () => {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, width: '100%' } },
          snapStatus === 'loading' ? React.createElement('small', null, t.loading) : null,
          snapStatus === 'unavailable' ? React.createElement('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t.scopeUnavailable) : null,
          reliabilityDraft ? React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 4 } },
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.requestTimeoutMs + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.requestTimeoutMs,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, requestTimeoutMs: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.retryAttempts + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.retryAttempts,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, retryAttempts: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.concurrency + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.concurrency,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, concurrency: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.circuitBreakerFailures + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.circuitBreakerFailures,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, circuitBreakerFailures: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.circuitBreakerCooldownMinutes + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.circuitBreakerCooldownMinutes,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, circuitBreakerCooldownMinutes: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.ttlMinutes + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.ttlMinutes,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, ttlMinutes: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
              React.createElement('span', null, t.lifecycleRetentionRuns + ':'),
              React.createElement('input', {
                type: 'number',
                value: reliabilityDraft.lifecycleRetentionRuns,
                onChange: (e) => setReliabilityDraft((d) => ({ ...d, lifecycleRetentionRuns: Number(e.target.value) || 0 })),
                disabled: busy || !isWritable,
                className: 'dms-input',
              })
            ),
            React.createElement('div', { style: { gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 } },
              button(t.saveReliability, saveReliability, 'primary'),
              reliabilityMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, reliabilityMsg) : null,
              reliabilityErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, reliabilityErr) : null
            )
          ) : null
        )
      }

      const renderAliases = () => {
        const aliasMap = status?.aliases ?? {}
        const entries = Object.entries(aliasMap)
        const smartPresets = [
          { name: '@fast', label: t.aliasFastDesc },
          { name: '@cheap', label: t.aliasCheapDesc },
          { name: '@best-code', label: t.aliasBestCodeDesc },
        ]

        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, width: '100%' } },
          React.createElement('div', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)', marginBottom: 2 } }, t.virtualAliasDesc),
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
            smartPresets.map((p) => {
              const res = resolvedAliases[p.name]
              const isResolving = resolvingKey === p.name
              return React.createElement('div', { key: p.name, style: { display: 'flex', flexDirection: 'column', gap: 4, padding: '8px 10px', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 6, background: 'var(--dsw-alias-bg-layer-2)' } },
                React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                  React.createElement('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
                    React.createElement('strong', { style: { fontFamily: 'monospace', fontSize: 13, color: 'var(--dsw-alias-brand-primary)' } }, p.name),
                    React.createElement('span', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, p.label)
                  ),
                  button(isResolving ? t.resolvingAlias : t.resolveAlias, () => resolveSmartAlias(p.name), 'secondary')
                ),
                res ? (res.error ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, res.error)
                  : React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, `→ ${res.provider} / ${res.model} (${res.reason || res.strategy}${res.latencyMs ? ` · ${res.latencyMs}ms` : ''})`)) : null
              )
            })
          ),
          entries.length === 0 ? React.createElement('small', { style: { display: 'block', marginTop: 4 } }, t.noAliases) : entries.map(([aliasName, data]) => {
            const targetText = data.targets ? `${data.targets.length} fallback targets` : data.strategy ? `strategy: ${data.strategy}` : `${data.provider} / ${data.model}`
            return React.createElement('div', { key: aliasName, className: 'dms-row', style: { justifyContent: 'space-between', padding: '6px 10px', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 6, background: 'var(--dsw-alias-bg-layer-2)' } },
              React.createElement('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
                React.createElement('strong', { style: { fontFamily: 'monospace', fontSize: 13 } }, aliasName),
                React.createElement('span', { style: { color: 'var(--dsw-alias-label-secondary)', fontSize: 12 } }, `→ ${targetText}`)
              ),
              button(t.removeAlias, () => deleteAlias(aliasName), 'danger')
            )
          }),
          React.createElement('div', { className: 'dms-row', style: { marginTop: 8, gap: 8 } },
            React.createElement('input', {
              className: 'dms-input',
              placeholder: t.aliasPlaceholder,
              value: aliasDraft.alias,
              onChange: (e) => setAliasDraft((d) => ({ ...d, alias: e.target.value })),
              style: { flex: '1 1 140px' }
            }),
            React.createElement('select', {
              className: 'dms-input',
              value: aliasDraft.provider,
              onChange: (e) => setAliasDraft((d) => ({ ...d, provider: e.target.value, model: '' })),
              style: { flex: '1 1 120px' }
            },
              React.createElement('option', { value: '' }, `-- ${t.targetProvider} --`),
              rows.map((r) => React.createElement('option', { key: r.provider, value: r.provider }, r.provider))
            ),
            React.createElement('input', {
              className: 'dms-input',
              placeholder: t.targetModel,
              value: aliasDraft.model,
              onChange: (e) => setAliasDraft((d) => ({ ...d, model: e.target.value })),
              style: { flex: '1 1 140px' }
            }),
            button(t.addAlias, saveAlias, 'primary')
          ),
          aliasMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, aliasMsg) : null,
          aliasErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, aliasErr) : null
        )
      }

      const renderExportImport = () => {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, width: '100%' } },
          React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
            button(t.exportConfig, handleExport),
            button(t.importConfig, () => setShowImportBox((v) => !v)),
            importMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, importMsg) : null,
            importErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, importErr) : null
          ),
          showImportBox ? React.createElement('div', { className: 'dms-editor', style: { marginTop: 6 } },
            React.createElement('textarea', {
              rows: 4,
              value: importText,
              onChange: (e) => setImportText(e.target.value),
              placeholder: t.importPlaceholder,
              style: { width: '100%', fontFamily: 'monospace', fontSize: 12 }
            }),
            React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 6 } },
              button(t.apply, handleImport, 'primary'),
              button(t.cancel, () => { setShowImportBox(false); setImportErr('') })
            )
          ) : null
        )
      }

      const renderHistory = () => {
        const entries = status?.history ?? []
        if (entries.length === 0) return React.createElement('small', { style: { display: 'block', marginTop: 6 } }, t.noHistory)
        return entries.map((entry) => React.createElement('details', { key: entry.id, style: { marginTop: 6 } },
          React.createElement('summary', null, `${t.historyRun} #${entry.version} · ${new Date(entry.finishedAt).toLocaleString()}`),
          (entry.providers ?? []).map((item) => {
            const counts = item.counts ?? {}
            const names = (items) => (items ?? []).map((model) => model?.after?.id ?? model?.id).filter(Boolean).join(', ')
            const details = `+ ${names(item.diff?.added)}; - ${names(item.diff?.removed)}; ⇄ ${(item.diff?.renamed ?? []).map((pair) => `${pair.before?.id} → ${pair.after?.id}`).join(', ')}; ~ ${(item.diff?.changed ?? []).map((pair) => pair.after?.id).join(', ')}`
            return React.createElement('div', { key: item.provider, style: { margin: '6px 0 6px 12px' } },
              React.createElement('span', null, `${item.provider}: ${item.status} · +${counts.added ?? 0} ${t.diffAdded}, -${counts.removed ?? 0} ${t.diffRemoved}, ${counts.renamed ?? 0} ${t.diffRenamed}, ${counts.changed ?? 0} ${t.diffChanged}`),
              item.hasRollback ? button(t.rollback, () => rollback(entry, item.provider), 'danger') : null,
              React.createElement('small', { style: { display: 'block', marginTop: 4 } }, details))
          })))
      }

      return React.createElement('div', { className: 'dms-wrap' },
        includeIntro ? React.createElement('p', null, t.desc) : null,
        React.createElement('div', { className: 'dms-toolbar' },
          React.createElement('select', { value: provider, onChange: (e) => setProvider(e.target.value) },
            React.createElement('option', { value: '' }, t.all),
            rows.map((row) => React.createElement('option', { key: row.provider, value: row.provider }, row.provider))
          ),
          React.createElement('label', { style: { marginLeft: 12 } }, React.createElement('input', { type: 'checkbox', checked: dryRun, onChange: (e) => setDryRun(e.target.checked) }), ` ${t.dryRun}`),
          React.createElement('label', { style: { marginLeft: 12 } }, React.createElement('input', { type: 'checkbox', checked: removeMissing, onChange: (e) => setRemoveMissing(e.target.checked) }), ` ${t.removeMissing}`)
        ),
        React.createElement('div', { className: 'dms-actions' },
          button(t.refresh, load),
          button(t.refreshAll, () => execute(undefined)),
          button(dryRun ? t.run : t.apply, () => execute(provider || undefined), dryRun ? undefined : 'primary'),
          button(t.health, () => checkHealth(provider || undefined)),
          button(t.checkCredentials, () => checkCredentials(provider || undefined)),
          button(probingAll ? '⏳ ' + (t.probingInProgress || 'Verifying…') : (t.probeAll || '🔍 Verify All'), () => probeAllCaps(false)),
          button(t.probeNewOnly || '⚡ Verify New', () => probeAllCaps(true))
        ),
        busy ? React.createElement('span', null, t.running) : null,
        error ? React.createElement('div', { className: 'dms-alert dms-alert-bad' }, error) : null,
        preview ? React.createElement('div', { className: 'dms-editor' },
          React.createElement('strong', null, t.previewTitle),
          preview.length === 0 ? React.createElement('small', null, t.previewNone) : preview.map((item) => {
            const counts = item.counts ?? {}
            const names = (items) => (items ?? []).map((model) => model?.after?.id ?? model?.id).filter(Boolean).join(', ')
            const details = `+ ${names(item.diff?.added)}; - ${names(item.diff?.removed)}; ⇄ ${(item.diff?.renamed ?? []).map((pair) => `${pair.before?.id} → ${pair.after?.id}`).join(', ')}; ~ ${(item.diff?.changed ?? []).map((pair) => pair.after?.id).join(', ')}`
            return React.createElement('div', { key: item.provider, style: { margin: '4px 0' } },
              React.createElement('span', null, `${item.provider}: ${item.status} · +${counts.added ?? 0} ${t.previewAdded}, -${counts.removed ?? 0} ${t.previewRemoved}, ${counts.changed ?? 0} ${t.previewChanged}`),
              React.createElement('small', { style: { display: 'block', marginLeft: 8 } }, details)
            )
          }),
          React.createElement('div', { style: { marginTop: 8 } },
            button(t.previewApply, () => execute(provider || undefined, { dryRun: false }), 'primary'),
            button(t.previewDismiss, () => setPreview(null))
          )
        ) : null,
        status?.lastRun ? React.createElement('small', null, `${t.lastRun}: ${new Date(status.lastRun.finishedAt).toLocaleString()}`) : null,
        rows.length === 0 ? React.createElement('p', null, t.noProviders) : rows.map((row) => {
          const latestRun = status?.lastRun?.results?.find((item) => item.provider === row.provider)
          const addedCount = latestRun?.status === 'ok' ? (latestRun.diff?.added?.length ?? 0) : 0
          const count = row.models?.length ?? 0
          const availableCount = row.availableModels?.length ?? count
          const staleCount = row.staleModels?.length ?? 0
          const deprecatedCount = row.deprecatedModels?.length ?? 0
          const cachedHours = row.cachedAt ? Math.round((Date.now() - new Date(row.cachedAt).getTime()) / 3600000) : null
          const isStaleDiscovery = row.staleDiscovery === true
          const metaBadges = []
          if (cachedHours !== null) metaBadges.push(t.cacheHoursAgo.replace('%d', cachedHours))
          if (staleCount > 0) metaBadges.push(`${staleCount} ${t.stale}`)
          if (deprecatedCount > 0) metaBadges.push(`${deprecatedCount} ${t.deprecated}`)
          const modelSummary = count === availableCount ? `${count} ${t.selected}` : `${count}/${availableCount} ${t.selected}`
          const healthBadge = row.health?.status ? React.createElement('span', { className: 'dms-badge ' + (row.health.status === 'ok' ? 'dms-badge-ok' : row.health.status === 'dormant' ? 'dms-badge-warn' : 'dms-badge-bad') }, row.health.status === 'ok' ? t.healthOk : row.health.status === 'dormant' ? t.healthDormant : t.healthError) : null
          const staleBadge = isStaleDiscovery ? React.createElement('span', { className: 'dms-badge dms-badge-warn' }, t.stale) : null
          const providerCard = React.createElement('div', { key: row.provider, className: 'dms-provider' },
            React.createElement('span', null,
              React.createElement('strong', null, row.provider),
              ` · ${row.configured ? t.ok : t.dormant} · ${modelSummary}`,
              metaBadges.length ? ` · ${metaBadges.join(' · ')}` : '',
              ' ', healthBadge, ' ', staleBadge
            ),
            button(t.selectModels, () => openSelection(row)),
            button(t.policy, () => openPolicy(row)),
            button(t.providerSettings || 'Configure', () => openProviderConfig(row)),
            button(probingProvider === row.provider ? '⏳' : (t.probeCapabilities || '🔍 Capabilities'), () => probeProviderCaps(row.provider))
          )

          const providerConfigEditor = providerConfigOpen === row.provider ? React.createElement('div', { className: 'dms-editor' },
            React.createElement('strong', null, `${t.providerSettings}: ${row.provider}`),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, margin: '8px 0' } },
              React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } },
                React.createElement('input', {
                  type: 'checkbox',
                  checked: !!providerConfigDraft.enabled,
                  onChange: (e) => setProviderConfigDraft((d) => ({ ...d, enabled: e.target.checked })),
                  disabled: busy || !isWritable
                }),
                t.enableProvider
              ),
              React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, cursor: 'pointer' } },
                React.createElement('input', {
                  type: 'checkbox',
                  checked: !!providerConfigDraft.autoApply,
                  onChange: (e) => setProviderConfigDraft((d) => ({ ...d, autoApply: e.target.checked })),
                  disabled: busy || !isWritable
                }),
                t.providerAutoApply
              ),
              React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
                React.createElement('span', null, t.customEndpoint + ':'),
                React.createElement('input', {
                  type: 'text',
                  placeholder: 'https://api.example.com/v1',
                  value: providerConfigDraft.endpoint || '',
                  onChange: (e) => setProviderConfigDraft((d) => ({ ...d, endpoint: e.target.value })),
                  disabled: busy || !isWritable,
                  className: 'dms-input'
                })
              ),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 } },
                button(t.saveProvider, () => saveProviderConfig(row.provider), 'primary'),
                button(t.cancel, () => setProviderConfigOpen('')),
                providerConfigMsg ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-success-primary)' } }, providerConfigMsg) : null,
                providerConfigErr ? React.createElement('small', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, providerConfigErr) : null
              )
            )
          ) : null


          const ollamaPanel = (row.provider === 'ollama') ? React.createElement('div', { style: { marginTop: 10, padding: '10px 12px', background: 'var(--dsw-alias-bg-layer-2)', borderRadius: 8, border: '1px solid var(--dsw-alias-border-l1)' } },
            React.createElement('div', { style: { fontWeight: 600, marginBottom: 8 } }, t.ollamaHubTitle || '🦙 Ollama Local Models Hub'),
            React.createElement('div', { style: { display: 'flex', gap: 6, marginBottom: 8 } },
              React.createElement('input', {
                type: 'text',
                placeholder: t.ollamaPullPlaceholder || 'e.g. llama3.2:3b',
                value: ollamaPullInput,
                onChange: (e) => setOllamaPullInput(e.target.value),
                style: { flex: 1, padding: '4px 8px', borderRadius: 4, border: '1px solid var(--dsw-alias-border-l2)' }
              }),
              button(t.ollamaPullBtn || '⬇ Pull', () => pullOllamaModel(ollamaPullInput.trim()), 'primary')
            ),
            ollamaPullState && !ollamaPullState.done ? React.createElement('div', { style: { margin: '6px 0', fontSize: 12 } },
              `Downloading ${ollamaPullState.model}: ${ollamaPullState.status || ''} ${ollamaPullState.percent || 0}% (${ollamaPullState.completedFormatted || ''} / ${ollamaPullState.totalFormatted || ''})`,
              React.createElement('div', { style: { width: '100%', height: 6, background: 'var(--dsw-alias-border-l2)', borderRadius: 3, overflow: 'hidden', marginTop: 4 } },
                React.createElement('div', { style: { width: `${ollamaPullState.percent || 0}%`, height: '100%', background: 'var(--dsw-alias-state-business-primary)' } })
              )
            ) : null,
            ollamaTags.length > 0 ? React.createElement('div', { style: { marginTop: 8 } },
              React.createElement('small', { style: { fontWeight: 600, display: 'block', marginBottom: 4 } }, t.ollamaInstalled || 'Installed Local Models'),
              ollamaTags.map((m) => React.createElement('div', { key: m.name || m.model, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '3px 0', fontSize: 12 } },
                React.createElement('span', null, [m.name || m.model, m.sizeFormatted, m.details?.quantizationLevel].filter(Boolean).join(' | ')),
                button(t.ollamaDeleteBtn || 'Delete', () => deleteOllama(m.name || m.model), 'danger')
              ))
            ) : null,
            ollamaPs.length > 0 ? React.createElement('div', { style: { marginTop: 8 } },
              React.createElement('small', { style: { fontWeight: 600, display: 'block', marginBottom: 4 } }, t.ollamaRunningVram || 'Active in VRAM (GPU):'),
              ollamaPs.map((rm) => React.createElement('div', { key: rm.name, style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '3px 0', fontSize: 12 } },
                React.createElement('span', null, `⚡ ${rm.name} · VRAM: ${rm.sizeVramFormatted}`),
                button(t.ollamaUnloadBtn || '⏏ Unload', () => unloadOllama(rm.name))
              ))
            ) : React.createElement('small', { style: { display: 'block', color: 'var(--dsw-alias-label-secondary)', margin: '4px 0' } }, t.ollamaNoRunning || 'No models currently in VRAM')
          ) : null

          const selectionEditor = selectionProvider === row.provider ? React.createElement('div', { className: 'dms-editor' },
            React.createElement('strong', null, `${t.selectModels}: ${selectionProvider}`),
            React.createElement('div', { style: { display: 'flex', gap: 8, margin: '8px 0', flexWrap: 'wrap' } },
              React.createElement('input', { placeholder: t.searchPlaceholder, value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), style: { flex: '1 1 160px', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)' } }),
              React.createElement('select', { value: sortBy, onChange: (e) => setSortBy(e.target.value), style: { padding: '6px 8px', borderRadius: 6 } },
                React.createElement('option', { value: 'name' }, t.sortName),
                React.createElement('option', { value: 'price' }, t.sortPrice),
                React.createElement('option', { value: 'context' }, t.sortContext),
                React.createElement('option', { value: 'date' }, t.sortDate)
              )
            ),
            React.createElement('div', { style: { display: 'flex', gap: 6, margin: '6px 0', flexWrap: 'wrap' } },
              React.createElement('button', { type: 'button', className: 'dms-btn', style: quickFilter.context100k ? { borderColor: 'var(--dsw-alias-brand-primary)', background: 'var(--dsw-alias-bg-layer-2)' } : {}, onClick: () => setQuickFilter((f) => ({ ...f, context100k: !f.context100k })) }, (quickFilter.context100k ? '✓ ' : '') + t.filterContext100k),
              React.createElement('button', { type: 'button', className: 'dms-btn', style: quickFilter.cheap ? { borderColor: 'var(--dsw-alias-brand-primary)', background: 'var(--dsw-alias-bg-layer-2)' } : {}, onClick: () => setQuickFilter((f) => ({ ...f, cheap: !f.cheap })) }, (quickFilter.cheap ? '✓ ' : '') + t.filterCheap)
            ),
            React.createElement('div', { style: { margin: '8px 0' } },
              choices.length === 0 ? React.createElement('small', null, t.noModels) : React.createElement(React.Fragment, null,
                availableCapabilities.length > 0 ? React.createElement('div', { style: { marginBottom: 8 } },
                  React.createElement('strong', null, t.capabilityFilter),
                  availableCapabilities.map((capability) => React.createElement('label', { key: capability, style: { display: 'inline-block', marginLeft: 8 } },
                    React.createElement('input', { type: 'checkbox', checked: capabilityFilter.includes(capability), onChange: (e) => setCapabilityFilter((current) => e.target.checked ? [...current, capability] : current.filter((item) => item !== capability)) }),
                    ' ' + (CAPABILITY_LABELS[capability]?.[locale] ?? capability)
                  ))
                ) : React.createElement('small', { style: { display: 'block', marginBottom: 8 } }, t.noCapabilities),
                React.createElement('div', { style: { display: 'flex', gap: 6, margin: '8px 0', flexWrap: 'wrap', alignItems: 'center' } },
                  React.createElement('span', { style: { fontSize: 12, fontWeight: 'bold', color: 'var(--dsw-alias-label-secondary)' } }, t.presetsLabel),
                  button(t.presetFlagships, () => setSelectionDraft(applyPresetSelection(choices, 'flagships')), 'primary'),
                  button(t.presetCoding, () => setSelectionDraft(applyPresetSelection(choices, 'coding'))),
                  button(t.presetLongContext, () => setSelectionDraft(applyPresetSelection(choices, 'longContext'))),
                  button(t.presetVision, () => setSelectionDraft(applyPresetSelection(choices, 'vision')))
                ),
                React.createElement('div', { style: { display: 'flex', gap: 6, margin: '6px 0', flexWrap: 'wrap', alignItems: 'center' } },
                  button(t.selectAllFiltered, () => { const ids = new Set(selectionDraft); for (const m of filteredChoices) ids.add(m.id); setSelectionDraft([...ids]) }),
                  button(t.deselectAllFiltered, () => { const filterSet = new Set(filteredChoices.map((m) => m.id)); setSelectionDraft(selectionDraft.filter((id) => !filterSet.has(id))) }),
                  button(t.invertFiltered, () => { setSelectionDraft(invertSelection(filteredChoices, selectionDraft)) }),
                  React.createElement('span', { style: { marginLeft: 8, fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, t.filterByPrice),
                  React.createElement('input', {
                    type: 'number',
                    placeholder: '5.00',
                    value: maxPriceInput,
                    onChange: (e) => setMaxPriceInput(e.target.value),
                    style: { width: 65, padding: '2px 6px', fontSize: 12, borderRadius: 4, border: '1px solid var(--dsw-alias-border-l2)' }
                  }),
                  button(t.applyPriceLimit, () => {
                    const limit = parseFloat(maxPriceInput)
                    if (!Number.isFinite(limit) || limit < 0) return
                    setSelectionDraft((cur) => filterSelectionByMaxPrice(choices, cur, limit))
                  })
                ),
                React.createElement('div', { style: { display: 'flex', gap: 6, margin: '6px 0', flexWrap: 'wrap', alignItems: 'center' } },
                  button(batchTrying ? t.batchTryRunning : t.batchTry, runBatchTry),
                  batchSummary && batchSummary.unreachable > 0 ? button(t.batchTryDeselectUnreachable, deselectUnreachable, 'danger') : null,
                  batchSummary ? React.createElement('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t.batchTryResults.replace('%d', batchSummary.reachable).replace('%d', batchSummary.total)) : null
                ),
                React.createElement('small', { style: { display: 'block', marginBottom: 8 } }, `${filteredChoices.length}/${choices.length} ${t.capabilityCount}`),
                React.createElement('div', { style: { display: 'flex', gap: 6, margin: '8px 0', flexWrap: 'wrap', alignItems: 'center' } },
                  [
                    { id: 'all', label: t.tagAll || 'All' },
                    { id: 'curated', label: t.tagCurated || '⭐ Curated' },
                    { id: 'reasoning', label: t.tagReasoning || '🧠 Reasoning' },
                    { id: 'coding', label: t.tagCoding || '💻 Coding' },
                    { id: 'fast', label: t.tagFast || '⚡ Fast' },
                    { id: 'vision', label: t.tagVision || '👁️ Vision' },
                    { id: 'long-context', label: t.tagLongContext || '📜 128k+' },
                  ].map((pill) => React.createElement('button', {
                    key: pill.id,
                    type: 'button',
                    className: 'dms-pill' + (selectedTag === pill.id ? ' dms-pill-active' : ''),
                    onClick: () => setSelectedTag(pill.id),
                  }, pill.label))
                ),
                visibleChoices.map((model) => {
                  const deprecationDays = (() => {
                    const d = model.lifecycle?.deprecationDate
                    if (!d) return null
                    const diff = new Date(d).getTime() - Date.now()
                    return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0
                  })()
                  const radar = status?.latencyRadar?.radar?.find((r) => r.provider === row.provider && r.model === model.id)
                  const probe = tryState[`${row.provider}:${model.id}`] || (radar ? { ok: radar.ok, latency: radar.latencyMs, ttftMs: radar.ttftMs, sparkline: radar.sparkline, status: radar.status } : null)
                  return React.createElement('label', { key: model.id, style: { display: 'block', margin: '4px 0', padding: '4px 6px', borderRadius: 6, background: isNewModel(model, row) ? 'var(--dsw-alias-bg-layer-2)' : 'transparent' } },
                    React.createElement('input', { type: 'checkbox', checked: selectionDraft.includes(model.id), onChange: (e) => setSelectionDraft((current) => e.target.checked ? [...current, model.id] : current.filter((id) => id !== model.id)) }),
                    ` ${model.name ?? model.id} (${model.id})`,
                    isNewModel(model, row) ? React.createElement('span', { style: { marginLeft: 6, fontSize: 11, padding: '1px 5px', borderRadius: 4, background: 'var(--dsw-alias-state-business-primary)', color: 'white' } }, 'NEW') : null,
                    deprecationDays !== null ? React.createElement('span', { style: { marginLeft: 6, fontSize: 10, padding: '1px 5px', borderRadius: 4, background: 'var(--dsw-alias-state-warn-primary)', color: 'white' } }, deprecationDays > 0 ? t.deprecatesIn.replace('%d', deprecationDays) : t.deprecated) : null,
                    (model.contextWindow || model.maxOutputTokens || model.maxTokens) ? React.createElement('span', {
                      style: {
                        marginLeft: 6,
                        fontSize: 11,
                        padding: '1px 5px',
                        borderRadius: 4,
                        background: 'var(--dsw-alias-bg-layer-2)',
                        border: '1px solid var(--dsw-alias-border-l1)',
                        color: 'var(--dsw-alias-label-secondary)',
                      },
                      title: `${t.contextIn || 'In'}: ${model.contextWindow || '?'} | ${t.contextOut || 'Out'}: ${model.maxOutputTokens || model.maxTokens || '?'}`
                    }, `${t.contextIn || 'In'}: ${formatTokens(model.contextWindow)} | ${t.contextOut || 'Out'}: ${formatTokens(model.maxOutputTokens || model.maxTokens)}`) : null,
                    (model.reasoningConfig?.supportsReasoning || model.capabilities?.reasoning) ? React.createElement('span', {
                      style: {
                        marginLeft: 6,
                        fontSize: 11,
                        padding: '1px 5px',
                        borderRadius: 4,
                        background: 'var(--dsw-alias-state-business-secondary, var(--dsw-alias-bg-layer-2))',
                        color: 'var(--dsw-alias-state-business-primary)',
                        border: '1px solid var(--dsw-alias-border-l1)',
                      },
                      title: model.reasoningConfig?.paramFormat ? `Reasoning format: ${model.reasoningConfig.paramFormat}` : 'Reasoning supported'
                    }, `🧠 ${model.reasoningConfig?.paramFormat || 'reasoning'}`) : null,
                    (model.contextWindow && maxContext > 0 && model.contextWindow >= maxContext) ? React.createElement('span', { style: { marginLeft: 4, fontSize: 10, padding: '1px 4px', borderRadius: 3, background: 'var(--dsw-alias-state-warn-primary)', color: 'white' } }, '★') : null,
                    (model.pricing && minPrice !== Infinity && model.pricing.inputPerToken === minPrice) ? React.createElement('span', { style: { marginLeft: 4, fontSize: 10, padding: '1px 4px', borderRadius: 3, background: 'var(--dsw-alias-state-success-primary)', color: 'white' } }, '$') : null,
                    (() => {
                      const modelTags = (model.tags && model.tags.length > 0) ? model.tags : deriveModelTags(model)
                      if (!modelTags || modelTags.length === 0) return null
                      return React.createElement('span', { style: { marginLeft: 6, display: 'inline-flex', gap: 3, verticalAlign: 'middle' } },
                        modelTags.map((tag) => React.createElement('span', {
                          key: tag,
                          style: {
                            fontSize: 10,
                            padding: '0 4px',
                            borderRadius: 3,
                            background: 'var(--dsw-alias-bg-layer-2)',
                            border: '1px solid var(--dsw-alias-border-l1)',
                            color: 'var(--dsw-alias-label-secondary)',
                          }
                        }, tag === 'coding' ? '💻 coding' : tag === 'reasoning' ? '🧠 reasoning' : tag === 'fast' ? '⚡ fast' : tag === 'vision' ? '👁️ vision' : tag === 'long-context' ? '📜 128k+' : tag))
                      )
                    })(),
                    (() => {
                      const ver = verifiedCapabilities?.[`${row.provider}:${model.id}`]?.verified
                      if (!ver) return null
                      return React.createElement('span', { style: { marginLeft: 6, display: 'inline-flex', gap: 3, verticalAlign: 'middle' } },
                        ver.tools ? React.createElement('span', { className: 'dms-badge-verified' }, '✔ Tools') : null,
                        ver.vision ? React.createElement('span', { className: 'dms-badge-verified' }, '✔ Vision') : null,
                        ver.jsonSchema ? React.createElement('span', { className: 'dms-badge-verified' }, '✔ JSON') : null,
                        ver.developerRole ? React.createElement('span', { className: 'dms-badge-verified' }, '✔ DevRole') : null
                      )
                    })(),
                    model.pricing ? React.createElement('small', { style: { marginLeft: 6, color: 'var(--dsw-alias-label-secondary)', fontSize: 11 } }, `in $${(model.pricing.inputPerToken * 1000000).toFixed(2)}/1M` + (model.pricing.cacheReadPerToken !== undefined ? ` / cache $${(model.pricing.cacheReadPerToken * 1000000).toFixed(2)}` : '') + (model.pricing.outputPerToken !== undefined ? ` / out $${(model.pricing.outputPerToken * 1000000).toFixed(2)}` : '')) : null,
                    model.description ? React.createElement('small', { title: model.description, style: { display: 'block', marginLeft: 22, color: 'var(--dsw-alias-label-secondary)', fontSize: 11 } }, model.description.slice(0, 120)) : null,
                    row.baseURL || row.api ? React.createElement('a', { href: (row.baseURL || '') + '/models/' + encodeURIComponent(model.id), target: '_blank', rel: 'noopener', style: { marginLeft: 8, fontSize: 11 } }, 'docs') : null,
                    React.createElement('button', { type: 'button', onClick: (e) => { e.preventDefault(); doTry(row.provider, model.id) }, style: { marginLeft: 8, fontSize: 11, padding: '1px 6px', borderRadius: 4 } }, (probe && probe.loading) ? '…' : '▶'),
                    probe && !probe.loading ? React.createElement('span', {
                      className: 'dms-badge ' + (probe.ok ? (classifySpeedTier(probe.latency, probe.ok) === 'lightning' ? 'dms-tier-lightning' : classifySpeedTier(probe.latency, probe.ok) === 'fast' ? 'dms-tier-fast' : 'dms-tier-moderate') : 'dms-badge-bad'),
                      style: { marginLeft: 6 },
                      title: probe.ttftMs ? `TTFT: ${probe.ttftMs}ms | Latency: ${probe.latency}ms` : (probe.latency ? `${probe.latency}ms` : undefined)
                    },
                      (classifySpeedTier(probe.latency, probe.ok) === 'lightning' ? '⚡ ' : classifySpeedTier(probe.latency, probe.ok) === 'fast' ? '🟢 ' : classifySpeedTier(probe.latency, probe.ok) === 'moderate' ? '🟡 ' : '🔴 ') +
                      (probe.ok ? `${probe.latency}ms` : (probe.error || probe.status || 'offline')) +
                      (probe.sparkline ? ` ${probe.sparkline}` : '')
                    ) : null
                  )
                }),
                filteredChoices.length > pageSize ? React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0' } },
                  button(t.showMore.replace('%d', Math.min(50, filteredChoices.length - pageSize)), () => setPageSize((s) => s + 50)),
                  React.createElement('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t.showingCount.replace('%d', visibleChoices.length).replace('%d', filteredChoices.length))
                ) : null
              )
            ),
            React.createElement('small', null, t.pickerNote),
            React.createElement('div', { style: { marginTop: 8 } },
              button(t.allModels, () => setSelectionDraft(choices.map((model) => model.id))),
              button(t.saveSelection, saveSelection, 'primary'),
              button(t.cancel, closeSelection)
            )
          ) : null

          const policyEditor = policyProvider === row.provider ? React.createElement('div', { className: 'dms-editor' },
            React.createElement('strong', null, `${t.policy}: ${policyProvider}`),
            React.createElement('label', { style: { display: 'block', marginTop: 8 } }, t.policyInclude,
              React.createElement('textarea', { rows: 3, value: policyDraft.include, onChange: (e) => setPolicyDraft((current) => ({ ...current, include: e.target.value })), style: { display: 'block', width: '100%' } })
            ),
            React.createElement('label', { style: { display: 'block', marginTop: 8 } }, t.policyExclude,
              React.createElement('textarea', { rows: 3, value: policyDraft.exclude, onChange: (e) => setPolicyDraft((current) => ({ ...current, exclude: e.target.value })), style: { display: 'block', width: '100%' } })
            ),
            React.createElement('label', { style: { display: 'block', marginTop: 8 } }, t.policyRequire,
              React.createElement('input', { value: policyDraft.requireCapabilities, onChange: (e) => setPolicyDraft((current) => ({ ...current, requireCapabilities: e.target.value })), style: { display: 'block', width: '100%' } })
            ),
            React.createElement('label', { style: { display: 'block', marginTop: 8 } }, t.policyDeny,
              React.createElement('input', { value: policyDraft.denyCapabilities, onChange: (e) => setPolicyDraft((current) => ({ ...current, denyCapabilities: e.target.value })), style: { display: 'block', width: '100%' } })
            ),
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, marginTop: 8, cursor: 'pointer' } },
              React.createElement('input', { type: 'checkbox', checked: !!policyDraft.enableCostFilter, onChange: (e) => setPolicyDraft((c) => ({ ...c, enableCostFilter: e.target.checked })) }),
              t.enableCostFilter
            ),
            policyDraft.enableCostFilter ? React.createElement('label', { style: { display: 'block', marginTop: 4, marginLeft: 22 } },
              t.maxPricePerMillion,
              React.createElement('input', { type: 'number', step: '0.1', min: '0', value: policyDraft.maxPricePerMillion ?? '', onChange: (e) => setPolicyDraft((c) => ({ ...c, maxPricePerMillion: e.target.value })), style: { display: 'block', width: 140, marginTop: 4 } })
            ) : null,
            React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 7, marginTop: 8, cursor: 'pointer' } },
              React.createElement('input', { type: 'checkbox', checked: !!policyDraft.enableContextFilter, onChange: (e) => setPolicyDraft((c) => ({ ...c, enableContextFilter: e.target.checked })) }),
              t.enableContextFilter
            ),
            policyDraft.enableContextFilter ? React.createElement('label', { style: { display: 'block', marginTop: 4, marginLeft: 22 } },
              t.minContextTokens,
              React.createElement('input', { type: 'number', step: '1000', min: '0', value: policyDraft.minContextTokens ?? '', onChange: (e) => setPolicyDraft((c) => ({ ...c, minContextTokens: e.target.value })), style: { display: 'block', width: 140, marginTop: 4 } })
            ) : null,
            React.createElement('small', null, t.policyNote),
            React.createElement('div', { style: { marginTop: 8 } },
              button(t.savePolicy, savePolicy, 'primary'),
              button(t.cancel, closePolicy)
            )
          ) : null

          return React.createElement('div', { key: row.provider, className: 'dms-provider-wrap' }, providerCard, providerConfigEditor, ollamaPanel, selectionEditor, policyEditor)
        }),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.modelAliases)),
          renderAliases()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.exportImportTitle)),
          renderExportImport()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.notifications)),
          renderNotifications()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.diffWebhooks)),
          renderWebhooks()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.credentials)),
          credentialStatus === null ? React.createElement('small', { style: { display: 'block', marginTop: 6 } }, t.loading) : (credentialStatus.results ?? []).length === 0 ? React.createElement('small', { style: { display: 'block', marginTop: 6 } }, t.noProviders) : (credentialStatus.results ?? []).map((item) => React.createElement('div', { key: item.provider, style: { marginTop: 6 } }, React.createElement('span', null, `${item.provider}: ${item.rotation?.configured ? `${item.rotation.keyCount} refs` : 'single ref'}${item.lastRequest ? ` · ${item.lastRequest.status}` : ''}`), (item.refs ?? []).map((ref) => React.createElement('small', { key: ref.ref || ref.label, style: { display: 'block', marginLeft: 12 } }, `${ref.order}. ${ref.label} · ${ref.configured === true ? t.credentialReady : t.missingCredential}${ref.source && ref.source !== 'unknown' ? ` · ${ref.source}` : ''}${ref.lastResolution?.status ? ` · ${ref.lastResolution.status}` : ''}`))))
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.schedulerSettings)),
          renderScheduler()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.reliabilitySettings)),
          renderReliability()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.history)),
          renderHistory()
        ),
        React.createElement('div', { className: 'dms-section-card dms-section' },
          React.createElement('div', { className: 'dms-section-title' }, React.createElement('strong', null, t.updaterTitle)),
          React.createElement(UpdaterSection, { t, api: API })
        ),
        React.createElement('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: 4 } },
          React.createElement('a', {
            href: 'https://github.com/GooDAnDReaDY/dsh-model-sync',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'dms-btn',
            style: { textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 },
          }, t.starCta)
        )
      )
    }

    function ModelSyncCard({ ctx, view, ...props }) {
      const locale = useLocale(ctx)
      const baseDict = resolveLocaleDictionary(locale)
      const t = React.useMemo(() => createTranslator(ctx, props, baseDict), [ctx, props, locale])
      const page = view === 'page'
      const [open, setOpen] = React.useState(!!page)
      const [cardStatus, setCardStatus] = React.useState(null)
      React.useEffect(() => {
        ensureStyles()
        const load = () => {
          if (typeof document !== 'undefined' && document.hidden) return
          fetch(`${API}/status`).then(safeJson).then(setCardStatus).catch((err) => { console.debug('[dsh-model-sync] optional request failed', err) })
        }
        load()
        if (open) return
        const id = setInterval(load, 15000)
        return () => clearInterval(id)
      }, [open])
      const cardBadge = (cardStatus?.lastRun?.results?.reduce((s, r) => s + (r.diff?.added?.length || 0), 0) || 0)
      // Row seat (plugins.row.config): the host page draws title/icon/crumb and the
      // padding, so the summary is a one-liner and the page drops our card chrome.
      if (view === 'summary') {
        return React.createElement('span', { className: 'dms-card-description' }, t.desc)
      }
      return React.createElement(page ? 'div' : 'li', { className: page ? 'dms-page' : 'dms-card' + (open ? ' dms-card-open' : '') },
        React.createElement('button', { type: 'button', className: 'dms-card-header', style: page ? { display: 'none' } : undefined, 'aria-expanded': page ? true : open, 'aria-label': `${t[open ? 'hideSettings' : 'showSettings']}: ${t.title}`, onClick: () => setOpen((value) => !value) },
          React.createElement('span', { className: 'dms-card-head-text' },
            React.createElement('span', { className: 'dms-card-name' }, t.title),
            React.createElement('span', { className: 'dms-card-description' }, t.desc)
          ),
          cardBadge ? React.createElement('span', { style: { background: 'var(--dsw-alias-state-business-primary)', color: 'white', padding: '2px 6px', borderRadius: 6, fontSize: 11, marginLeft: 8 } }, `+${cardBadge}`) : null,
          ChevronIcon
            ? React.createElement(ChevronIcon, { width: 14, height: 14, className: 'dms-card-chevron' + (open ? ' dms-card-chevron-open' : ''), 'aria-hidden': 'true' })
            : React.createElement('svg', { width: 14, height: 14, className: 'dms-card-chevron' + (open ? ' dms-card-chevron-open' : ''), viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
                React.createElement('path', { d: 'M11.8486 5.5L11.4238 5.92383L8.69727 8.65137C8.44157 8.90706 8.21562 9.13382 8.01172 9.29785C7.79912 9.46883 7.55595 9.61756 7.25 9.66602C7.08435 9.69222 6.91565 9.69222 6.75 9.66602C6.44405 9.61756 6.20088 9.46883 5.98828 9.29785C5.78438 9.13382 5.55843 8.90706 5.30273 8.65137L2.57617 5.92383L2.15137 5.5L3 4.65137L3.42383 5.07617L6.15137 7.80273C6.42595 8.07732 6.59876 8.24849 6.74023 8.3623C6.87291 8.46904 6.92272 8.47813 6.9375 8.48047C6.97895 8.48703 7.02105 8.48703 7.0625 8.48047C7.07728 8.47813 7.12709 8.46904 7.25977 8.3623C7.40124 8.24849 7.57405 8.07732 7.84863 7.80273L10.5762 5.07617L11 4.65137L11.8486 5.5', fill: 'currentColor' })
              )
        ),
        (page || open) ? React.createElement('div', { className: 'dms-card-body' }, React.createElement(ErrorBoundary, null, React.createElement(ModelSyncSection, { ctx, props, includeIntro: false }))) : null
      )
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'dsh-model-sync: dictionaries')
      ctx.effect(() => {
        const tag = ensureStyles()
        return () => {
          if (tag && tag.parentNode) tag.parentNode.removeChild(tag)
        }
      }, 'dsh-model-sync: styles')
      const trySlot = (name, register) => {
        try {
          if (typeof ctx.slots?.inject === 'function') ctx.slots.inject(name, register)
          else if (typeof ctx.slots?.register === 'function') register()
        } catch (err) {
          try { console.warn('[dsh-model-sync] slot register failed for ' + name + ':', err?.message ?? err) } catch { /* console unavailable */ }
        }
      }
      // Plugin-list seat (plugins.item) first: it is the seat the current core
      // (0.1.6-alpha.2) renders as the plugin's own page with its configuration. The
      // label is a static string on purpose — it is resolved while the page renders,
      // and a locale lookup there would take the whole client batch down with it.
      trySlot('plugins.item', () => ctx.slots.register({ name: 'plugins.item', id: ROW_ID, order: 60, label: () => 'Model synchronization', locale: NS, inject: () => ({ ctx }) }, (props) => React.createElement(ErrorBoundary, null, React.createElement(ModelSyncCard, { ...props, ctx }))))
      // Row seat and the legacy seat stay as fallbacks.
      trySlot('plugins.row.config', () => ctx.slots.register({ name: 'plugins.row.config', key: ROW_CONFIG_KEY, locale: NS, inject: () => ({ ctx }) }, (props) => React.createElement(ErrorBoundary, null, React.createElement(ModelSyncCard, { ...props, ctx }))))
      trySlot('settings.plugin.item', () => ctx.slots.register({ name: 'settings.plugin.item', key: NS, locale: NS, inject: () => ({ ctx }) }, (props) => React.createElement(ErrorBoundary, null, React.createElement(ModelSyncCard, { ...props, ctx }))))
    }

    module.exports = { apply, inject: ['slots', 'locale', 'configForms'], filterModelsByCapabilities, deriveModelTags, isCuratedModel, generateSparkline, classifySpeedTier, applyPresetSelection, filterSelectionByMaxPrice, invertSelection, LOCALE_DICTIONARIES, resolveLocaleDictionary, createModelSyncApiClient }
    return module.exports
  },
})
