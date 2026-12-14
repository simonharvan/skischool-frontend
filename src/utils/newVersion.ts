import { i18n } from '@/i18n'
import { buildScript } from './buildScript'

const CHECK_EVERY = 15 * 60_000
const MIN_GAP = 60_000

/**
 * A tab that stays open keeps running the version (and the prices) it was loaded with.
 * Offer a reload once a newer build is online; never reload by itself, a form may be half filled in.
 */
export function watchForNewVersion() {
  const running = buildScript(document.documentElement.outerHTML)
  if (!running) return
  let lastCheck = Date.now()
  let offered = false

  async function check() {
    if (offered || document.hidden || Date.now() - lastCheck < MIN_GAP) return
    lastCheck = Date.now()
    try {
      const res = await fetch('/index.html', { cache: 'no-store' })
      const online = res.ok ? buildScript(await res.text()) : null
      if (!online || online === running || offered) return
      offered = true
      ElNotification({
        title: i18n.global.t('messages.newVersion'),
        message: i18n.global.t('messages.newVersionReload'),
        type: 'warning',
        duration: 0,
        showClose: false,
        onClick: () => window.location.reload(),
      })
    } catch {
      /* offline, the next check tries again */
    }
  }

  document.addEventListener('visibilitychange', check)
  window.addEventListener('focus', check)
  setInterval(check, CHECK_EVERY)
}
